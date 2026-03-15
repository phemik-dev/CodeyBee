const express = require('express');
const logger = require('../utils/logger');
const { body, param } = require('express-validator');
const { query } = require('../db');
const { authenticate, requireProjectMembership } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const GitHubService = require('../services/github');
const RepoAnalyzer = require('../services/repoAnalyzer');

const router = express.Router();

// Connect a GitHub repo to a project
router.post(
  '/connect',
  authenticate,
  [
    body('project_id').isUUID(),
    body('repo_url').trim().notEmpty().withMessage('Repository URL required'),
    body('github_token').trim().notEmpty().withMessage('GitHub token required'),
  ],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const { project_id, repo_url, github_token } = req.body;

      // Parse the repo URL
      const parsed = GitHubService.parseRepoUrl(repo_url);
      if (!parsed) {
        return res
          .status(400)
          .json({ error: 'Invalid GitHub repository URL. Use format: owner/repo or https://github.com/owner/repo' });
      }

      // Verify the repo exists and token works
      const gh = new GitHubService(github_token);
      let repoData;
      try {
        repoData = await gh.getRepo(parsed.owner, parsed.repo);
      } catch (err) {
        return res
          .status(400)
          .json({ error: `Cannot access repository: ${err.message}. Check the URL and token permissions.` });
      }

      // Store connection (update project with repo URL)
      await query('UPDATE projects SET repository_url = $1 WHERE id = $2', [
        `https://github.com/${parsed.owner}/${parsed.repo}`,
        project_id,
      ]);

      // Store the GitHub connection details in git_repositories table
      const existing = await query("SELECT id FROM git_repositories WHERE project_id = $1 AND status = 'connected'", [
        project_id,
      ]);

      if (existing.rows.length > 0) {
        await query('UPDATE git_repositories SET name = $1, path = $2, structure = $3 WHERE id = $4', [
          repoData.full_name,
          `https://github.com/${parsed.owner}/${parsed.repo}`,
          JSON.stringify({ owner: parsed.owner, repo: parsed.repo, token_hint: github_token.substring(0, 8) + '...' }),
          existing.rows[0].id,
        ]);
      } else {
        await query(
          "INSERT INTO git_repositories (project_id, name, path, status, structure, generated_at) VALUES ($1, $2, $3, 'connected', $4, NOW())",
          [
            project_id,
            repoData.full_name,
            `https://github.com/${parsed.owner}/${parsed.repo}`,
            JSON.stringify({
              owner: parsed.owner,
              repo: parsed.repo,
              token_hint: github_token.substring(0, 8) + '...',
            }),
          ]
        );
      }

      await query(
        'INSERT INTO activity_log (project_id, user_id, action, entity_type, details) VALUES ($1, $2, $3, $4, $5)',
        [project_id, req.user.id, 'github_connected', 'project', JSON.stringify({ repo: repoData.full_name })]
      );

      res.json({
        connected: true,
        repo: {
          name: repoData.full_name,
          description: repoData.description,
          language: repoData.language,
          stars: repoData.stargazers_count,
          default_branch: repoData.default_branch,
          private: repoData.private,
          url: repoData.html_url,
        },
      });
    } catch (err) {
      logger.error({ err }, 'GitHub connect error');
      res.status(500).json({ error: 'Failed to connect GitHub repository' });
    }
  }
);

// Analyze a connected GitHub repo
router.post(
  '/analyze',
  authenticate,
  [body('project_id').isUUID(), body('github_token').trim().notEmpty().withMessage('GitHub token required')],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const { project_id, github_token } = req.body;

      // Get the connected repo
      const project = await query('SELECT repository_url FROM projects WHERE id = $1', [project_id]);
      if (!project.rows[0]?.repository_url) {
        return res.status(400).json({ error: 'No GitHub repository connected to this project. Connect one first.' });
      }

      const parsed = GitHubService.parseRepoUrl(project.rows[0].repository_url);
      if (!parsed) return res.status(400).json({ error: 'Invalid repository URL stored' });

      const gh = new GitHubService(github_token);

      // Fetch repo first to get default branch, then the rest in parallel
      const repoData = await gh.getRepo(parsed.owner, parsed.repo);
      const defaultBranch = repoData.default_branch || 'main';

      const [languages, tree, branches, pkgContent] = await Promise.all([
        gh.getLanguages(parsed.owner, parsed.repo),
        gh.getTree(parsed.owner, parsed.repo, defaultBranch).catch(() => ({ tree: [] })),
        gh.getBranches(parsed.owner, parsed.repo).catch(() => []),
        gh.getFileContent(parsed.owner, parsed.repo, 'package.json'),
      ]);

      let packageJson = null;
      if (pkgContent) {
        try {
          packageJson = JSON.parse(pkgContent);
        } catch (e) {}
      }

      const branchProtection = await gh.getBranchProtection(parsed.owner, parsed.repo, defaultBranch);

      // Fetch key file contents for deeper analysis
      const eslintFiles = ['.eslintrc.json', '.eslintrc.js', '.eslintrc', 'eslint.config.js'];
      const routeFiles = tree.tree
        ? tree.tree
            .filter((f) => f.path.includes('/routes/') && f.path.endsWith('.js'))
            .slice(0, 5)
            .map((f) => f.path)
        : [];
      const middlewareFiles = tree.tree
        ? tree.tree
            .filter((f) => f.path.includes('/middleware/') && f.path.endsWith('.js'))
            .slice(0, 3)
            .map((f) => f.path)
        : [];
      const errorFiles = tree.tree
        ? tree.tree
            .filter((f) => /errors?\.(js|ts)$/.test(f.path) && !f.path.includes('node_modules'))
            .slice(0, 2)
            .map((f) => f.path)
        : [];
      const entryFiles = tree.tree
        ? tree.tree
            .filter((f) => /^(server\/)?index\.(js|ts)$/.test(f.path) || /^(src\/)?app\.(js|ts)$/.test(f.path))
            .slice(0, 2)
            .map((f) => f.path)
        : [];
      const utilFiles = tree.tree
        ? tree.tree
            .filter((f) => f.path.includes('/utils/') && f.path.endsWith('.js'))
            .slice(0, 3)
            .map((f) => f.path)
        : [];
      const filesToFetch = [
        ...eslintFiles,
        ...entryFiles,
        ...routeFiles,
        ...middlewareFiles,
        ...errorFiles,
        ...utilFiles,
      ].slice(0, 15);

      const fileContents = {};
      await Promise.all(
        filesToFetch.map(async (filePath) => {
          const content = await gh.getFileContent(parsed.owner, parsed.repo, filePath);
          if (content) fileContents[filePath] = content;
        })
      );

      // Run analysis
      const analyzer = new RepoAnalyzer(
        repoData,
        tree,
        languages,
        packageJson,
        branches,
        branchProtection,
        fileContents
      );
      const analysis = analyzer.analyzeAll();

      // Log the analysis
      await query(
        'INSERT INTO activity_log (project_id, user_id, action, entity_type, details) VALUES ($1, $2, $3, $4, $5)',
        [
          project_id,
          req.user.id,
          'github_analyzed',
          'project',
          JSON.stringify({ repo: repoData.full_name, files: analysis.repo.total_files }),
        ]
      );

      res.json({ analysis });
    } catch (err) {
      logger.error({ err }, 'GitHub analyze error');
      res.status(500).json({ error: `Analysis failed: ${err.message}` });
    }
  }
);

// Create assessments from GitHub analysis
router.post(
  '/auto-assess',
  authenticate,
  [body('project_id').isUUID(), body('github_token').trim().notEmpty(), body('types').optional().isArray()],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const { project_id, github_token, types } = req.body;
      const assessTypes = types || ['code_quality', 'security', 'architecture'];

      // Get repo URL
      const project = await query('SELECT name, repository_url FROM projects WHERE id = $1', [project_id]);
      if (!project.rows[0]?.repository_url) {
        return res.status(400).json({ error: 'No GitHub repository connected' });
      }

      const parsed = GitHubService.parseRepoUrl(project.rows[0].repository_url);
      if (!parsed) return res.status(400).json({ error: 'Invalid repository URL' });

      const gh = new GitHubService(github_token);

      // Fetch repo first for default branch, then rest in parallel
      const repoData = await gh.getRepo(parsed.owner, parsed.repo);
      const defaultBranch = repoData.default_branch || 'main';

      const [languages, tree, branches, pkgContent] = await Promise.all([
        gh.getLanguages(parsed.owner, parsed.repo),
        gh.getTree(parsed.owner, parsed.repo, defaultBranch).catch(() => ({ tree: [] })),
        gh.getBranches(parsed.owner, parsed.repo).catch(() => []),
        gh.getFileContent(parsed.owner, parsed.repo, 'package.json'),
      ]);

      let packageJson = null;
      if (pkgContent) {
        try {
          packageJson = JSON.parse(pkgContent);
        } catch (e) {}
      }

      const branchProtection = await gh.getBranchProtection(parsed.owner, parsed.repo, defaultBranch);

      // Fetch key file contents for deeper analysis
      const eslintFiles = ['.eslintrc.json', '.eslintrc.js', '.eslintrc', 'eslint.config.js'];
      const routeFiles = tree.tree
        ? tree.tree
            .filter((f) => f.path.includes('/routes/') && f.path.endsWith('.js'))
            .slice(0, 5)
            .map((f) => f.path)
        : [];
      const middlewareFiles = tree.tree
        ? tree.tree
            .filter((f) => f.path.includes('/middleware/') && f.path.endsWith('.js'))
            .slice(0, 3)
            .map((f) => f.path)
        : [];
      const errorFiles = tree.tree
        ? tree.tree
            .filter((f) => /errors?\.(js|ts)$/.test(f.path) && !f.path.includes('node_modules'))
            .slice(0, 2)
            .map((f) => f.path)
        : [];
      const entryFiles = tree.tree
        ? tree.tree
            .filter((f) => /^(server\/)?index\.(js|ts)$/.test(f.path) || /^(src\/)?app\.(js|ts)$/.test(f.path))
            .slice(0, 2)
            .map((f) => f.path)
        : [];
      const utilFiles = tree.tree
        ? tree.tree
            .filter((f) => f.path.includes('/utils/') && f.path.endsWith('.js'))
            .slice(0, 3)
            .map((f) => f.path)
        : [];
      const filesToFetch = [
        ...eslintFiles,
        ...entryFiles,
        ...routeFiles,
        ...middlewareFiles,
        ...errorFiles,
        ...utilFiles,
      ].slice(0, 15);

      const fileContents = {};
      await Promise.all(
        filesToFetch.map(async (filePath) => {
          const content = await gh.getFileContent(parsed.owner, parsed.repo, filePath);
          if (content) fileContents[filePath] = content;
        })
      );

      const analyzer = new RepoAnalyzer(
        repoData,
        tree,
        languages,
        packageJson,
        branches,
        branchProtection,
        fileContents
      );
      const analysis = analyzer.analyzeAll();

      // Import assessment templates
      const assessmentRouter = require('./assessments');
      const ASSESSMENT_TEMPLATES = assessmentRouter.ASSESSMENT_TEMPLATES || {};

      // Create assessments for each requested type
      const createdAssessments = [];
      for (const type of assessTypes) {
        if (!analysis.assessments[type]) continue;

        const analysisResults = analysis.assessments[type];

        // Build criteria with auto-scores merged with template data
        const criteria = analysisResults.map((r) => ({
          name: r.name,
          score: r.score,
          weight: 0, // Will be filled from template if available
          description: '',
          notes: r.evidence.join('. '),
          auto_scored: r.auto,
          evidence: r.evidence,
        }));

        // Merge weights and descriptions from templates if available
        if (ASSESSMENT_TEMPLATES[type]) {
          for (const criterion of criteria) {
            const templateCriterion = ASSESSMENT_TEMPLATES[type].criteria.find((tc) => tc.name === criterion.name);
            if (templateCriterion) {
              criterion.weight = templateCriterion.weight;
              criterion.description = templateCriterion.description;
            }
          }
        }

        // Calculate weighted score
        const totalWeight = criteria.reduce((sum, c) => sum + (c.weight || 0), 0);
        let avgScore;
        if (totalWeight > 0) {
          const weightedScore = criteria.reduce((sum, c) => sum + ((c.score || 0) * (c.weight || 0)) / 100, 0);
          avgScore = (weightedScore / totalWeight) * 100;
        } else {
          avgScore = criteria.reduce((sum, c) => sum + c.score, 0) / criteria.length;
        }
        const passed = avgScore >= 70;

        const result = await query(
          `
        INSERT INTO assessments (project_id, type, title, description, criteria, overall_score, passed, assessed_by)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *
      `,
          [
            project_id,
            type,
            `Auto: ${type.replace(/_/g, ' ')} - ${repoData.full_name}`,
            `Automated assessment from GitHub repository analysis of ${repoData.full_name}. Auto-scored criteria are based on repository structure analysis. Criteria marked as manual require human review.`,
            JSON.stringify(criteria),
            avgScore.toFixed(2),
            passed,
            req.user.id,
          ]
        );

        createdAssessments.push(result.rows[0]);

        await query(
          'INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id, details) VALUES ($1, $2, $3, $4, $5, $6)',
          [
            project_id,
            req.user.id,
            'auto_assessment_created',
            'assessment',
            result.rows[0].id,
            JSON.stringify({ type, repo: repoData.full_name, score: avgScore.toFixed(2) }),
          ]
        );
      }

      res.status(201).json({
        assessments: createdAssessments,
        repo: analysis.repo,
        message: `Created ${createdAssessments.length} auto-assessment(s) from GitHub analysis. Review and adjust scores for manually-reviewed criteria.`,
      });
    } catch (err) {
      logger.error({ err }, 'Auto-assess error');
      res.status(500).json({ error: `Auto-assessment failed: ${err.message}` });
    }
  }
);

module.exports = router;
