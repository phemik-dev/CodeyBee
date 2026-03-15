const express = require('express');
const logger = require('../utils/logger');
const { body, param } = require('express-validator');
const { query, getClient } = require('../db');
const { authenticate, requireProjectMembership } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { buildUpdateQuery } = require('../utils');

const router = express.Router();

// List SRS documents for a project
router.get(
  '/project/:projectId',
  authenticate,
  [param('projectId').isUUID()],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const result = await query(
        `
      SELECT s.*, u.first_name || ' ' || u.last_name as author_name,
        a.first_name || ' ' || a.last_name as approver_name
      FROM srs_documents s
      LEFT JOIN users u ON s.created_by = u.id
      LEFT JOIN users a ON s.approved_by = a.id
      WHERE s.project_id = $1
      ORDER BY s.updated_at DESC
    `,
        [req.params.projectId]
      );
      res.json({ documents: result.rows });
    } catch (err) {
      logger.error({ err }, 'List SRS error');
      res.status(500).json({ error: 'Failed to fetch SRS documents' });
    }
  }
);

// Create SRS document
router.post(
  '/',
  authenticate,
  [
    body('project_id').isUUID(),
    body('title').trim().notEmpty().escape(),
    body('introduction').optional().trim(),
    body('purpose').optional().trim(),
    body('scope').optional().trim(),
    body('definitions').optional().trim(),
    body('overall_description').optional().trim(),
    body('product_perspective').optional().trim(),
    body('product_features').optional().trim(),
    body('user_characteristics').optional().trim(),
    body('constraints').optional().trim(),
    body('assumptions_dependencies').optional().trim(),
    body('functional_requirements').optional().isArray(),
    body('non_functional_requirements').optional().isArray(),
    body('external_interfaces').optional().trim(),
    body('system_requirements').optional().trim(),
    body('acceptance_criteria').optional().isArray(),
  ],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const {
        project_id,
        title,
        introduction,
        purpose,
        scope,
        definitions,
        overall_description,
        product_perspective,
        product_features,
        user_characteristics,
        constraints,
        assumptions_dependencies,
        functional_requirements,
        non_functional_requirements,
        external_interfaces,
        system_requirements,
        acceptance_criteria,
      } = req.body;

      const result = await query(
        `
      INSERT INTO srs_documents (
        project_id, title, introduction, purpose, scope, definitions,
        overall_description, product_perspective, product_features,
        user_characteristics, constraints, assumptions_dependencies,
        functional_requirements, non_functional_requirements,
        external_interfaces, system_requirements, acceptance_criteria, created_by
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18) RETURNING *
    `,
        [
          project_id,
          title,
          introduction || '',
          purpose || '',
          scope || '',
          definitions || '',
          overall_description || '',
          product_perspective || '',
          product_features || '',
          user_characteristics || '',
          constraints || '',
          assumptions_dependencies || '',
          JSON.stringify(functional_requirements || []),
          JSON.stringify(non_functional_requirements || []),
          external_interfaces || '',
          system_requirements || '',
          JSON.stringify(acceptance_criteria || []),
          req.user.id,
        ]
      );

      await query(
        'INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id) VALUES ($1, $2, $3, $4, $5)',
        [project_id, req.user.id, 'srs_created', 'srs', result.rows[0].id]
      );

      res.status(201).json({ document: result.rows[0] });
    } catch (err) {
      logger.error({ err }, 'Create SRS error');
      res.status(500).json({ error: 'Failed to create SRS document' });
    }
  }
);

// Get single SRS document
router.get('/:id', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const result = await query(
      `
      SELECT s.*, u.first_name || ' ' || u.last_name as author_name
      FROM srs_documents s LEFT JOIN users u ON s.created_by = u.id
      WHERE s.id = $1
    `,
      [req.params.id]
    );

    if (result.rows.length === 0) return res.status(404).json({ error: 'SRS document not found' });

    const revisions = await query(
      "SELECT r.*, u.first_name || ' ' || u.last_name as changed_by_name FROM srs_revisions r LEFT JOIN users u ON r.changed_by = u.id WHERE r.srs_id = $1 ORDER BY r.created_at DESC",
      [req.params.id]
    );

    res.json({ document: result.rows[0], revisions: revisions.rows });
  } catch (err) {
    logger.error({ err }, 'Get SRS error');
    res.status(500).json({ error: 'Failed to fetch SRS document' });
  }
});

// Update SRS document with revision tracking
router.put(
  '/:id',
  authenticate,
  [
    param('id').isUUID(),
    body('title').optional().trim().notEmpty().escape(),
    body('status').optional().isIn(['draft', 'in_review', 'approved', 'revision_needed', 'final']),
    body('changes_summary').optional().trim(),
  ],
  validate,
  async (req, res) => {
    const client = await getClient();
    try {
      await client.query('BEGIN');

      const current = await client.query('SELECT * FROM srs_documents WHERE id = $1', [req.params.id]);
      if (current.rows.length === 0) {
        await client.query('ROLLBACK');
        return res.status(404).json({ error: 'SRS document not found' });
      }

      const doc = current.rows[0];
      const fieldNames = [
        'title',
        'introduction',
        'purpose',
        'scope',
        'definitions',
        'overall_description',
        'product_perspective',
        'product_features',
        'user_characteristics',
        'constraints',
        'assumptions_dependencies',
        'external_interfaces',
        'system_requirements',
        'status',
      ];
      const jsonFieldNames = ['functional_requirements', 'non_functional_requirements', 'acceptance_criteria'];

      const fields = {};
      for (const field of fieldNames) {
        if (req.body[field] !== undefined) {
          fields[field] = req.body[field];
        }
      }
      for (const field of jsonFieldNames) {
        if (req.body[field] !== undefined) {
          fields[field] = JSON.stringify(req.body[field]);
        }
      }

      if (req.body.status === 'approved') {
        fields.approved_by = req.user.id;
      }

      // Bump version
      const versionParts = (doc.version || '1.0.0').split('.').map(Number);
      if (req.body.status === 'approved') {
        versionParts[0]++;
        versionParts[1] = 0;
        versionParts[2] = 0;
      } else {
        versionParts[2]++;
      }
      const newVersion = versionParts.join('.');
      fields.version = newVersion;

      const updateQuery = buildUpdateQuery('srs_documents', fields, 'id', req.params.id);
      if (updateQuery) {
        // Append approved_at timestamp for approved status (non-parameterized, safe literal)
        if (req.body.status === 'approved') {
          const whereClause = updateQuery.text.lastIndexOf(' WHERE ');
          updateQuery.text =
            updateQuery.text.slice(0, whereClause) + ', approved_at = NOW()' + updateQuery.text.slice(whereClause);
        }
        await client.query(updateQuery.text, updateQuery.values);
      }

      // Save revision
      await client.query(
        'INSERT INTO srs_revisions (srs_id, version, changes, changed_by, snapshot) VALUES ($1, $2, $3, $4, $5)',
        [req.params.id, newVersion, req.body.changes_summary || 'Document updated', req.user.id, JSON.stringify(doc)]
      );

      await client.query('COMMIT');

      const updated = await query('SELECT * FROM srs_documents WHERE id = $1', [req.params.id]);

      await query(
        'INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id, details) VALUES ($1, $2, $3, $4, $5, $6)',
        [doc.project_id, req.user.id, 'srs_updated', 'srs', req.params.id, JSON.stringify({ version: newVersion })]
      );

      res.json({ document: updated.rows[0] });
    } catch (err) {
      await client.query('ROLLBACK');
      logger.error({ err }, 'Update SRS error');
      res.status(500).json({ error: 'Failed to update SRS document' });
    } finally {
      client.release();
    }
  }
);

// Export SRS as structured JSON (for external consumption)
router.get('/:id/export', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const result = await query('SELECT * FROM srs_documents WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Not found' });

    const doc = result.rows[0];
    const exportDoc = {
      metadata: {
        title: doc.title,
        version: doc.version,
        status: doc.status,
        created: doc.created_at,
        updated: doc.updated_at,
      },
      sections: {
        introduction: doc.introduction,
        purpose: doc.purpose,
        scope: doc.scope,
        definitions: doc.definitions,
        overall_description: doc.overall_description,
        product_perspective: doc.product_perspective,
        product_features: doc.product_features,
        user_characteristics: doc.user_characteristics,
        constraints: doc.constraints,
        assumptions_and_dependencies: doc.assumptions_dependencies,
        functional_requirements: doc.functional_requirements,
        non_functional_requirements: doc.non_functional_requirements,
        external_interfaces: doc.external_interfaces,
        system_requirements: doc.system_requirements,
        acceptance_criteria: doc.acceptance_criteria,
      },
    };

    res.setHeader(
      'Content-Disposition',
      `attachment; filename="SRS-${doc.title.replace(/[^a-zA-Z0-9]/g, '_')}-v${doc.version}.json"`
    );
    res.json(exportDoc);
  } catch (err) {
    logger.error({ err }, 'Export SRS error');
    res.status(500).json({ error: 'Export failed' });
  }
});

module.exports = router;
