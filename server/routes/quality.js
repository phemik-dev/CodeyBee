const express = require('express');
const logger = require('../utils/logger');
const { query } = require('../db');
const { authenticate, requireProjectMembership } = require('../middleware/auth');
const { analyzeRepo, BELTS, CHECKS } = require('../services/qualityAnalyzer');
const GitHubService = require('../services/github');

const router = express.Router();

// POST /api/quality/analyze — Run automated quality analysis
router.post('/analyze', authenticate, async (req, res) => {
  try {
    const { project_id, owner, repo } = req.body;

    let repoOwner = owner;
    let repoName = repo;
    let projectId = project_id;
    let githubToken = null;

    // Get user's github token
    const userResult = await query('SELECT github_token FROM users WHERE id = $1', [req.user.id]);
    if (userResult.rows.length > 0 && userResult.rows[0].github_token) {
      githubToken = userResult.rows[0].github_token;
    }

    // If project_id provided, look up repo info from project
    if (projectId) {
      const projectResult = await query('SELECT * FROM projects WHERE id = $1', [projectId]);
      if (projectResult.rows.length === 0) {
        return res.status(404).json({ error: 'Project not found' });
      }
      const project = projectResult.rows[0];

      // Parse owner/repo from repository_url if not provided
      if (!repoOwner || !repoName) {
        if (project.repository_url) {
          const parsed = GitHubService.parseRepoUrl(project.repository_url);
          if (parsed) {
            repoOwner = parsed.owner;
            repoName = parsed.repo;
          }
        }
      }
    }

    if (!repoOwner || !repoName) {
      return res.status(400).json({
        error:
          'Repository owner and name are required. Provide owner/repo or connect a GitHub repository to the project.',
      });
    }

    if (!githubToken) {
      return res.status(400).json({ error: 'GitHub token required. Connect your GitHub account in profile settings.' });
    }

    // Run analysis
    const result = await analyzeRepo(repoOwner, repoName, githubToken);

    // Store as automated assessment if project_id provided
    if (projectId) {
      const assessmentResult = await query(
        `INSERT INTO assessments (project_id, type, title, description, criteria, overall_score, max_score, pass_threshold, passed, findings, recommendations, assessed_by)
         VALUES ($1, 'automated', $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
         RETURNING id`,
        [
          projectId,
          `Auto Quality Assessment — ${result.belt.label} (${result.score}%)`,
          `Automated quality analysis of ${repoOwner}/${repoName}. Belt: ${result.belt.label} (${result.score}%). ${result.checks.filter((c) => c.pass).length}/${result.checks.length} checks passed.`,
          JSON.stringify(
            result.checks.map((c) => ({
              name: c.name,
              category: c.category,
              weight: c.weight,
              score: c.pass ? 100 : 0,
              pass: c.pass,
              detail: c.detail,
              what: c.what,
              why: c.why,
              how: c.how,
            }))
          ),
          result.score,
          100,
          60,
          result.score >= 60,
          JSON.stringify(
            result.checks
              .filter((c) => !c.pass)
              .map((c) => ({
                severity: c.weight >= 4 ? 'high' : c.weight >= 2 ? 'medium' : 'low',
                description: `${c.what}: ${c.detail}`,
                category: c.category,
              }))
          ),
          JSON.stringify([
            ...result.coachPlan.quickWins.map((q) => ({
              priority: 'quick_win',
              description: `[${q.category}] ${q.action}`,
            })),
            ...result.coachPlan.highImpact.map((h) => ({
              priority: 'high_impact',
              description: `[${h.category}] ${h.action}`,
            })),
          ]),
          req.user.id,
        ]
      );

      result.assessmentId = assessmentResult.rows[0].id;
    }

    res.json({ result });
  } catch (err) {
    logger.error({ err }, 'Quality analysis error');
    res.status(500).json({ error: err.message || 'Quality analysis failed' });
  }
});

// GET /api/quality/belts — Return belt system configuration
router.get('/belts', (req, res) => {
  res.json({
    belts: BELTS,
    checks: CHECKS.map((c) => ({ name: c.name, category: c.category, weight: c.weight, what: c.what })),
  });
});

// GET /api/quality/project/:projectId/score — Get latest automated score for a project
router.get('/project/:projectId/score', authenticate, async (req, res) => {
  try {
    const { projectId } = req.params;
    const result = await query(
      `SELECT id, title, overall_score, criteria, findings, recommendations, created_at
       FROM assessments
       WHERE project_id = $1 AND type = 'automated'
       ORDER BY created_at DESC
       LIMIT 1`,
      [projectId]
    );

    if (result.rows.length === 0) {
      return res.json({ score: null, belt: null, message: 'No automated assessment found' });
    }

    const assessment = result.rows[0];
    const score = parseFloat(assessment.overall_score) || 0;
    const { getBelt } = require('../services/qualityAnalyzer');
    const belt = getBelt(score);

    res.json({
      score,
      belt,
      assessmentId: assessment.id,
      title: assessment.title,
      criteria: assessment.criteria,
      findings: assessment.findings,
      recommendations: assessment.recommendations,
      analyzedAt: assessment.created_at,
    });
  } catch (err) {
    logger.error({ err }, 'Error fetching quality score');
    res.status(500).json({ error: 'Failed to fetch quality score' });
  }
});

module.exports = router;
