const express = require('express');
const logger = require('../utils/logger');
const { body, param } = require('express-validator');
const { query } = require('../db');
const { authenticate, requireProjectMembership } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { buildUpdateQuery } = require('../utils');
const { NotFoundError } = require('../utils/errors');

const router = express.Router();

// List coaching sessions for a project
router.get(
  '/project/:projectId',
  authenticate,
  [param('projectId').isUUID()],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const { status, division, user_id } = req.query;
      let where = 'WHERE cs.project_id = $1';
      const params = [req.params.projectId];
      let idx = 2;

      if (status) {
        where += ` AND cs.status = $${idx++}`;
        params.push(status);
      }
      if (division) {
        where += ` AND cs.division = $${idx++}`;
        params.push(division);
      }
      if (user_id) {
        where += ` AND cs.user_id = $${idx++}`;
        params.push(user_id);
      }

      const result = await query(
        `
      SELECT cs.*,
        u.first_name || ' ' || u.last_name as user_name,
        u.division as user_division,
        c.first_name || ' ' || c.last_name as coach_name
      FROM coaching_sessions cs
      LEFT JOIN users u ON cs.user_id = u.id
      LEFT JOIN users c ON cs.coach_id = c.id
      ${where}
      ORDER BY cs.session_date DESC NULLS LAST, cs.created_at DESC
    `,
        params
      );
      res.json({ sessions: result.rows });
    } catch (err) {
      logger.error({ err }, 'List coaching error');
      res.status(500).json({ error: 'Failed to fetch coaching sessions' });
    }
  }
);

// Create coaching session
router.post(
  '/',
  authenticate,
  [
    body('project_id').isUUID(),
    body('user_id').optional().isUUID(),
    body('title').trim().notEmpty().escape(),
    body('topic').optional().trim(),
    body('division').optional().isIn(['frontend', 'backend', 'deployment', 'fullstack', 'qa']),
    body('session_date').optional().isISO8601(),
    body('notes').optional().trim(),
    body('action_items').optional().isArray(),
  ],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const { project_id, user_id, title, topic, division, session_date, notes, action_items } = req.body;
      const result = await query(
        `
      INSERT INTO coaching_sessions (project_id, user_id, coach_id, title, topic, division, session_date, notes, action_items)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
    `,
        [
          project_id,
          user_id || null,
          req.user.id,
          title,
          topic || '',
          division || null,
          session_date || null,
          notes || '',
          JSON.stringify(action_items || []),
        ]
      );

      await query(
        'INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id) VALUES ($1, $2, $3, $4, $5)',
        [project_id, req.user.id, 'coaching_created', 'coaching', result.rows[0].id]
      );

      res.status(201).json({ session: result.rows[0] });
    } catch (err) {
      logger.error({ err }, 'Create coaching error');
      res.status(500).json({ error: 'Failed to create coaching session' });
    }
  }
);

// Get single coaching session
router.get('/:id', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const result = await query(
      `
      SELECT cs.*,
        u.first_name || ' ' || u.last_name as user_name,
        c.first_name || ' ' || c.last_name as coach_name
      FROM coaching_sessions cs
      LEFT JOIN users u ON cs.user_id = u.id
      LEFT JOIN users c ON cs.coach_id = c.id
      WHERE cs.id = $1
    `,
      [req.params.id]
    );
    if (result.rows.length === 0) throw new NotFoundError('Session');
    res.json({ session: result.rows[0] });
  } catch (err) {
    logger.error({ err }, 'Get coaching error');
    res.status(500).json({ error: 'Failed to fetch session' });
  }
});

// Update coaching session
router.put(
  '/:id',
  authenticate,
  [
    param('id').isUUID(),
    body('title').optional().trim().notEmpty().escape(),
    body('topic').optional().trim(),
    body('status').optional().isIn(['scheduled', 'in_progress', 'completed', 'action_required']),
    body('notes').optional().trim(),
    body('action_items').optional().isArray(),
    body('session_date').optional().isISO8601(),
  ],
  validate,
  async (req, res) => {
    try {
      const fieldNames = ['title', 'topic', 'status', 'notes', 'session_date'];
      const fields = {};
      for (const field of fieldNames) {
        if (req.body[field] !== undefined) {
          fields[field] = req.body[field];
        }
      }
      if (req.body.action_items) {
        fields.action_items = JSON.stringify(req.body.action_items);
      }

      const updateQuery = buildUpdateQuery('coaching_sessions', fields, 'id', req.params.id);
      if (!updateQuery) return res.status(400).json({ error: 'No fields to update' });

      // Append completed_at timestamp for completed status (non-parameterized, safe literal)
      if (req.body.status === 'completed') {
        const whereClause = updateQuery.text.lastIndexOf(' WHERE ');
        updateQuery.text =
          updateQuery.text.slice(0, whereClause) + ', completed_at = NOW()' + updateQuery.text.slice(whereClause);
      }

      const result = await query(updateQuery.text, updateQuery.values);

      if (result.rows.length === 0) throw new NotFoundError('Session');
      res.json({ session: result.rows[0] });
    } catch (err) {
      logger.error({ err }, 'Update coaching error');
      res.status(500).json({ error: 'Failed to update session' });
    }
  }
);

module.exports = router;
