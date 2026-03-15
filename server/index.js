require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const path = require('path');
const fs = require('fs');

const logger = require('./utils/logger');
const { initMonitoring } = require('./utils/monitoring');
const { pool } = require('./db');

initMonitoring();

// Route imports
const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/projects');
const srsRoutes = require('./routes/srs');
const assessmentRoutes = require('./routes/assessments');
const taskRoutes = require('./routes/tasks');
const knowledgeRoutes = require('./routes/knowledge');
const coachingRoutes = require('./routes/coaching');
const gitRoutes = require('./routes/git');
const userRoutes = require('./routes/users');
const codeyRoutes = require('./routes/codey');
const githubRoutes = require('./routes/github');
const qualityRoutes = require('./routes/quality');
const deployRoutes = require('./routes/deploy');

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CORS_ORIGIN || 'https://codeybee.clodhost.com', credentials: true }));
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later' },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { error: 'Too many authentication attempts' },
});

app.use('/api/', apiLimiter);
app.use('/api/auth/login', authLimiter);
app.use('/api/auth/register', authLimiter);

// Ensure upload directories exist
const uploadDir = process.env.UPLOAD_DIR || './uploads';
const reposDir = process.env.GIT_REPOS_DIR || './repos';
fs.mkdirSync(path.join(uploadDir, 'knowledge'), { recursive: true });
fs.mkdirSync(reposDir, { recursive: true });

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/srs', srsRoutes);
app.use('/api/assessments', assessmentRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/knowledge', knowledgeRoutes);
app.use('/api/coaching', coachingRoutes);
app.use('/api/git', gitRoutes);
app.use('/api/users', userRoutes);
app.use('/api/codey', codeyRoutes);
app.use('/api/github', githubRoutes);
app.use('/api/quality', qualityRoutes);
app.use('/api/deploy', deployRoutes);

// Health check
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'healthy', timestamp: new Date().toISOString(), version: '1.0.0' });
  } catch (err) {
    res.status(503).json({ status: 'unhealthy', error: 'Database connection failed' });
  }
});

// Webhook endpoint — no auth, uses HMAC signature
app.post('/webhook/github', express.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}), async (req, res) => {
  const signature = req.headers['x-hub-signature-256'] || '';
  const event = req.headers['x-github-event'] || '';

  // Get webhook secret from settings
  const secretResult = await pool.query("SELECT value FROM settings WHERE key = 'webhook_secret'");
  const webhookSecret = secretResult.rows[0]?.value;
  if (!webhookSecret) return res.status(500).json({ error: 'Webhook secret not configured' });

  // Verify HMAC using raw body to avoid re-serialization mismatches
  const crypto = require('crypto');
  const expected =
    'sha256=' + crypto.createHmac('sha256', webhookSecret).update(req.rawBody).digest('hex');
  if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))) {
    return res.status(403).json({ error: 'Invalid signature' });
  }

  if (event === 'push') {
    const repoFullName = req.body.repository?.full_name;
    // Find project by repo URL
    const projectResult = await pool.query('SELECT * FROM projects WHERE repository_url LIKE $1', [
      `%${repoFullName}%`,
    ]);
    if (projectResult.rows.length) {
      const project = projectResult.rows[0];
      const Deployer = require('./services/deployer');
      const deployer = new Deployer(pool);
      try {
        const result = await deployer.pullLatest(project.id);
        // Log it
        await pool.query(
          "INSERT INTO activity_log (project_id, action, entity_type, entity_id, details) VALUES ($1, 'webhook_deploy', 'project', $1, $2)",
          [project.id, JSON.stringify({ commits: req.body.commits?.length || 0, pusher: req.body.pusher?.name })]
        );
        res.json({ status: 'deployed', repo: repoFullName });
      } catch (e) {
        res.status(500).json({ status: 'failed', error: e.message });
      }
    } else {
      res.json({ status: 'skipped', reason: 'Repo not connected to any project' });
    }
  } else if (event === 'ping') {
    res.json({ status: 'pong' });
  } else {
    res.json({ status: 'ignored', event });
  }
});

// Global error handler
app.use((err, req, res, next) => {
  // Handle operational errors (AppError instances)
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      error: err.message,
      code: err.code,
      ...(err.details ? { details: err.details } : {}),
    });
  }

  // Handle known Express/middleware errors
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request payload too large', code: 'PAYLOAD_TOO_LARGE' });
  }
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: 'File too large', code: 'FILE_TOO_LARGE' });
  }
  if (err.message && err.message.includes('Only .md')) {
    return res.status(400).json({ error: err.message, code: 'INVALID_FILE_TYPE' });
  }

  // Unexpected errors - log full details, return generic message
  logger.error({ err }, 'Unhandled error');
  res.status(500).json({ error: 'Internal server error', code: 'INTERNAL_ERROR' });
});

// Initialize database and start server
const initDatabase = async () => {
  try {
    // Check if tables exist
    const tableCheck = await pool.query(
      "SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'users')"
    );

    if (!tableCheck.rows[0].exists) {
      logger.info('Initializing database schema...');
      const schemaPath = path.join(__dirname, 'db', 'schema.sql');
      const schema = fs.readFileSync(schemaPath, 'utf-8');
      await pool.query(schema);
      logger.info('Database schema initialized successfully');

      // Create proper admin user with bcrypt hash
      const bcrypt = require('bcryptjs');
      const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'ChangeMe!2024', 12);
      await pool.query("UPDATE users SET password_hash = $1 WHERE email = 'admin@aibizhive.com'", [adminPassword]);
      logger.info('Admin user initialized');
    } else {
      // Ensure admin user has proper password hash
      const bcrypt = require('bcryptjs');
      const adminCheck = await pool.query("SELECT password_hash FROM users WHERE email = 'admin@aibizhive.com'");
      if (adminCheck.rows.length > 0 && adminCheck.rows[0].password_hash.includes('placeholder')) {
        const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'ChangeMe!2024', 12);
        await pool.query("UPDATE users SET password_hash = $1 WHERE email = 'admin@aibizhive.com'", [adminPassword]);
        logger.info('Admin password hash updated');
      }
      logger.info('Database already initialized');
    }

    // Migration: add GitHub OAuth columns (safe to re-run)
    await pool.query(`
      DO $$ BEGIN
        ALTER TABLE users ADD COLUMN IF NOT EXISTS github_id TEXT UNIQUE;
        ALTER TABLE users ADD COLUMN IF NOT EXISTS github_login TEXT;
        ALTER TABLE users ADD COLUMN IF NOT EXISTS github_avatar TEXT;
        ALTER TABLE users ADD COLUMN IF NOT EXISTS github_token TEXT;
        ALTER TABLE users ALTER COLUMN password_hash DROP NOT NULL;
      EXCEPTION WHEN others THEN
        RAISE NOTICE 'GitHub columns migration note: %', SQLERRM;
      END $$;
    `);
    logger.info('GitHub OAuth columns migration applied');

    // Migration: add settings table for API key storage
    await pool.query(`
      CREATE TABLE IF NOT EXISTS settings (
          key TEXT PRIMARY KEY,
          value TEXT NOT NULL,
          updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);
    logger.info('Settings table migration applied');

    // Migration: add codey_conversations and codey_messages tables
    await pool.query(`
      CREATE TABLE IF NOT EXISTS codey_conversations (
          id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
          user_id UUID REFERENCES users(id) ON DELETE CASCADE,
          project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
          title TEXT DEFAULT 'New conversation',
          created_at TIMESTAMPTZ DEFAULT NOW(),
          updated_at TIMESTAMPTZ DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS codey_messages (
          id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
          conversation_id UUID REFERENCES codey_conversations(id) ON DELETE CASCADE,
          role TEXT NOT NULL,
          content TEXT NOT NULL,
          created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);
    logger.info('Codey conversations migration applied');

    // Migration: add deployments table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS deployments (
          id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
          project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
          status TEXT DEFAULT 'pending',
          deploy_path TEXT,
          deploy_url TEXT,
          log TEXT,
          created_at TIMESTAMP DEFAULT NOW(),
          completed_at TIMESTAMP
      );
      CREATE INDEX IF NOT EXISTS idx_deployments_project ON deployments(project_id);
    `);
    logger.info('Deployments table migration applied');

    // Migration: add missing values to assessment_type enum
    try {
      await pool.query("ALTER TYPE assessment_type ADD VALUE IF NOT EXISTS 'automated'");
      await pool.query("ALTER TYPE assessment_type ADD VALUE IF NOT EXISTS 'ai_readiness'");
      await pool.query("ALTER TYPE assessment_type ADD VALUE IF NOT EXISTS 'ai_evaluation'");
      logger.info('Assessment type enum migration applied');
    } catch (enumErr) {
      // Values may already exist, safe to ignore
      logger.debug({ msg: enumErr.message }, 'Assessment type enum note');
    }
  } catch (err) {
    logger.fatal({ err }, 'Database initialization failed');
    if (process.env.NODE_ENV !== 'test') {
      process.exit(1);
    }
  }
};

initDatabase().then(() => {
  if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, '127.0.0.1', () => {
      logger.info({ port: PORT }, 'CodeyBee API server started');
    });
  }
});

module.exports = app;
