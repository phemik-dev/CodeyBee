const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body } = require('express-validator');
const { query } = require('../db');
const { validate } = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.post('/register', [
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/).withMessage('Password must include uppercase, lowercase, number, and special character'),
  body('first_name').trim().notEmpty().escape().withMessage('First name required'),
  body('last_name').trim().notEmpty().escape().withMessage('Last name required'),
  body('division').isIn(['frontend', 'backend', 'deployment', 'fullstack', 'qa']).withMessage('Valid division required'),
], validate, async (req, res) => {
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
    console.error('Registration error:', err);
    res.status(500).json({ error: 'Registration failed' });
  }
});

router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
], validate, async (req, res) => {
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
      user: { id: user.id, email: user.email, first_name: user.first_name, last_name: user.last_name, role: user.role, division: user.division, onboarding_completed: user.onboarding_completed },
      token
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed' });
  }
});

router.get('/me', authenticate, (req, res) => {
  res.json({ user: req.user });
});

router.put('/profile', authenticate, [
  body('first_name').optional().trim().notEmpty().escape(),
  body('last_name').optional().trim().notEmpty().escape(),
  body('division').optional().isIn(['frontend', 'backend', 'deployment', 'fullstack', 'qa']),
], validate, async (req, res) => {
  try {
    const { first_name, last_name, division } = req.body;
    const updates = [];
    const values = [];
    let idx = 1;

    if (first_name) { updates.push(`first_name = $${idx++}`); values.push(first_name); }
    if (last_name) { updates.push(`last_name = $${idx++}`); values.push(last_name); }
    if (division) { updates.push(`division = $${idx++}`); values.push(division); }

    if (updates.length === 0) return res.status(400).json({ error: 'No fields to update' });

    values.push(req.user.id);
    const result = await query(
      `UPDATE users SET ${updates.join(', ')} WHERE id = $${idx} RETURNING id, email, first_name, last_name, role, division`,
      values
    );

    res.json({ user: result.rows[0] });
  } catch (err) {
    console.error('Profile update error:', err);
    res.status(500).json({ error: 'Update failed' });
  }
});

// Complete onboarding
router.post('/onboarding/complete', authenticate, async (req, res) => {
  try {
    await query('UPDATE users SET onboarding_completed = true WHERE id = $1', [req.user.id]);
    res.json({ success: true });
  } catch (err) {
    console.error('Onboarding complete error:', err);
    res.status(500).json({ error: 'Failed to update onboarding status' });
  }
});

module.exports = router;
