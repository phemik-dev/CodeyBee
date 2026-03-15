const { query } = require('../db');
const { buildUpdateQuery } = require('../utils');
const logger = require('../utils/logger');

const projectService = {
  async list(userId, clientFilter) {
    const params = [userId];
    let clientClause = '';
    if (clientFilter) {
      clientClause = 'AND p.client_name = $2';
      params.push(clientFilter);
    }

    const result = await query(
      `SELECT p.*, u.first_name || ' ' || u.last_name as creator_name,
        (SELECT COUNT(*) FROM project_members pm WHERE pm.project_id = p.id) as member_count,
        (SELECT COUNT(*) FROM tasks t WHERE t.project_id = p.id) as task_count
      FROM projects p
      LEFT JOIN users u ON p.created_by = u.id
      WHERE (p.id IN (SELECT project_id FROM project_members WHERE user_id = $1)
         OR p.created_by = $1)
      ${clientClause}
      ORDER BY p.updated_at DESC`,
      params
    );
    return result.rows;
  },

  async create(data, userId) {
    const slug =
      data.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
      '-' +
      Date.now().toString(36);

    const result = await query(
      'INSERT INTO projects (name, slug, description, tech_stack, created_by, client_name) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [data.name, slug, data.description || '', JSON.stringify(data.tech_stack || []), userId, data.client_name || null]
    );
    const project = result.rows[0];

    await query('INSERT INTO project_members (project_id, user_id, role) VALUES ($1, $2, $3)', [
      project.id,
      userId,
      'owner',
    ]);
    await query(
      'INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id) VALUES ($1, $2, $3, $4, $5)',
      [project.id, userId, 'project_created', 'project', project.id]
    );

    return project;
  },

  async getById(projectId) {
    const result = await query(
      `SELECT p.*, u.first_name || ' ' || u.last_name as creator_name
      FROM projects p LEFT JOIN users u ON p.created_by = u.id
      WHERE p.id = $1`,
      [projectId]
    );
    if (result.rows.length === 0) return null;

    const members = await query(
      `SELECT u.id, u.first_name, u.last_name, u.email, u.role, u.division, pm.role as project_role
      FROM project_members pm JOIN users u ON pm.user_id = u.id
      WHERE pm.project_id = $1`,
      [projectId]
    );

    const stats = await query(
      `SELECT
        (SELECT COUNT(*) FROM tasks WHERE project_id = $1) as total_tasks,
        (SELECT COUNT(*) FROM tasks WHERE project_id = $1 AND status = 'done') as completed_tasks,
        (SELECT COUNT(*) FROM srs_documents WHERE project_id = $1) as srs_count,
        (SELECT COUNT(*) FROM assessments WHERE project_id = $1) as assessment_count,
        (SELECT COUNT(*) FROM knowledge_files WHERE project_id = $1) as knowledge_count,
        (SELECT COUNT(*) FROM coaching_sessions WHERE project_id = $1) as coaching_count`,
      [projectId]
    );

    return { project: result.rows[0], members: members.rows, stats: stats.rows[0] };
  },

  async update(projectId, fields, userId) {
    const updateQuery = buildUpdateQuery('projects', fields, 'id', projectId);
    if (!updateQuery) return null;

    const result = await query(updateQuery.text, updateQuery.values);
    if (result.rows.length === 0) return null;

    await query(
      'INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id, details) VALUES ($1, $2, $3, $4, $5, $6)',
      [projectId, userId, 'project_updated', 'project', projectId, JSON.stringify({ updates: Object.keys(fields) })]
    );

    return result.rows[0];
  },

  async addMember(projectId, userId, role) {
    await query(
      'INSERT INTO project_members (project_id, user_id, role) VALUES ($1, $2, $3) ON CONFLICT (project_id, user_id) DO UPDATE SET role = $3',
      [projectId, userId, role || 'member']
    );
  },

  async getActivity(projectId, limit) {
    const result = await query(
      `SELECT al.*, u.first_name || ' ' || u.last_name as user_name
      FROM activity_log al LEFT JOIN users u ON al.user_id = u.id
      WHERE al.project_id = $1 ORDER BY al.created_at DESC LIMIT $2`,
      [projectId, Math.min(limit || 50, 100)]
    );
    return result.rows;
  },

  async listClients(userId) {
    const result = await query(
      `SELECT DISTINCT p.client_name, COUNT(*) as project_count
      FROM projects p
      WHERE p.client_name IS NOT NULL AND p.client_name != ''
        AND (p.id IN (SELECT project_id FROM project_members WHERE user_id = $1) OR p.created_by = $1)
      GROUP BY p.client_name
      ORDER BY p.client_name`,
      [userId]
    );
    return result.rows;
  },
};

module.exports = projectService;
