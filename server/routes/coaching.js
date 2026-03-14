const express = require('express');
const { body, param } = require('express-validator');
const { query } = require('../db');
const { authenticate, requireProjectMembership } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = express.Router();

// List coaching sessions for a project
router.get('/project/:projectId', authenticate, [param('projectId').isUUID()], validate, requireProjectMembership, async (req, res) => {
  try {
    const { status, division, user_id } = req.query;
    let where = 'WHERE cs.project_id = $1';
    const params = [req.params.projectId];
    let idx = 2;

    if (status) { where += ` AND cs.status = $${idx++}`; params.push(status); }
    if (division) { where += ` AND cs.division = $${idx++}`; params.push(division); }
    if (user_id) { where += ` AND cs.user_id = $${idx++}`; params.push(user_id); }

    const result = await query(`
      SELECT cs.*,
        u.first_name || ' ' || u.last_name as user_name,
        u.division as user_division,
        c.first_name || ' ' || c.last_name as coach_name
      FROM coaching_sessions cs
      LEFT JOIN users u ON cs.user_id = u.id
      LEFT JOIN users c ON cs.coach_id = c.id
      ${where}
      ORDER BY cs.session_date DESC NULLS LAST, cs.created_at DESC
    `, params);
    res.json({ sessions: result.rows });
  } catch (err) {
    console.error('List coaching error:', err);
    res.status(500).json({ error: 'Failed to fetch coaching sessions' });
  }
});

// Create coaching session
router.post('/', authenticate, [
  body('project_id').isUUID(),
  body('user_id').optional().isUUID(),
  body('title').trim().notEmpty().escape(),
  body('topic').optional().trim(),
  body('division').optional().isIn(['frontend', 'backend', 'deployment', 'fullstack', 'qa']),
  body('session_date').optional().isISO8601(),
  body('notes').optional().trim(),
  body('action_items').optional().isArray(),
], validate, requireProjectMembership, async (req, res) => {
  try {
    const { project_id, user_id, title, topic, division, session_date, notes, action_items } = req.body;
    const result = await query(`
      INSERT INTO coaching_sessions (project_id, user_id, coach_id, title, topic, division, session_date, notes, action_items)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
    `, [project_id, user_id || null, req.user.id, title, topic || '', division || null, session_date || null, notes || '', JSON.stringify(action_items || [])]);

    await query('INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id) VALUES ($1, $2, $3, $4, $5)',
      [project_id, req.user.id, 'coaching_created', 'coaching', result.rows[0].id]);

    res.status(201).json({ session: result.rows[0] });
  } catch (err) {
    console.error('Create coaching error:', err);
    res.status(500).json({ error: 'Failed to create coaching session' });
  }
});

// Get single coaching session
router.get('/:id', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const result = await query(`
      SELECT cs.*,
        u.first_name || ' ' || u.last_name as user_name,
        c.first_name || ' ' || c.last_name as coach_name
      FROM coaching_sessions cs
      LEFT JOIN users u ON cs.user_id = u.id
      LEFT JOIN users c ON cs.coach_id = c.id
      WHERE cs.id = $1
    `, [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Session not found' });
    res.json({ session: result.rows[0] });
  } catch (err) {
    console.error('Get coaching error:', err);
    res.status(500).json({ error: 'Failed to fetch session' });
  }
});

// Update coaching session
router.put('/:id', authenticate, [
  param('id').isUUID(),
  body('title').optional().trim().notEmpty().escape(),
  body('topic').optional().trim(),
  body('status').optional().isIn(['scheduled', 'in_progress', 'completed', 'action_required']),
  body('notes').optional().trim(),
  body('action_items').optional().isArray(),
  body('session_date').optional().isISO8601(),
], validate, async (req, res) => {
  try {
    const fields = ['title', 'topic', 'status', 'notes', 'session_date'];
    const updates = [];
    const values = [];
    let idx = 1;

    for (const field of fields) {
      if (req.body[field] !== undefined) {
        updates.push(`${field} = $${idx++}`);
        values.push(req.body[field]);
      }
    }
    if (req.body.action_items) {
      updates.push(`action_items = $${idx++}`);
      values.push(JSON.stringify(req.body.action_items));
    }
    if (req.body.status === 'completed') {
      updates.push(`completed_at = NOW()`);
    }

    if (updates.length === 0) return res.status(400).json({ error: 'No fields to update' });

    values.push(req.params.id);
    const result = await query(`UPDATE coaching_sessions SET ${updates.join(', ')} WHERE id = $${idx} RETURNING *`, values);

    if (result.rows.length === 0) return res.status(404).json({ error: 'Session not found' });
    res.json({ session: result.rows[0] });
  } catch (err) {
    console.error('Update coaching error:', err);
    res.status(500).json({ error: 'Failed to update session' });
  }
});

module.exports = router;
