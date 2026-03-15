const express = require('express');
const logger = require('../utils/logger');
const { param } = require('express-validator');
const { query } = require('../db');
const { authenticate, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = express.Router();

// List all users (for assignment dropdowns, etc.) — admin/lead only
router.get('/', authenticate, authorize('admin', 'lead'), async (req, res) => {
  try {
    const { division } = req.query;
    let where = 'WHERE is_active = true';
    const params = [];
    if (division) {
      where += ' AND division = $1';
      params.push(division);
    }

    const result = await query(
      `SELECT id, first_name, last_name, email, role, division FROM users ${where} ORDER BY first_name`,
      params
    );
    res.json({ users: result.rows });
  } catch (err) {
    logger.error({ err }, 'List users error');
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Get dashboard stats
router.get('/dashboard', authenticate, async (req, res) => {
  try {
    const userId = req.user.id;

    const myProjects = await query(
      `SELECT COUNT(*) as count FROM project_members WHERE user_id = $1
       UNION ALL
       SELECT COUNT(*) FROM projects WHERE created_by = $1`,
      [userId]
    );

    const myTasks = await query(
      `
      SELECT status, COUNT(*) as count FROM tasks
      WHERE assigned_to = $1
      GROUP BY status
    `,
      [userId]
    );

    const recentActivity = await query(
      `
      SELECT al.*, u.first_name || ' ' || u.last_name as user_name,
        p.name as project_name
      FROM activity_log al
      LEFT JOIN users u ON al.user_id = u.id
      LEFT JOIN projects p ON al.project_id = p.id
      WHERE al.project_id IN (SELECT project_id FROM project_members WHERE user_id = $1)
      ORDER BY al.created_at DESC LIMIT 20
    `,
      [userId]
    );

    const upcomingCoaching = await query(
      `
      SELECT cs.*, p.name as project_name
      FROM coaching_sessions cs
      LEFT JOIN projects p ON cs.project_id = p.id
      WHERE (cs.user_id = $1 OR cs.coach_id = $1)
        AND cs.status IN ('scheduled', 'action_required')
      ORDER BY cs.session_date ASC NULLS LAST LIMIT 5
    `,
      [userId]
    );

    res.json({
      tasks: myTasks.rows,
      recentActivity: recentActivity.rows,
      upcomingCoaching: upcomingCoaching.rows,
    });
  } catch (err) {
    logger.error({ err }, 'Dashboard error');
    res.status(500).json({ error: 'Failed to fetch dashboard' });
  }
});

// Get notifications (recent activity relevant to user)
router.get('/notifications', authenticate, async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 20, 50);
    const result = await query(
      `
      SELECT al.*, u.first_name || ' ' || u.last_name as user_name,
        p.name as project_name
      FROM activity_log al
      LEFT JOIN users u ON al.user_id = u.id
      LEFT JOIN projects p ON al.project_id = p.id
      WHERE al.project_id IN (
        SELECT project_id FROM project_members WHERE user_id = $1
        UNION
        SELECT id FROM projects WHERE created_by = $1
      )
      AND al.user_id != $1
      ORDER BY al.created_at DESC
      LIMIT $2
    `,
      [req.user.id, limit]
    );

    res.json({ notifications: result.rows });
  } catch (err) {
    logger.error({ err }, 'Notifications error');
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
});

module.exports = router;
