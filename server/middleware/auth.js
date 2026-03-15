const jwt = require('jsonwebtoken');
const { query } = require('../db');
const logger = require('../utils/logger');

const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '') || req.cookies?.token;
    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const result = await query(
      'SELECT id, email, first_name, last_name, role, division, is_active, onboarding_completed FROM users WHERE id = $1',
      [decoded.userId]
    );

    if (result.rows.length === 0 || !result.rows[0].is_active) {
      return res.status(401).json({ error: 'Invalid or inactive account' });
    }

    req.user = result.rows[0];
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired' });
    }
    return res.status(401).json({ error: 'Invalid token' });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    next();
  };
};

// Project membership check - ensures user has access to the project
const requireProjectMembership = async (req, res, next) => {
  try {
    const projectId = req.params.projectId || req.params.id || req.body.project_id;
    if (!projectId) return next(); // No project context, skip

    const { query } = require('../db');
    const result = await query(
      `SELECT 1 FROM project_members WHERE project_id = $1 AND user_id = $2
       UNION
       SELECT 1 FROM projects WHERE id = $1 AND created_by = $2`,
      [projectId, req.user.id]
    );

    // Admins bypass project membership checks
    if (req.user.role === 'admin') return next();

    if (result.rows.length === 0) {
      return res.status(403).json({ error: 'You do not have access to this project' });
    }
    next();
  } catch (err) {
    logger.error({ err }, 'Project membership check error');
    return res.status(500).json({ error: 'Authorization check failed' });
  }
};

module.exports = { authenticate, authorize, requireProjectMembership };
