const express = require('express');
const logger = require('../utils/logger');
const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;
const { body, param } = require('express-validator');
const { query } = require('../db');
const { authenticate, authorize, requireProjectMembership } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { NotFoundError } = require('../utils/errors');
const sanitizeHtml = require('sanitize-html');
const { marked } = require('marked');

const router = express.Router();

// Configure multer for .md file uploads
const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const dir = path.join(process.env.UPLOAD_DIR || './uploads', 'knowledge');
    await fs.mkdir(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE) || 10485760 },
  fileFilter: (req, file, cb) => {
    const allowed = ['.md', '.markdown', '.txt', '.json', '.yaml', '.yml'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Only .md, .markdown, .txt, .json, .yaml, .yml files are allowed'));
    }
  },
});

// List knowledge files for a project
router.get(
  '/project/:projectId',
  authenticate,
  [param('projectId').isUUID()],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const { category } = req.query;
      let where = 'WHERE k.project_id = $1';
      const params = [req.params.projectId];
      if (category) {
        where += ' AND k.category = $2';
        params.push(category);
      }

      const result = await query(
        `
      SELECT k.*, u.first_name || ' ' || u.last_name as uploader_name
      FROM knowledge_files k LEFT JOIN users u ON k.uploaded_by = u.id
      ${where} ORDER BY k.category, k.created_at DESC
    `,
        params
      );
      res.json({ files: result.rows });
    } catch (err) {
      logger.error({ err }, 'List knowledge error');
      res.status(500).json({ error: 'Failed to fetch knowledge files' });
    }
  }
);

// Upload knowledge file
router.post('/upload', authenticate, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    if (!req.body.project_id) return res.status(400).json({ error: 'Project ID required' });

    const content = await fs.readFile(req.file.path, 'utf-8');
    const category = req.body.category || 'reference';
    const tags = req.body.tags ? JSON.parse(req.body.tags) : [];

    const result = await query(
      `
      INSERT INTO knowledge_files (project_id, filename, original_name, content, category, tags, file_size, mime_type, uploaded_by)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
    `,
      [
        req.body.project_id,
        req.file.filename,
        req.file.originalname,
        content,
        category,
        JSON.stringify(tags),
        req.file.size,
        req.file.mimetype,
        req.user.id,
      ]
    );

    await query(
      'INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id, details) VALUES ($1, $2, $3, $4, $5, $6)',
      [
        req.body.project_id,
        req.user.id,
        'knowledge_uploaded',
        'knowledge',
        result.rows[0].id,
        JSON.stringify({ filename: req.file.originalname, category }),
      ]
    );

    res.status(201).json({ file: result.rows[0] });
  } catch (err) {
    logger.error({ err }, 'Upload knowledge error');
    res.status(500).json({ error: 'Upload failed' });
  }
});

// Create knowledge entry manually (inline editor)
router.post(
  '/',
  authenticate,
  [
    body('project_id').isUUID(),
    body('original_name').trim().notEmpty().escape(),
    body('content').trim().notEmpty(),
    body('category').isIn(['skill', 'rule', 'guideline', 'template', 'reference', 'coaching']),
    body('tags').optional().isArray(),
  ],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const { project_id, original_name, content, category, tags } = req.body;
      const filename = `${Date.now()}-${original_name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;

      // Save to filesystem as well
      const dir = path.join(process.env.UPLOAD_DIR || './uploads', 'knowledge');
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(path.join(dir, filename), content, 'utf-8');

      const result = await query(
        `
      INSERT INTO knowledge_files (project_id, filename, original_name, content, category, tags, file_size, mime_type, uploaded_by)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
    `,
        [
          project_id,
          filename,
          original_name,
          content,
          category,
          JSON.stringify(tags || []),
          Buffer.byteLength(content),
          'text/markdown',
          req.user.id,
        ]
      );

      res.status(201).json({ file: result.rows[0] });
    } catch (err) {
      logger.error({ err }, 'Create knowledge error');
      res.status(500).json({ error: 'Failed to create knowledge entry' });
    }
  }
);

// Get single knowledge file with rendered content
router.get('/:id', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const result = await query(
      `
      SELECT k.*, u.first_name || ' ' || u.last_name as uploader_name
      FROM knowledge_files k LEFT JOIN users u ON k.uploaded_by = u.id WHERE k.id = $1
    `,
      [req.params.id]
    );

    if (result.rows.length === 0) throw new NotFoundError('File');

    const file = result.rows[0];
    file.rendered_html = sanitizeHtml(marked(file.content || ''), {
      allowedTags: sanitizeHtml.defaults.allowedTags.concat(['h1', 'h2', 'h3', 'img', 'pre', 'code']),
      allowedAttributes: { ...sanitizeHtml.defaults.allowedAttributes, code: ['class'], pre: ['class'] },
    });

    res.json({ file });
  } catch (err) {
    logger.error({ err }, 'Get knowledge error');
    res.status(500).json({ error: 'Failed to fetch file' });
  }
});

// Update knowledge file
router.put(
  '/:id',
  authenticate,
  [
    param('id').isUUID(),
    body('content').optional().trim().notEmpty(),
    body('category').optional().isIn(['skill', 'rule', 'guideline', 'template', 'reference', 'coaching']),
    body('tags').optional().isArray(),
  ],
  validate,
  async (req, res) => {
    try {
      const { content, category, tags } = req.body;
      const updates = [];
      const values = [];
      let idx = 1;

      if (content !== undefined) {
        updates.push(`content = $${idx++}`);
        values.push(content);
        updates.push(`file_size = $${idx++}`);
        values.push(Buffer.byteLength(content));
      }
      if (category) {
        updates.push(`category = $${idx++}`);
        values.push(category);
      }
      if (tags) {
        updates.push(`tags = $${idx++}`);
        values.push(JSON.stringify(tags));
      }

      if (updates.length === 0) return res.status(400).json({ error: 'No fields to update' });

      values.push(req.params.id);
      const result = await query(
        `UPDATE knowledge_files SET ${updates.join(', ')} WHERE id = $${idx} RETURNING *`,
        values
      );

      if (result.rows.length === 0) throw new NotFoundError('File');

      // Update filesystem copy if content changed
      if (content !== undefined) {
        const dir = path.join(process.env.UPLOAD_DIR || './uploads', 'knowledge');
        await fs.writeFile(path.join(dir, result.rows[0].filename), content, 'utf-8').catch(() => {});
      }

      res.json({ file: result.rows[0] });
    } catch (err) {
      logger.error({ err }, 'Update knowledge error');
      res.status(500).json({ error: 'Failed to update file' });
    }
  }
);

// Delete knowledge file — admin/lead only
router.delete('/:id', authenticate, authorize('admin', 'lead'), [param('id').isUUID()], validate, async (req, res) => {
  try {
    const result = await query('DELETE FROM knowledge_files WHERE id = $1 RETURNING filename', [req.params.id]);
    if (result.rows.length === 0) throw new NotFoundError('File');

    // Remove from filesystem
    const filepath = path.join(process.env.UPLOAD_DIR || './uploads', 'knowledge', result.rows[0].filename);
    await fs.unlink(filepath).catch(() => {});

    res.json({ message: 'File deleted' });
  } catch (err) {
    logger.error({ err }, 'Delete knowledge error');
    res.status(500).json({ error: 'Failed to delete file' });
  }
});

module.exports = router;
