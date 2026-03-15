require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const path = require('path');
const fs = require('fs');

const { pool } = require('./db');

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

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: true, credentials: true }));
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
  message: { error: 'Too many requests, please try again later' }
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { error: 'Too many authentication attempts' }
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

// Health check
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'healthy', timestamp: new Date().toISOString(), version: '1.0.0' });
  } catch (err) {
    res.status(503).json({ status: 'unhealthy', error: 'Database connection failed' });
  }
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);

  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request payload too large' });
  }

  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: 'File too large' });
  }

  if (err.message && err.message.includes('Only .md')) {
    return res.status(400).json({ error: err.message });
  }

  res.status(500).json({ error: 'Internal server error' });
});

// Initialize database and start server
const initDatabase = async () => {
  try {
    // Check if tables exist
    const tableCheck = await pool.query(
      "SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'users')"
    );

    if (!tableCheck.rows[0].exists) {
      console.log('Initializing database schema...');
      const schemaPath = path.join(__dirname, 'db', 'schema.sql');
      const schema = fs.readFileSync(schemaPath, 'utf-8');
      await pool.query(schema);
      console.log('Database schema initialized successfully');

      // Create proper admin user with bcrypt hash
      const bcrypt = require('bcryptjs');
      const adminPassword = await bcrypt.hash('CodeyBee@2024!', 12);
      await pool.query(
        "UPDATE users SET password_hash = $1 WHERE email = 'admin@aibizhive.com'",
        [adminPassword]
      );
      console.log('Admin user initialized');
    } else {
      // Ensure admin user has proper password hash
      const bcrypt = require('bcryptjs');
      const adminCheck = await pool.query("SELECT password_hash FROM users WHERE email = 'admin@aibizhive.com'");
      if (adminCheck.rows.length > 0 && adminCheck.rows[0].password_hash.includes('placeholder')) {
        const adminPassword = await bcrypt.hash('CodeyBee@2024!', 12);
        await pool.query("UPDATE users SET password_hash = $1 WHERE email = 'admin@aibizhive.com'", [adminPassword]);
        console.log('Admin password hash updated');
      }
      console.log('Database already initialized');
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
    console.log('GitHub OAuth columns migration applied');

    // Migration: add settings table for API key storage
    await pool.query(`
      CREATE TABLE IF NOT EXISTS settings (
          key TEXT PRIMARY KEY,
          value TEXT NOT NULL,
          updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);
    console.log('Settings table migration applied');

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
    console.log('Codey conversations migration applied');

    // Migration: add 'automated' to assessment_type enum
    try {
      await pool.query("ALTER TYPE assessment_type ADD VALUE IF NOT EXISTS 'automated'");
      console.log('Assessment type automated enum migration applied');
    } catch (enumErr) {
      // Value may already exist, safe to ignore
      console.log('Assessment type enum note:', enumErr.message);
    }
  } catch (err) {
    console.error('Database initialization error:', err);
    process.exit(1);
  }
};

initDatabase().then(() => {
  if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, '127.0.0.1', () => {
      console.log(`CodeyBee API server running on port ${PORT}`);
    });
  }
});

module.exports = app;
