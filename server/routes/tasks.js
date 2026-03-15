const express = require('express');
const logger = require('../utils/logger');
const { body, param } = require('express-validator');
const { query } = require('../db');
const { authenticate, requireProjectMembership } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { buildUpdateQuery } = require('../utils');
const { NotFoundError } = require('../utils/errors');

const router = express.Router();

// List tasks for a project with filtering
router.get(
  '/project/:projectId',
  authenticate,
  [param('projectId').isUUID()],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const { division, status, assigned_to, priority } = req.query;
      let where = 'WHERE t.project_id = $1';
      const params = [req.params.projectId];
      let idx = 2;

      if (division) {
        where += ` AND t.division = $${idx++}`;
        params.push(division);
      }
      if (status) {
        where += ` AND t.status = $${idx++}`;
        params.push(status);
      }
      if (assigned_to) {
        where += ` AND t.assigned_to = $${idx++}`;
        params.push(assigned_to);
      }
      if (priority) {
        where += ` AND t.priority = $${idx++}`;
        params.push(parseInt(priority));
      }

      const result = await query(
        `
      SELECT t.*,
        u.first_name || ' ' || u.last_name as assignee_name,
        c.first_name || ' ' || c.last_name as creator_name,
        (SELECT COUNT(*) FROM task_comments tc WHERE tc.task_id = t.id) as comment_count
      FROM tasks t
      LEFT JOIN users u ON t.assigned_to = u.id
      LEFT JOIN users c ON t.created_by = c.id
      ${where}
      ORDER BY t.priority ASC, t.created_at DESC
    `,
        params
      );

      // Division summary
      const summary = await query(
        `
      SELECT division, status, COUNT(*) as count
      FROM tasks WHERE project_id = $1
      GROUP BY division, status
      ORDER BY division, status
    `,
        [req.params.projectId]
      );

      res.json({ tasks: result.rows, summary: summary.rows });
    } catch (err) {
      logger.error({ err }, 'List tasks error');
      res.status(500).json({ error: 'Failed to fetch tasks' });
    }
  }
);

// Get single task
router.get('/:id', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const result = await query(
      `
      SELECT t.*,
        u.first_name || ' ' || u.last_name as assignee_name,
        c.first_name || ' ' || c.last_name as creator_name
      FROM tasks t
      LEFT JOIN users u ON t.assigned_to = u.id
      LEFT JOIN users c ON t.created_by = c.id
      WHERE t.id = $1
    `,
      [req.params.id]
    );
    if (result.rows.length === 0) throw new NotFoundError('Task');
    res.json({ task: result.rows[0] });
  } catch (err) {
    logger.error({ err }, 'Get task error');
    res.status(500).json({ error: 'Failed to fetch task' });
  }
});

// Create task
router.post(
  '/',
  authenticate,
  [
    body('project_id').isUUID(),
    body('title').trim().notEmpty().escape(),
    body('description').optional().trim(),
    body('division').isIn(['frontend', 'backend', 'deployment', 'fullstack', 'qa']),
    body('priority').optional().isInt({ min: 1, max: 5 }),
    body('assigned_to').optional().isUUID(),
    body('parent_task_id').optional().isUUID(),
    body('due_date').optional().isISO8601(),
  ],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const { project_id, title, description, division, priority, assigned_to, parent_task_id, due_date } = req.body;
      const result = await query(
        `
      INSERT INTO tasks (project_id, title, description, division, priority, assigned_to, created_by, parent_task_id, due_date)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
    `,
        [
          project_id,
          title,
          description || '',
          division,
          priority || 3,
          assigned_to || null,
          req.user.id,
          parent_task_id || null,
          due_date || null,
        ]
      );

      await query(
        'INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id, details) VALUES ($1, $2, $3, $4, $5, $6)',
        [project_id, req.user.id, 'task_created', 'task', result.rows[0].id, JSON.stringify({ title, division })]
      );

      res.status(201).json({ task: result.rows[0] });
    } catch (err) {
      logger.error({ err }, 'Create task error');
      res.status(500).json({ error: 'Failed to create task' });
    }
  }
);

// Update task
router.put(
  '/:id',
  authenticate,
  [
    param('id').isUUID(),
    body('title').optional().trim().notEmpty().escape(),
    body('description').optional().trim(),
    body('status').optional().isIn(['backlog', 'todo', 'in_progress', 'in_review', 'done', 'blocked']),
    body('priority').optional().isInt({ min: 1, max: 5 }),
    body('assigned_to').optional().isUUID(),
    body('division').optional().isIn(['frontend', 'backend', 'deployment', 'fullstack', 'qa']),
    body('due_date').optional().isISO8601(),
  ],
  validate,
  async (req, res) => {
    try {
      const fieldNames = ['title', 'description', 'status', 'priority', 'assigned_to', 'division', 'due_date'];
      const fields = {};
      for (const field of fieldNames) {
        if (req.body[field] !== undefined) {
          fields[field] = req.body[field];
        }
      }

      const updateQuery = buildUpdateQuery('tasks', fields, 'id', req.params.id);
      if (!updateQuery) return res.status(400).json({ error: 'No fields to update' });

      // Append completed_at timestamp for done status (non-parameterized, safe literal)
      if (req.body.status === 'done') {
        const whereClause = updateQuery.text.lastIndexOf(' WHERE ');
        updateQuery.text =
          updateQuery.text.slice(0, whereClause) + ', completed_at = NOW()' + updateQuery.text.slice(whereClause);
      }

      const result = await query(updateQuery.text, updateQuery.values);

      if (result.rows.length === 0) throw new NotFoundError('Task');

      const task = result.rows[0];
      await query(
        'INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id, details) VALUES ($1, $2, $3, $4, $5, $6)',
        [task.project_id, req.user.id, 'task_updated', 'task', task.id, JSON.stringify({ status: task.status })]
      );

      res.json({ task });
    } catch (err) {
      logger.error({ err }, 'Update task error');
      res.status(500).json({ error: 'Failed to update task' });
    }
  }
);

// Add comment to task
router.post(
  '/:id/comments',
  authenticate,
  [param('id').isUUID(), body('content').trim().notEmpty()],
  validate,
  async (req, res) => {
    try {
      const result = await query(
        'INSERT INTO task_comments (task_id, user_id, content) VALUES ($1, $2, $3) RETURNING *',
        [req.params.id, req.user.id, req.body.content]
      );
      res.status(201).json({ comment: result.rows[0] });
    } catch (err) {
      logger.error({ err }, 'Add comment error');
      res.status(500).json({ error: 'Failed to add comment' });
    }
  }
);

// Get task comments
router.get('/:id/comments', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const result = await query(
      `
      SELECT tc.*, u.first_name || ' ' || u.last_name as user_name, u.division
      FROM task_comments tc LEFT JOIN users u ON tc.user_id = u.id
      WHERE tc.task_id = $1 ORDER BY tc.created_at ASC
    `,
      [req.params.id]
    );
    res.json({ comments: result.rows });
  } catch (err) {
    logger.error({ err }, 'Get comments error');
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
});

// Board view - kanban by division
router.get(
  '/project/:projectId/board',
  authenticate,
  [param('projectId').isUUID()],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const result = await query(
        `
      SELECT t.*, u.first_name || ' ' || u.last_name as assignee_name
      FROM tasks t LEFT JOIN users u ON t.assigned_to = u.id
      WHERE t.project_id = $1
      ORDER BY t.priority ASC, t.created_at DESC
    `,
        [req.params.projectId]
      );

      const board = {};
      const divisions = ['frontend', 'backend', 'deployment', 'fullstack', 'qa'];
      const statuses = ['backlog', 'todo', 'in_progress', 'in_review', 'done', 'blocked'];

      for (const div of divisions) {
        board[div] = {};
        for (const s of statuses) {
          board[div][s] = result.rows.filter((t) => t.division === div && t.status === s);
        }
      }

      res.json({ board });
    } catch (err) {
      logger.error({ err }, 'Board view error');
      res.status(500).json({ error: 'Failed to fetch board' });
    }
  }
);

module.exports = router;
