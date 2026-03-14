const express = require('express');
const { body, param } = require('express-validator');
const { query } = require('../db');
const { authenticate, requireProjectMembership } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = express.Router();

// Default assessment templates
const ASSESSMENT_TEMPLATES = {
  code_quality: {
    criteria: [
      { name: 'Code Standards', weight: 15, description: 'Adherence to coding standards and conventions' },
      { name: 'Modularity', weight: 15, description: 'Code is modular, loosely coupled, and highly cohesive' },
      { name: 'Error Handling', weight: 10, description: 'Comprehensive error handling and edge cases' },
      { name: 'Testing Coverage', weight: 15, description: 'Unit, integration, and E2E test coverage' },
      { name: 'Documentation', weight: 10, description: 'Code comments, API docs, and README quality' },
      { name: 'DRY Principle', weight: 10, description: 'No unnecessary code duplication' },
      { name: 'Naming Conventions', weight: 10, description: 'Clear, meaningful variable and function names' },
      { name: 'Complexity', weight: 15, description: 'Cyclomatic complexity within acceptable bounds' },
    ]
  },
  security: {
    criteria: [
      { name: 'Input Validation', weight: 15, description: 'All inputs sanitized and validated' },
      { name: 'Authentication', weight: 15, description: 'Robust auth mechanisms with MFA support' },
      { name: 'Authorization', weight: 15, description: 'Proper RBAC and least privilege' },
      { name: 'Data Protection', weight: 15, description: 'Encryption at rest and in transit' },
      { name: 'OWASP Top 10', weight: 15, description: 'Protection against OWASP Top 10 vulnerabilities' },
      { name: 'Dependency Security', weight: 10, description: 'No known vulnerable dependencies' },
      { name: 'Logging & Monitoring', weight: 15, description: 'Security events logged and monitored' },
    ]
  },
  performance: {
    criteria: [
      { name: 'Response Time', weight: 20, description: 'API response time under load' },
      { name: 'Resource Usage', weight: 15, description: 'CPU and memory consumption' },
      { name: 'Database Queries', weight: 20, description: 'Optimized queries, proper indexing' },
      { name: 'Caching Strategy', weight: 15, description: 'Effective caching implementation' },
      { name: 'Scalability', weight: 15, description: 'Horizontal and vertical scaling readiness' },
      { name: 'Bundle Size', weight: 15, description: 'Frontend bundle optimization' },
    ]
  },
  architecture: {
    criteria: [
      { name: 'Design Patterns', weight: 15, description: 'Appropriate use of design patterns' },
      { name: 'Separation of Concerns', weight: 15, description: 'Clear architectural boundaries' },
      { name: 'API Design', weight: 15, description: 'RESTful, consistent API contracts' },
      { name: 'Data Modeling', weight: 15, description: 'Normalized, efficient data models' },
      { name: 'Dependency Management', weight: 10, description: 'Clean dependency graph' },
      { name: 'Configuration', weight: 10, description: 'Externalized, environment-aware config' },
      { name: 'Deployment Architecture', weight: 20, description: 'CI/CD, containerization, infra-as-code' },
    ]
  },
  compliance: {
    criteria: [
      { name: 'Data Privacy', weight: 20, description: 'GDPR/POPIA compliance' },
      { name: 'Accessibility', weight: 15, description: 'WCAG 2.1 AA compliance' },
      { name: 'Audit Trail', weight: 15, description: 'Complete audit logging' },
      { name: 'License Compliance', weight: 15, description: 'Open source license compliance' },
      { name: 'Regulatory Standards', weight: 20, description: 'Industry-specific regulatory compliance' },
      { name: 'Documentation', weight: 15, description: 'Compliance documentation completeness' },
    ]
  },
  readiness: {
    criteria: [
      { name: 'Feature Completeness', weight: 20, description: 'All SRS requirements implemented' },
      { name: 'Test Coverage', weight: 15, description: 'Comprehensive test suite passing' },
      { name: 'Security Audit', weight: 15, description: 'Security assessment passed' },
      { name: 'Performance Benchmarks', weight: 15, description: 'Performance targets met' },
      { name: 'Documentation', weight: 10, description: 'User and technical docs complete' },
      { name: 'Deployment Pipeline', weight: 15, description: 'CI/CD pipeline tested and ready' },
      { name: 'Rollback Plan', weight: 10, description: 'Rollback procedures documented and tested' },
    ]
  },
  ai_readiness: {
    criteria: [
      { name: 'Observability Foundation', weight: 15, description: 'Distributed tracing (OpenTelemetry) instrumented before AI features. All LLM calls, tool invocations, and decision points traced.' },
      { name: 'LLM Gateway & Provider Abstraction', weight: 10, description: 'Proxy layer between app and LLM providers. Can switch providers without code changes.' },
      { name: 'Structured Output Contracts', weight: 15, description: 'All AI interactions use defined input/output schemas (JSON Schema, Pydantic). Prompts versioned as code.' },
      { name: 'Evaluation Pipeline', weight: 15, description: 'Automated evals on every change. Regression dataset exists. LLM-as-judge configured.' },
      { name: 'Input Guardrails', weight: 10, description: 'Input validation active. Prompt injection protection. Malformed input handling.' },
      { name: 'Output Guardrails', weight: 10, description: 'PII detection, toxicity screening, confidence scoring with escalation thresholds.' },
      { name: 'Human-in-the-Loop', weight: 5, description: 'Escalation workflows defined. Periodic human audits scheduled.' },
      { name: 'Graceful Degradation', weight: 10, description: 'Model fallback chain exists. Rollback mechanism tested. Degradation plan documented.' },
      { name: 'Cost Management', weight: 5, description: 'Token usage tracked per feature/user. Semantic caching configured. Budget alerts set.' },
      { name: 'Security & Compliance', weight: 5, description: 'Red-team testing done. Audit trails log all AI decisions. Risk assessment documented.' },
    ]
  },
  ai_evaluation: {
    criteria: [
      { name: 'Automated Metrics', weight: 15, description: 'Code-based eval metrics running (BLEU, ROUGE, semantic similarity, task completion rates).' },
      { name: 'LLM-as-Judge', weight: 15, description: 'Separate LLM evaluating primary model outputs against calibrated rubrics.' },
      { name: 'Human Evaluation Cadence', weight: 10, description: 'Periodic human audits of agent traces happening on schedule.' },
      { name: 'Regression Dataset', weight: 15, description: 'Curated dataset of expected behaviors. Updated from production incidents.' },
      { name: 'Production Monitoring', weight: 15, description: 'Quality, latency, cost, and error rate dashboards live. Alerts configured.' },
      { name: 'Drift Detection', weight: 15, description: 'Data drift and concept drift monitored. Retraining triggers configured.' },
      { name: 'Feedback Loop', weight: 15, description: 'Pipeline from production traces to regression datasets runs automatically.' },
    ]
  }
};

// Get assessment templates
router.get('/templates', authenticate, (req, res) => {
  res.json({ templates: ASSESSMENT_TEMPLATES });
});

// List assessments for a project
router.get('/project/:projectId', authenticate, [param('projectId').isUUID()], validate, requireProjectMembership, async (req, res) => {
  try {
    const typeFilter = req.query.type ? 'AND a.type = $2' : '';
    const params = [req.params.projectId];
    if (req.query.type) params.push(req.query.type);

    const result = await query(`
      SELECT a.*, u.first_name || ' ' || u.last_name as assessor_name
      FROM assessments a LEFT JOIN users u ON a.assessed_by = u.id
      WHERE a.project_id = $1 ${typeFilter}
      ORDER BY a.created_at DESC
    `, params);
    res.json({ assessments: result.rows });
  } catch (err) {
    console.error('List assessments error:', err);
    res.status(500).json({ error: 'Failed to fetch assessments' });
  }
});

// Create assessment
router.post('/', authenticate, [
  body('project_id').isUUID(),
  body('type').isIn(['code_quality', 'security', 'performance', 'architecture', 'compliance', 'readiness', 'ai_readiness', 'ai_evaluation']),
  body('title').trim().notEmpty().escape(),
  body('description').optional().trim().escape(),
  body('criteria').optional().isArray(),
  body('use_template').optional().isBoolean(),
], validate, requireProjectMembership, async (req, res) => {
  try {
    const { project_id, type, title, description, criteria, use_template } = req.body;
    const assessmentCriteria = (use_template !== false && ASSESSMENT_TEMPLATES[type])
      ? ASSESSMENT_TEMPLATES[type].criteria.map(c => ({ ...c, score: 0, notes: '' }))
      : (criteria || []);

    const result = await query(`
      INSERT INTO assessments (project_id, type, title, description, criteria, assessed_by)
      VALUES ($1, $2, $3, $4, $5, $6) RETURNING *
    `, [project_id, type, title, description || '', JSON.stringify(assessmentCriteria), req.user.id]);

    await query('INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id, details) VALUES ($1, $2, $3, $4, $5, $6)',
      [project_id, req.user.id, 'assessment_created', 'assessment', result.rows[0].id, JSON.stringify({ type })]);

    res.status(201).json({ assessment: result.rows[0] });
  } catch (err) {
    console.error('Create assessment error:', err);
    res.status(500).json({ error: 'Failed to create assessment' });
  }
});

// Get single assessment
router.get('/:id', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const result = await query(`
      SELECT a.*, u.first_name || ' ' || u.last_name as assessor_name
      FROM assessments a LEFT JOIN users u ON a.assessed_by = u.id WHERE a.id = $1
    `, [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Assessment not found' });
    res.json({ assessment: result.rows[0] });
  } catch (err) {
    console.error('Get assessment error:', err);
    res.status(500).json({ error: 'Failed to fetch assessment' });
  }
});

// Update assessment (score criteria, add findings)
router.put('/:id', authenticate, [
  param('id').isUUID(),
  body('criteria').optional().isArray(),
  body('findings').optional().isArray(),
  body('recommendations').optional().isArray(),
  body('blockers').optional().isArray(),
], validate, async (req, res) => {
  try {
    const { criteria, findings, recommendations, blockers } = req.body;
    const updates = [];
    const values = [];
    let idx = 1;

    if (criteria) {
      updates.push(`criteria = $${idx++}`);
      values.push(JSON.stringify(criteria));

      // Calculate overall score
      const totalWeight = criteria.reduce((sum, c) => sum + (c.weight || 0), 0);
      const weightedScore = criteria.reduce((sum, c) => sum + ((c.score || 0) * (c.weight || 0) / 100), 0);
      const overall = totalWeight > 0 ? (weightedScore / totalWeight) * 100 : 0;
      updates.push(`overall_score = $${idx++}`);
      values.push(overall.toFixed(2));
      updates.push(`passed = $${idx++}`);
      values.push(overall >= 70);
    }
    if (findings) { updates.push(`findings = $${idx++}`); values.push(JSON.stringify(findings)); }
    if (recommendations) { updates.push(`recommendations = $${idx++}`); values.push(JSON.stringify(recommendations)); }
    if (blockers) { updates.push(`blockers = $${idx++}`); values.push(JSON.stringify(blockers)); }

    if (updates.length === 0) return res.status(400).json({ error: 'No fields to update' });

    values.push(req.params.id);
    const result = await query(`UPDATE assessments SET ${updates.join(', ')} WHERE id = $${idx} RETURNING *`, values);

    if (result.rows.length === 0) return res.status(404).json({ error: 'Assessment not found' });
    res.json({ assessment: result.rows[0] });
  } catch (err) {
    console.error('Update assessment error:', err);
    res.status(500).json({ error: 'Failed to update assessment' });
  }
});

module.exports = router;
