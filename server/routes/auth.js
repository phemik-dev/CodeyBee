const express = require('express');
const logger = require('../utils/logger');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body } = require('express-validator');
const { query } = require('../db');
const { validate } = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const { buildUpdateQuery } = require('../utils');

const router = express.Router();

// Helper: fetch GitHub user profile using a personal access token
async function fetchGitHubUser(token) {
  const res = await fetch('https://api.github.com/user', {
    headers: {
      Authorization: `token ${token}`,
      Accept: 'application/vnd.github.v3+json',
      'User-Agent': 'CodeyBee-App',
    },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error('Invalid GitHub token: ' + res.status);
  }
  return res.json();
}

// Helper: fetch primary email from GitHub (in case profile email is private)
async function fetchGitHubEmail(token) {
  const res = await fetch('https://api.github.com/user/emails', {
    headers: {
      Authorization: `token ${token}`,
      Accept: 'application/vnd.github.v3+json',
      'User-Agent': 'CodeyBee-App',
    },
  });
  if (!res.ok) return null;
  const emails = await res.json();
  const primary = emails.find((e) => e.primary && e.verified);
  return primary ? primary.email : emails[0] ? emails[0].email : null;
}

// POST /api/auth/github/connect - Connect or create account via GitHub token
router.post(
  '/github/connect',
  [body('github_token').trim().notEmpty().withMessage('GitHub token is required')],
  validate,
  async (req, res) => {
    try {
      const { github_token } = req.body;

      // Verify token with GitHub API
      const ghUser = await fetchGitHubUser(github_token);
      const githubId = String(ghUser.id);
      const githubLogin = ghUser.login;
      const githubAvatar = ghUser.avatar_url;
      const ghEmail = ghUser.email || (await fetchGitHubEmail(github_token));
      const ghName = ghUser.name || ghUser.login;

      // Split name into first/last
      const nameParts = ghName.split(' ');
      const firstName = nameParts[0] || githubLogin;
      const lastName = nameParts.slice(1).join(' ') || '';

      // 1. Check if user with this github_id already exists
      let result = await query('SELECT * FROM users WHERE github_id = $1 AND is_active = true', [githubId]);

      if (result.rows.length > 0) {
        // User exists with this GitHub ID - log them in
        const user = result.rows[0];
        // Update token and avatar
        await query(
          'UPDATE users SET github_token = $1, github_avatar = $2, github_login = $3, last_login = NOW() WHERE id = $4',
          [github_token, githubAvatar, githubLogin, user.id]
        );
        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
        return res.json({
          user: {
            id: user.id,
            email: user.email,
            first_name: user.first_name,
            last_name: user.last_name,
            role: user.role,
            division: user.division,
            onboarding_completed: user.onboarding_completed,
          },
          token,
        });
      }

      // 2. Check if user with matching email exists - link GitHub
      if (ghEmail) {
        result = await query('SELECT * FROM users WHERE email = $1 AND is_active = true', [ghEmail.toLowerCase()]);
        if (result.rows.length > 0) {
          const user = result.rows[0];
          await query(
            'UPDATE users SET github_id = $1, github_login = $2, github_avatar = $3, github_token = $4, last_login = NOW() WHERE id = $5',
            [githubId, githubLogin, githubAvatar, github_token, user.id]
          );
          const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN,
          });
          return res.json({
            user: {
              id: user.id,
              email: user.email,
              first_name: user.first_name,
              last_name: user.last_name,
              role: user.role,
              division: user.division,
              onboarding_completed: user.onboarding_completed,
            },
            token,
          });
        }
      }

      // 3. Create a new user from GitHub profile (no password)
      const email = ghEmail || `${githubLogin}@github.users.noreply.com`;
      result = await query(
        `INSERT INTO users (email, first_name, last_name, division, github_id, github_login, github_avatar, github_token)
       VALUES ($1, $2, $3, 'fullstack', $4, $5, $6, $7)
       RETURNING id, email, first_name, last_name, role, division, onboarding_completed`,
        [email, firstName, lastName || 'User', githubId, githubLogin, githubAvatar, github_token]
      );

      const newUser = result.rows[0];
      const token = jwt.sign({ userId: newUser.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

      res.status(201).json({ user: newUser, token });
    } catch (err) {
      logger.error({ err }, 'GitHub connect error');
      if (err.message.includes('Invalid GitHub token')) {
        return res
          .status(401)
          .json({ error: 'Invalid GitHub Personal Access Token. Please check your token and try again.' });
      }
      if (err.code === '23505') {
        return res.status(409).json({ error: 'This GitHub account is already linked to another user.' });
      }
      res.status(500).json({ error: 'GitHub authentication failed' });
    }
  }
);

// POST /api/auth/github/login - Login with existing GitHub-linked account
router.post(
  '/github/login',
  [body('github_token').trim().notEmpty().withMessage('GitHub token is required')],
  validate,
  async (req, res) => {
    try {
      const { github_token } = req.body;

      const ghUser = await fetchGitHubUser(github_token);
      const githubId = String(ghUser.id);

      const result = await query('SELECT * FROM users WHERE github_id = $1 AND is_active = true', [githubId]);

      if (result.rows.length === 0) {
        return res
          .status(404)
          .json({ error: 'No account linked to this GitHub account. Please use "Connect with GitHub" first.' });
      }

      const user = result.rows[0];
      await query(
        'UPDATE users SET github_token = $1, github_avatar = $2, github_login = $3, last_login = NOW() WHERE id = $4',
        [github_token, ghUser.avatar_url, ghUser.login, user.id]
      );

      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

      res.json({
        user: {
          id: user.id,
          email: user.email,
          first_name: user.first_name,
          last_name: user.last_name,
          role: user.role,
          division: user.division,
          onboarding_completed: user.onboarding_completed,
        },
        token,
      });
    } catch (err) {
      logger.error({ err }, 'GitHub login error');
      if (err.message.includes('Invalid GitHub token')) {
        return res.status(401).json({ error: 'Invalid GitHub Personal Access Token.' });
      }
      res.status(500).json({ error: 'GitHub login failed' });
    }
  }
);

router.post(
  '/register',
  [
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters')
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)
      .withMessage('Password must include uppercase, lowercase, number, and special character'),
    body('first_name').trim().notEmpty().escape().withMessage('First name required'),
    body('last_name').trim().notEmpty().escape().withMessage('Last name required'),
    body('division')
      .isIn(['frontend', 'backend', 'deployment', 'fullstack', 'qa'])
      .withMessage('Valid division required'),
  ],
  validate,
  async (req, res) => {
    try {
      const { email, password, first_name, last_name, division } = req.body;
      const existing = await query('SELECT id FROM users WHERE email = $1', [email]);
      if (existing.rows.length > 0) {
        return res.status(409).json({ error: 'Email already registered' });
      }

      const password_hash = await bcrypt.hash(password, 12);
      const result = await query(
        'INSERT INTO users (email, password_hash, first_name, last_name, division) VALUES ($1, $2, $3, $4, $5) RETURNING id, email, first_name, last_name, role, division, onboarding_completed',
        [email, password_hash, first_name, last_name, division]
      );

      const user = result.rows[0];
      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

      res.status(201).json({ user, token });
    } catch (err) {
      logger.error({ err }, 'Registration error');
      res.status(500).json({ error: 'Registration failed' });
    }
  }
);

router.post(
  '/login',
  [body('email').isEmail().normalizeEmail(), body('password').notEmpty()],
  validate,
  async (req, res) => {
    try {
      const { email, password } = req.body;
      const result = await query('SELECT * FROM users WHERE email = $1 AND is_active = true', [email]);

      if (result.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const user = result.rows[0];
      const valid = await bcrypt.compare(password, user.password_hash);

      if (!valid) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      await query('UPDATE users SET last_login = NOW() WHERE id = $1', [user.id]);

      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

      res.json({
        user: {
          id: user.id,
          email: user.email,
          first_name: user.first_name,
          last_name: user.last_name,
          role: user.role,
          division: user.division,
          onboarding_completed: user.onboarding_completed,
        },
        token,
      });
    } catch (err) {
      logger.error({ err }, 'Login error');
      res.status(500).json({ error: 'Login failed' });
    }
  }
);

router.get('/me', authenticate, (req, res) => {
  res.json({ user: req.user });
});

router.put(
  '/profile',
  authenticate,
  [
    body('first_name').optional().trim().notEmpty().escape(),
    body('last_name').optional().trim().notEmpty().escape(),
    body('division').optional().isIn(['frontend', 'backend', 'deployment', 'fullstack', 'qa']),
  ],
  validate,
  async (req, res) => {
    try {
      const { first_name, last_name, division } = req.body;
      const fields = {};
      if (first_name) fields.first_name = first_name;
      if (last_name) fields.last_name = last_name;
      if (division) fields.division = division;

      const updateQuery = buildUpdateQuery('users', fields, 'id', req.user.id);
      if (!updateQuery) return res.status(400).json({ error: 'No fields to update' });

      const result = await query(updateQuery.text, updateQuery.values);
      const { id, email, first_name: fn, last_name: ln, role, division: div } = result.rows[0];

      res.json({ user: { id, email, first_name: fn, last_name: ln, role, division: div } });
    } catch (err) {
      logger.error({ err }, 'Profile update error');
      res.status(500).json({ error: 'Update failed' });
    }
  }
);

// Complete onboarding
router.post('/onboarding/complete', authenticate, async (req, res) => {
  try {
    await query('UPDATE users SET onboarding_completed = true WHERE id = $1', [req.user.id]);
    res.json({ success: true });
  } catch (err) {
    logger.error({ err }, 'Onboarding complete error');
    res.status(500).json({ error: 'Failed to update onboarding status' });
  }
});

module.exports = router;
