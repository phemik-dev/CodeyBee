const express = require('express');
const logger = require('../utils/logger');
const { body, param } = require('express-validator');
const { authenticate, authorize, requireProjectMembership } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const projectService = require('../services/projectService');
const { NotFoundError } = require('../utils/errors');

const router = express.Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const projects = await projectService.list(req.user.id, req.query.client);
    res.json({ projects });
  } catch (err) {
    logger.error({ err }, 'Projects list error');
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// List unique clients
router.get('/clients', authenticate, async (req, res) => {
  try {
    const clients = await projectService.listClients(req.user.id);
    res.json({ clients });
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
      const project = await projectService.create(req.body, req.user.id);
      res.status(201).json({ project });
    } catch (err) {
      logger.error({ err }, 'Create project error');
      res.status(500).json({ error: 'Failed to create project' });
    }
  }
);

router.get('/:id', authenticate, [param('id').isUUID()], validate, requireProjectMembership, async (req, res) => {
  try {
    const data = await projectService.getById(req.params.id);
    if (!data) throw new NotFoundError('Project');
    res.json(data);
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

      const project = await projectService.update(req.params.id, fields, req.user.id);
      if (!project) return res.status(400).json({ error: 'No fields to update' });
      res.json({ project });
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
      await projectService.addMember(req.params.id, req.body.user_id, req.body.role);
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
      const activities = await projectService.getActivity(req.params.id, parseInt(req.query.limit));
      res.json({ activities });
    } catch (err) {
      logger.error({ err }, 'Activity log error');
      res.status(500).json({ error: 'Failed to fetch activity' });
    }
  }
);

module.exports = router;
