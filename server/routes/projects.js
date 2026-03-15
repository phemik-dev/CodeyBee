const express = require('express');
const logger = require('../utils/logger');
const { body, param } = require('express-validator');
const { query } = require('../db');
const { authenticate, authorize, requireProjectMembership } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { buildUpdateQuery } = require('../utils');

const router = express.Router();

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

router.get('/', authenticate, async (req, res) => {
  try {
    let clientFilter = '';
    const params = [req.user.id];
    if (req.query.client) {
      clientFilter = 'AND p.client_name = $2';
      params.push(req.query.client);
    }

    const result = await query(
      `
      SELECT p.*, u.first_name || ' ' || u.last_name as creator_name,
        (SELECT COUNT(*) FROM project_members pm WHERE pm.project_id = p.id) as member_count,
        (SELECT COUNT(*) FROM tasks t WHERE t.project_id = p.id) as task_count
      FROM projects p
      LEFT JOIN users u ON p.created_by = u.id
      WHERE (p.id IN (SELECT project_id FROM project_members WHERE user_id = $1)
         OR p.created_by = $1)
      ${clientFilter}
      ORDER BY p.updated_at DESC
    `,
      params
    );
    res.json({ projects: result.rows });
  } catch (err) {
    logger.error({ err }, 'Projects list error');
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// List unique clients
router.get('/clients', authenticate, async (req, res) => {
  try {
    const result = await query(
      `
      SELECT DISTINCT p.client_name, COUNT(*) as project_count
      FROM projects p
      WHERE p.client_name IS NOT NULL AND p.client_name != ''
        AND (p.id IN (SELECT project_id FROM project_members WHERE user_id = $1) OR p.created_by = $1)
      GROUP BY p.client_name
      ORDER BY p.client_name
    `,
      [req.user.id]
    );
    res.json({ clients: result.rows });
  } catch (err) {
    logger.error({ err }, 'List clients error');
    res.status(500).json({ error: 'Failed to fetch clients' });
  }
});

router.post(
  '/',
  authenticate,
  [
    body('name').trim().notEmpty().escape().withMessage('Project name required'),
    body('description').optional().trim().escape(),
    body('tech_stack').optional().isArray(),
    body('client_name').optional().trim().escape(),
  ],
  validate,
  async (req, res) => {
    try {
      const { name, description, tech_stack, client_name } = req.body;
      const slug = slugify(name) + '-' + Date.now().toString(36);

      const result = await query(
        'INSERT INTO projects (name, slug, description, tech_stack, created_by, client_name) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
        [name, slug, description || '', JSON.stringify(tech_stack || []), req.user.id, client_name || null]
      );

      const project = result.rows[0];
      await query('INSERT INTO project_members (project_id, user_id, role) VALUES ($1, $2, $3)', [
        project.id,
        req.user.id,
        'owner',
      ]);

      await query(
        'INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id) VALUES ($1, $2, $3, $4, $5)',
        [project.id, req.user.id, 'project_created', 'project', project.id]
      );

      res.status(201).json({ project });
    } catch (err) {
      logger.error({ err }, 'Create project error');
      res.status(500).json({ error: 'Failed to create project' });
    }
  }
);

router.get('/:id', authenticate, [param('id').isUUID()], validate, requireProjectMembership, async (req, res) => {
  try {
    const result = await query(
      `
      SELECT p.*, u.first_name || ' ' || u.last_name as creator_name
      FROM projects p LEFT JOIN users u ON p.created_by = u.id
      WHERE p.id = $1
    `,
      [req.params.id]
    );

    if (result.rows.length === 0) return res.status(404).json({ error: 'Project not found' });

    const members = await query(
      `
      SELECT u.id, u.first_name, u.last_name, u.email, u.role, u.division, pm.role as project_role
      FROM project_members pm JOIN users u ON pm.user_id = u.id
      WHERE pm.project_id = $1
    `,
      [req.params.id]
    );

    const stats = await query(
      `
      SELECT
        (SELECT COUNT(*) FROM tasks WHERE project_id = $1) as total_tasks,
        (SELECT COUNT(*) FROM tasks WHERE project_id = $1 AND status = 'done') as completed_tasks,
        (SELECT COUNT(*) FROM srs_documents WHERE project_id = $1) as srs_count,
        (SELECT COUNT(*) FROM assessments WHERE project_id = $1) as assessment_count,
        (SELECT COUNT(*) FROM knowledge_files WHERE project_id = $1) as knowledge_count,
        (SELECT COUNT(*) FROM coaching_sessions WHERE project_id = $1) as coaching_count
    `,
      [req.params.id]
    );

    res.json({ project: result.rows[0], members: members.rows, stats: stats.rows[0] });
  } catch (err) {
    logger.error({ err }, 'Get project error');
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

router.put(
  '/:id',
  authenticate,
  [
    param('id').isUUID(),
    body('name').optional().trim().notEmpty().escape(),
    body('description').optional().trim().escape(),
    body('status').optional().isIn(['draft', 'planning', 'active', 'review', 'completed', 'archived']),
    body('tech_stack').optional().isArray(),
    body('client_name').optional().trim().escape(),
  ],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const { name, description, status, tech_stack } = req.body;
      const fields = {};
      if (name) fields.name = name;
      if (description !== undefined) fields.description = description;
      if (status) fields.status = status;
      if (tech_stack) fields.tech_stack = JSON.stringify(tech_stack);
      if (req.body.client_name !== undefined) fields.client_name = req.body.client_name;

      const updateQuery = buildUpdateQuery('projects', fields, 'id', req.params.id);
      if (!updateQuery) return res.status(400).json({ error: 'No fields to update' });

      const result = await query(updateQuery.text, updateQuery.values);

      if (result.rows.length === 0) return res.status(404).json({ error: 'Project not found' });

      await query(
        'INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id, details) VALUES ($1, $2, $3, $4, $5, $6)',
        [
          req.params.id,
          req.user.id,
          'project_updated',
          'project',
          req.params.id,
          JSON.stringify({ updates: Object.keys(req.body) }),
        ]
      );

      res.json({ project: result.rows[0] });
    } catch (err) {
      logger.error({ err }, 'Update project error');
      res.status(500).json({ error: 'Failed to update project' });
    }
  }
);

router.post(
  '/:id/members',
  authenticate,
  [param('id').isUUID(), body('user_id').isUUID(), body('role').optional().isIn(['owner', 'member', 'viewer'])],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const { user_id, role } = req.body;
      await query(
        'INSERT INTO project_members (project_id, user_id, role) VALUES ($1, $2, $3) ON CONFLICT (project_id, user_id) DO UPDATE SET role = $3',
        [req.params.id, user_id, role || 'member']
      );
      res.json({ message: 'Member added' });
    } catch (err) {
      logger.error({ err }, 'Add member error');
      res.status(500).json({ error: 'Failed to add member' });
    }
  }
);

router.get(
  '/:id/activity',
  authenticate,
  [param('id').isUUID()],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const limit = Math.min(parseInt(req.query.limit) || 50, 100);
      const result = await query(
        `
      SELECT al.*, u.first_name || ' ' || u.last_name as user_name
      FROM activity_log al LEFT JOIN users u ON al.user_id = u.id
      WHERE al.project_id = $1 ORDER BY al.created_at DESC LIMIT $2
    `,
        [req.params.id, limit]
      );
      res.json({ activities: result.rows });
    } catch (err) {
      logger.error({ err }, 'Activity log error');
      res.status(500).json({ error: 'Failed to fetch activity' });
    }
  }
);

module.exports = router;
