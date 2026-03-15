const express = require('express');
const logger = require('../utils/logger');
const { body, param } = require('express-validator');
const { query } = require('../db');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const ClaudeAgent = require('../services/claudeAgent');
const { buildSystemPrompt } = require('../services/codeyKnowledge');
const { getProjectContext, getApiKey } = require('../services/codeyEngine');

const router = express.Router();

// ============================================================
// Settings Routes
// ============================================================

// GET /api/codey/settings — Check if API key is configured
router.get('/settings', authenticate, async (req, res) => {
  try {
    const apiKey = await getApiKey();
    res.json({ has_api_key: !!apiKey });
  } catch (err) {
    logger.error({ err }, 'Get settings error');
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

// POST /api/codey/settings — Save Anthropic API key
router.post(
  '/settings',
  authenticate,
  [body('anthropic_api_key').trim().notEmpty().withMessage('API key is required')],
  validate,
  async (req, res) => {
    try {
      const { anthropic_api_key } = req.body;
      await query(
        `INSERT INTO settings (key, value, updated_at) VALUES ('anthropic_api_key', $1, NOW())
       ON CONFLICT (key) DO UPDATE SET value = $1, updated_at = NOW()`,
        [anthropic_api_key]
      );
      res.json({ success: true, has_api_key: true });
    } catch (err) {
      logger.error({ err }, 'Save settings error');
      res.status(500).json({ error: 'Failed to save settings' });
    }
  }
);

// ============================================================
// Status Route
// ============================================================

router.get('/status', authenticate, async (req, res) => {
  const apiKey = await getApiKey();
  res.json({
    llm_available: !!apiKey,
    provider: apiKey ? 'anthropic' : null,
    mode: apiKey ? 'ai' : 'setup-required',
  });
});

// ============================================================
// Conversation Routes
// ============================================================

// List conversations
router.get('/conversations', authenticate, async (req, res) => {
  try {
    const result = await query(
      'SELECT * FROM codey_conversations WHERE user_id = $1 ORDER BY updated_at DESC LIMIT 50',
      [req.user.id]
    );
    res.json({ conversations: result.rows });
  } catch (err) {
    logger.error({ err }, 'List conversations error');
    res.status(500).json({ error: 'Failed to fetch conversations' });
  }
});

// Create conversation
router.post(
  '/conversations',
  authenticate,
  [body('project_id').optional().isUUID(), body('title').optional().trim().escape()],
  validate,
  async (req, res) => {
    try {
      const { project_id, title } = req.body;
      const result = await query(
        'INSERT INTO codey_conversations (user_id, project_id, title) VALUES ($1, $2, $3) RETURNING *',
        [req.user.id, project_id || null, title || 'New conversation']
      );
      res.status(201).json({ conversation: result.rows[0] });
    } catch (err) {
      logger.error({ err }, 'Create conversation error');
      res.status(500).json({ error: 'Failed to create conversation' });
    }
  }
);

// Get conversation messages
router.get('/conversations/:id/messages', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const result = await query('SELECT * FROM codey_messages WHERE conversation_id = $1 ORDER BY created_at ASC', [
      req.params.id,
    ]);
    res.json({ messages: result.rows });
  } catch (err) {
    logger.error({ err }, 'Get messages error');
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Delete conversation
router.delete('/conversations/:id', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    await query('DELETE FROM codey_conversations WHERE id = $1 AND user_id = $2', [req.params.id, req.user.id]);
    res.json({ message: 'Conversation deleted' });
  } catch (err) {
    logger.error({ err }, 'Delete conversation error');
    res.status(500).json({ error: 'Failed to delete conversation' });
  }
});

// ============================================================
// Chat Route (Claude-Powered)
// ============================================================

router.post(
  '/chat',
  authenticate,
  [
    body('message').trim().notEmpty().isLength({ max: 5000 }).withMessage('Message is required (max 5000 characters)'),
    body('conversation_id').optional().isUUID(),
    body('project_id').optional().isUUID(),
  ],
  validate,
  async (req, res) => {
    try {
      const { message, conversation_id, project_id } = req.body;

      // Get API key
      const apiKey = await getApiKey();

      if (!apiKey) {
        return res.json({
          conversation_id: conversation_id || null,
          response:
            "Hey there! I'm **Codey**, your AI Code Quality Coach. To unlock my full powers, I need a Claude API key.\n\n**How to set it up:**\n1. Click the gear icon in the chat header\n2. Paste your Anthropic API key\n3. Get one at [console.anthropic.com](https://console.anthropic.com)\n\nOnce configured, I'll be able to have real conversations about code quality, architecture, security, and everything else!",
          needs_setup: true,
        });
      }

      // Create or get conversation
      let convId = conversation_id;
      if (!convId) {
        const conv = await query(
          'INSERT INTO codey_conversations (user_id, project_id, title) VALUES ($1, $2, $3) RETURNING id',
          [req.user.id, project_id || null, message.substring(0, 100)]
        );
        convId = conv.rows[0].id;
      }

      // Save user message
      await query('INSERT INTO codey_messages (conversation_id, role, content) VALUES ($1, $2, $3)', [
        convId,
        'user',
        message,
      ]);

      // Get conversation history for multi-turn context
      const history = await query(
        'SELECT role, content FROM codey_messages WHERE conversation_id = $1 ORDER BY created_at ASC LIMIT 20',
        [convId]
      );

      // Build messages array for Claude (conversation history already includes the latest user message)
      const claudeMessages = history.rows.map((h) => ({
        role: h.role === 'assistant' ? 'assistant' : 'user',
        content: h.content,
      }));

      // Get project context
      const projectContext = await getProjectContext(project_id);

      // Build context object for system prompt
      const contextObj = {
        user: req.user,
        ...(projectContext || {}),
      };

      const systemPrompt = buildSystemPrompt(contextObj);

      // Call Claude
      const agent = new ClaudeAgent(apiKey);
      let response;

      try {
        response = await agent.chat(claudeMessages, systemPrompt);
      } catch (claudeErr) {
        logger.error({ err: claudeErr }, 'Claude API error');
        response =
          "Hmm, I hit a snag connecting to my AI brain. This could be a temporary issue or an API key problem. Please check your API key in Settings and try again. I'm buzzing to help once we sort this out!";
      }

      // Save assistant message
      await query('INSERT INTO codey_messages (conversation_id, role, content) VALUES ($1, $2, $3)', [
        convId,
        'assistant',
        response,
      ]);

      // Update conversation timestamp
      await query('UPDATE codey_conversations SET updated_at = NOW() WHERE id = $1', [convId]);

      res.json({
        conversation_id: convId,
        response,
      });
    } catch (err) {
      logger.error({ err }, 'Chat error');
      res.status(500).json({ error: 'Codey encountered an error. Please try again.' });
    }
  }
);

module.exports = router;
