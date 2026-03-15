const { query } = require('../db');
const logger = require('../utils/logger');

const ALL_TYPES = [
  'code_quality',
  'security',
  'performance',
  'architecture',
  'compliance',
  'readiness',
  'ai_readiness',
  'ai_evaluation',
];

const assessmentService = {
  async listByProject(projectId, typeFilter) {
    const params = [projectId];
    let typeClause = '';
    if (typeFilter) {
      typeClause = 'AND a.type = $2';
      params.push(typeFilter);
    }

    const result = await query(
      `SELECT a.*, u.first_name || ' ' || u.last_name as assessor_name
      FROM assessments a LEFT JOIN users u ON a.assessed_by = u.id
      WHERE a.project_id = $1 ${typeClause}
      ORDER BY a.created_at DESC`,
      params
    );
    return result.rows;
  },

  async create(data, userId) {
    const { project_id, type, title, description, criteria: inputCriteria } = data;

    const result = await query(
      `INSERT INTO assessments (project_id, type, title, description, criteria, assessed_by)
      VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [project_id, type, title, description || '', JSON.stringify(inputCriteria), userId]
    );

    await query(
      'INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id, details) VALUES ($1, $2, $3, $4, $5, $6)',
      [project_id, userId, 'assessment_created', 'assessment', result.rows[0].id, JSON.stringify({ type })]
    );

    return result.rows[0];
  },

  async getById(id) {
    const result = await query(
      `SELECT a.*, u.first_name || ' ' || u.last_name as assessor_name
      FROM assessments a LEFT JOIN users u ON a.assessed_by = u.id WHERE a.id = $1`,
      [id]
    );
    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  async updateScores(id, { criteria, findings, recommendations, blockers }) {
    const updates = [];
    const values = [];
    let idx = 1;

    if (criteria) {
      updates.push(`criteria = $${idx++}`);
      values.push(JSON.stringify(criteria));

      // Calculate overall score
      const totalWeight = criteria.reduce((sum, c) => sum + (c.weight || 0), 0);
      const weightedScore = criteria.reduce((sum, c) => sum + ((c.score || 0) * (c.weight || 0)) / 100, 0);
      const overall = totalWeight > 0 ? (weightedScore / totalWeight) * 100 : 0;
      const passed = overall >= 70;

      updates.push(`overall_score = $${idx++}`);
      values.push(overall.toFixed(2));
      updates.push(`passed = $${idx++}`);
      values.push(passed);
    }
    if (findings) {
      updates.push(`findings = $${idx++}`);
      values.push(JSON.stringify(findings));
    }
    if (recommendations) {
      updates.push(`recommendations = $${idx++}`);
      values.push(JSON.stringify(recommendations));
    }
    if (blockers) {
      updates.push(`blockers = $${idx++}`);
      values.push(JSON.stringify(blockers));
    }

    if (updates.length === 0) return { empty: true };

    values.push(id);
    const result = await query(`UPDATE assessments SET ${updates.join(', ')} WHERE id = $${idx} RETURNING *`, values);

    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  async deleteById(id) {
    const result = await query('DELETE FROM assessments WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  async getProjectSummary(projectId) {
    // Get latest assessment of each type for the project
    const result = await query(
      `SELECT DISTINCT ON (type) type, overall_score, passed, criteria, findings, recommendations, blockers, created_at, title
      FROM assessments
      WHERE project_id = $1 AND overall_score IS NOT NULL
      ORDER BY type, created_at DESC`,
      [projectId]
    );

    const assessments = result.rows;
    const totalScore = assessments.reduce((sum, a) => sum + parseFloat(a.overall_score || 0), 0);
    const avgScore = assessments.length > 0 ? totalScore / assessments.length : 0;
    const allPassed = assessments.length > 0 && assessments.every((a) => a.passed);
    const totalFindings = assessments.reduce((sum, a) => sum + (a.findings || []).length, 0);
    const totalBlockers = assessments.reduce((sum, a) => sum + (a.blockers || []).length, 0);

    // Identify weakest areas
    const weakest = [...assessments].sort((a, b) => (a.overall_score || 0) - (b.overall_score || 0)).slice(0, 3);

    // Coverage
    const coveredTypes = assessments.map((a) => a.type);
    const missingTypes = ALL_TYPES.filter((t) => !coveredTypes.includes(t));

    return {
      summary: {
        overall_health: Math.round(avgScore * 100) / 100,
        all_passed: allPassed,
        assessments_completed: assessments.length,
        assessments_total: ALL_TYPES.length,
        coverage_percent: Math.round((assessments.length / ALL_TYPES.length) * 100),
        total_findings: totalFindings,
        total_blockers: totalBlockers,
        weakest_areas: weakest.map((a) => ({ type: a.type, score: a.overall_score })),
        missing_assessments: missingTypes,
      },
      assessments: assessments.map((a) => ({
        type: a.type,
        title: a.title,
        score: a.overall_score,
        passed: a.passed,
        findings_count: (a.findings || []).length,
        blockers_count: (a.blockers || []).length,
        assessed_at: a.created_at,
      })),
    };
  },

  async getProjectHistory(projectId, typeFilter) {
    let where = 'WHERE a.project_id = $1 AND a.overall_score IS NOT NULL';
    const params = [projectId];
    if (typeFilter) {
      where += ' AND a.type = $2';
      params.push(typeFilter);
    }

    const result = await query(
      `SELECT a.id, a.type, a.title, a.overall_score, a.passed, a.created_at,
        u.first_name || ' ' || u.last_name as assessor_name
      FROM assessments a LEFT JOIN users u ON a.assessed_by = u.id
      ${where}
      ORDER BY a.created_at ASC`,
      params
    );
    return result.rows;
  },

  async getReport(id, templates) {
    const result = await query(
      `SELECT a.*, u.first_name || ' ' || u.last_name as assessor_name,
        p.name as project_name
      FROM assessments a
      LEFT JOIN users u ON a.assessed_by = u.id
      LEFT JOIN projects p ON a.project_id = p.id
      WHERE a.id = $1`,
      [id]
    );

    if (result.rows.length === 0) return null;

    const a = result.rows[0];
    const criteria = a.criteria || [];
    const passed = criteria.filter((c) => (c.score || 0) >= 70);
    const failed = criteria.filter((c) => (c.score || 0) < 70);
    const critical = criteria.filter((c) => (c.score || 0) < 40);

    // Get the template for guidance
    const template = templates[a.type];
    const criteriaWithGuidance = criteria.map((c) => {
      const templateCriterion = template ? template.criteria.find((tc) => tc.name === c.name) : null;
      return {
        ...c,
        guidance: templateCriterion ? templateCriterion.guidance : [],
        status: (c.score || 0) >= 70 ? 'pass' : (c.score || 0) >= 40 ? 'needs_improvement' : 'critical',
      };
    });

    return {
      report: {
        title: a.title,
        type: a.type,
        project: a.project_name,
        assessor: a.assessor_name,
        date: a.created_at,
        overall_score: a.overall_score,
        passed: a.passed,
        summary: {
          criteria_total: criteria.length,
          criteria_passed: passed.length,
          criteria_failed: failed.length,
          criteria_critical: critical.length,
          findings_count: (a.findings || []).length,
          recommendations_count: (a.recommendations || []).length,
          blockers_count: (a.blockers || []).length,
        },
        criteria: criteriaWithGuidance,
        findings: a.findings || [],
        recommendations: a.recommendations || [],
        blockers: a.blockers || [],
      },
    };
  },

  async getForPdfExport(id) {
    const result = await query(
      `SELECT a.*, u.first_name || ' ' || u.last_name as assessor_name,
        p.name as project_name, p.description as project_description
      FROM assessments a
      LEFT JOIN users u ON a.assessed_by = u.id
      LEFT JOIN projects p ON a.project_id = p.id
      WHERE a.id = $1`,
      [id]
    );
    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  async compare(id1, id2) {
    const [r1, r2] = await Promise.all([
      query(
        `SELECT a.*, u.first_name || ' ' || u.last_name as assessor_name FROM assessments a LEFT JOIN users u ON a.assessed_by = u.id WHERE a.id = $1`,
        [id1]
      ),
      query(
        `SELECT a.*, u.first_name || ' ' || u.last_name as assessor_name FROM assessments a LEFT JOIN users u ON a.assessed_by = u.id WHERE a.id = $1`,
        [id2]
      ),
    ]);

    if (r1.rows.length === 0 || r2.rows.length === 0) return null;

    const a1 = r1.rows[0];
    const a2 = r2.rows[0];
    const c1 = a1.criteria || [];
    const c2 = a2.criteria || [];

    // Build comparison by criterion name
    const allNames = [...new Set([...c1.map((c) => c.name), ...c2.map((c) => c.name)])];
    const comparison = allNames.map((name) => {
      const before = c1.find((c) => c.name === name);
      const after = c2.find((c) => c.name === name);
      const scoreBefore = before ? before.score || 0 : null;
      const scoreAfter = after ? after.score || 0 : null;
      const delta = scoreBefore !== null && scoreAfter !== null ? scoreAfter - scoreBefore : null;
      return { name, before: scoreBefore, after: scoreAfter, delta };
    });

    const overallDelta = (parseFloat(a2.overall_score) || 0) - (parseFloat(a1.overall_score) || 0);
    const improved = comparison.filter((c) => c.delta !== null && c.delta > 0).length;
    const declined = comparison.filter((c) => c.delta !== null && c.delta < 0).length;
    const unchanged = comparison.filter((c) => c.delta !== null && c.delta === 0).length;

    return {
      comparison: {
        before: {
          id: a1.id,
          title: a1.title,
          type: a1.type,
          score: a1.overall_score,
          passed: a1.passed,
          date: a1.created_at,
          assessor: a1.assessor_name,
        },
        after: {
          id: a2.id,
          title: a2.title,
          type: a2.type,
          score: a2.overall_score,
          passed: a2.passed,
          date: a2.created_at,
          assessor: a2.assessor_name,
        },
        overall_delta: overallDelta,
        criteria: comparison,
        summary: { improved, declined, unchanged, total: allNames.length },
      },
    };
  },
};

module.exports = assessmentService;
