// ============================================================
// Codey Engine - Project Context & API Key Helpers
// ============================================================

const { query } = require('../db');

// Fetch project context for contextual responses
async function getProjectContext(projectId) {
  if (!projectId) return null;
  try {
    const project = await query('SELECT * FROM projects WHERE id = $1', [projectId]);
    if (project.rows.length === 0) return null;

    const tasks = await query('SELECT status, COUNT(*) as count FROM tasks WHERE project_id = $1 GROUP BY status', [
      projectId,
    ]);
    const srs = await query(
      'SELECT id, title, status, version FROM srs_documents WHERE project_id = $1 ORDER BY updated_at DESC LIMIT 3',
      [projectId]
    );
    const assessments = await query(
      'SELECT type, overall_score, passed FROM assessments WHERE project_id = $1 ORDER BY created_at DESC LIMIT 5',
      [projectId]
    );
    const knowledge = await query('SELECT COUNT(*) as count FROM knowledge_files WHERE project_id = $1', [projectId]);

    return {
      project: project.rows[0],
      taskSummary: tasks.rows,
      recentSRS: srs.rows,
      recentAssessments: assessments.rows,
      knowledgeCount: parseInt(knowledge.rows[0].count),
    };
  } catch (e) {
    return null;
  }
}

// Get the API key: first check settings table, then fall back to env var
async function getApiKey() {
  try {
    const result = await query("SELECT value FROM settings WHERE key = 'anthropic_api_key'");
    if (result.rows.length > 0 && result.rows[0].value) {
      return result.rows[0].value;
    }
  } catch (e) {
    // settings table may not exist yet, fall through
  }
  return process.env.ANTHROPIC_API_KEY || null;
}

module.exports = { getProjectContext, getApiKey };
