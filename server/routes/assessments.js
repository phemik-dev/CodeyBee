const express = require('express');
const logger = require('../utils/logger');
const { body, param } = require('express-validator');
const { authenticate, requireProjectMembership } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const assessmentService = require('../services/assessmentService');

const router = express.Router();

// Default assessment templates
const ASSESSMENT_TEMPLATES = require('../data/assessmentTemplates');

// Get assessment templates
router.get('/templates', authenticate, (req, res) => {
  res.json({ templates: ASSESSMENT_TEMPLATES });
});

// List assessments for a project
router.get(
  '/project/:projectId',
  authenticate,
  [param('projectId').isUUID()],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const assessments = await assessmentService.listByProject(req.params.projectId, req.query.type);
      res.json({ assessments });
    } catch (err) {
      logger.error({ err }, 'List assessments error');
      res.status(500).json({ error: 'Failed to fetch assessments' });
    }
  }
);

// Create assessment
router.post(
  '/',
  authenticate,
  [
    body('project_id').isUUID(),
    body('type').isIn([
      'code_quality',
      'security',
      'performance',
      'architecture',
      'compliance',
      'readiness',
      'ai_readiness',
      'ai_evaluation',
    ]),
    body('title').trim().notEmpty().escape(),
    body('description').optional().trim().escape(),
    body('criteria').optional().isArray(),
    body('use_template').optional().isBoolean(),
  ],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const { project_id, type, title, description, criteria, use_template } = req.body;

      // Resolve criteria from template or input (HTTP-layer concern: template lookup)
      const assessmentCriteria =
        use_template !== false && ASSESSMENT_TEMPLATES[type]
          ? ASSESSMENT_TEMPLATES[type].criteria.map((c) => ({ ...c, score: 0, notes: '' }))
          : criteria || [];

      const assessment = await assessmentService.create(
        { project_id, type, title, description, criteria: assessmentCriteria },
        req.user.id
      );
      res.status(201).json({ assessment });
    } catch (err) {
      logger.error({ err }, 'Create assessment error');
      res.status(500).json({ error: 'Failed to create assessment' });
    }
  }
);

// Get single assessment
router.get('/:id', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const assessment = await assessmentService.getById(req.params.id);
    if (!assessment) return res.status(404).json({ error: 'Assessment not found' });
    res.json({ assessment });
  } catch (err) {
    logger.error({ err }, 'Get assessment error');
    res.status(500).json({ error: 'Failed to fetch assessment' });
  }
});

// Update assessment (score criteria, add findings)
router.put(
  '/:id',
  authenticate,
  [
    param('id').isUUID(),
    body('criteria').optional().isArray(),
    body('findings').optional().isArray(),
    body('findings.*.text').optional().isString(),
    body('findings.*.severity').optional().isIn(['critical', 'high', 'medium', 'low']),
    body('recommendations').optional().isArray(),
    body('blockers').optional().isArray(),
  ],
  validate,
  async (req, res) => {
    try {
      const { criteria, findings, recommendations, blockers } = req.body;
      const result = await assessmentService.updateScores(req.params.id, {
        criteria,
        findings,
        recommendations,
        blockers,
      });

      if (result && result.empty) return res.status(400).json({ error: 'No fields to update' });
      if (!result) return res.status(404).json({ error: 'Assessment not found' });
      res.json({ assessment: result });
    } catch (err) {
      logger.error({ err }, 'Update assessment error');
      res.status(500).json({ error: 'Failed to update assessment' });
    }
  }
);

// Delete assessment
router.delete('/:id', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const deleted = await assessmentService.deleteById(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Assessment not found' });
    res.json({ message: 'Assessment deleted' });
  } catch (err) {
    logger.error({ err }, 'Delete assessment error');
    res.status(500).json({ error: 'Failed to delete assessment' });
  }
});

// Project health summary (aggregate scores across all assessment types)
router.get(
  '/project/:projectId/summary',
  authenticate,
  [param('projectId').isUUID()],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const data = await assessmentService.getProjectSummary(req.params.projectId);
      res.json(data);
    } catch (err) {
      logger.error({ err }, 'Project summary error');
      res.status(500).json({ error: 'Failed to fetch project summary' });
    }
  }
);

// Assessment history (track scores over time for a specific type)
router.get(
  '/project/:projectId/history',
  authenticate,
  [param('projectId').isUUID()],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const history = await assessmentService.getProjectHistory(req.params.projectId, req.query.type);
      res.json({ history });
    } catch (err) {
      logger.error({ err }, 'Assessment history error');
      res.status(500).json({ error: 'Failed to fetch history' });
    }
  }
);

// Generate assessment report (structured JSON for export/display)
router.get('/:id/report', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const data = await assessmentService.getReport(req.params.id, ASSESSMENT_TEMPLATES);
    if (!data) return res.status(404).json({ error: 'Assessment not found' });
    res.json(data);
  } catch (err) {
    logger.error({ err }, 'Assessment report error');
    res.status(500).json({ error: 'Failed to generate report' });
  }
});

// Export assessment as PDF
router.get('/:id/export/pdf', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const AssessmentPDFReport = require('../services/pdfReport');

    const assessment = await assessmentService.getForPdfExport(req.params.id);
    if (!assessment) return res.status(404).json({ error: 'Assessment not found' });

    const template = ASSESSMENT_TEMPLATES[assessment.type];
    const project = { name: assessment.project_name, description: assessment.project_description };

    const report = new AssessmentPDFReport(assessment, project, template);
    const doc = report.generate();

    const filename = `${(assessment.title || 'assessment').replace(/[^a-zA-Z0-9]/g, '_')}_report.pdf`;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

    doc.pipe(res);
    doc.end();
  } catch (err) {
    logger.error({ err }, 'PDF export error');
    res.status(500).json({ error: 'Failed to generate PDF report' });
  }
});

// Compare two assessments
router.get(
  '/compare/:id1/:id2',
  authenticate,
  [param('id1').isUUID(), param('id2').isUUID()],
  validate,
  async (req, res) => {
    try {
      const data = await assessmentService.compare(req.params.id1, req.params.id2);
      if (!data) return res.status(404).json({ error: 'One or both assessments not found' });
      res.json(data);
    } catch (err) {
      logger.error({ err }, 'Compare assessments error');
      res.status(500).json({ error: 'Failed to compare assessments' });
    }
  }
);

router.ASSESSMENT_TEMPLATES = ASSESSMENT_TEMPLATES;
module.exports = router;
