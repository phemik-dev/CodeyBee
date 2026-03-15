const express = require('express');
const logger = require('../utils/logger');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { pool } = require('../db');
const Deployer = require('../services/deployer');

// All routes require auth
router.use(authenticate);

// POST /api/deploy — Deploy a project's connected repo
router.post('/', async (req, res) => {
  try {
    const { project_id, repo_url, repo_name, is_private } = req.body;
    if (!project_id || !repo_url || !repo_name) {
      return res.status(400).json({ error: 'project_id, repo_url, and repo_name are required' });
    }

    // Get user's github_token for private repo auth
    const userResult = await pool.query('SELECT github_token FROM users WHERE id = $1', [req.user.id]);
    const githubToken = userResult.rows[0]?.github_token || null;

    const deployer = new Deployer(pool);
    const result = await deployer.deploy(project_id, repo_url, repo_name, is_private, githubToken);

    if (result.status === 'failed') {
      return res.status(500).json(result);
    }
    res.json(result);
  } catch (err) {
    logger.error({ err }, 'Deploy error');
    res.status(500).json({ error: err.message || 'Deployment failed' });
  }
});

// POST /api/deploy/:projectId/pull — Pull latest
router.post('/:projectId/pull', async (req, res) => {
  try {
    const deployer = new Deployer(pool);
    const result = await deployer.pullLatest(req.params.projectId);
    res.json(result);
  } catch (err) {
    logger.error({ err }, 'Pull error');
    res.status(500).json({ error: err.message || 'Pull failed' });
  }
});

// POST /api/deploy/:projectId/rollback — Rollback
router.post('/:projectId/rollback', async (req, res) => {
  try {
    const deployer = new Deployer(pool);
    const result = await deployer.rollback(req.params.projectId);
    res.json(result);
  } catch (err) {
    logger.error({ err }, 'Rollback error');
    res.status(500).json({ error: err.message || 'Rollback failed' });
  }
});

// POST /api/deploy/:projectId/undeploy — Undeploy
router.post('/:projectId/undeploy', async (req, res) => {
  try {
    const deployer = new Deployer(pool);
    const result = await deployer.undeploy(req.params.projectId);
    res.json(result);
  } catch (err) {
    logger.error({ err }, 'Undeploy error');
    res.status(500).json({ error: err.message || 'Undeploy failed' });
  }
});

// GET /api/deploy/:projectId/status — Get deploy status
router.get('/:projectId/status', async (req, res) => {
  try {
    const deployer = new Deployer(pool);
    const result = await deployer.getDeployStatus(req.params.projectId);
    res.json(result);
  } catch (err) {
    logger.error({ err }, 'Deploy status error');
    res.status(500).json({ error: err.message || 'Failed to get deploy status' });
  }
});

module.exports = router;
