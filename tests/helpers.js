const request = require('supertest');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { pool, query } = require('../server/db');

// We need the app but without starting the server
// server/index.js exports app and skips listen() when NODE_ENV=test
let app;
const getApp = () => {
  if (!app) {
    process.env.NODE_ENV = 'test';
    app = require('../server/index');
  }
  return app;
};

const testUserIds = [];
const testProjectIds = [];

async function createTestUser(overrides = {}) {
  const password = overrides.password || 'TestPass@123';
  const hash = await bcrypt.hash(password, 4); // lower rounds for speed in tests
  const result = await query(
    `INSERT INTO users (email, password_hash, first_name, last_name, role, division, onboarding_completed)
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
    [
      overrides.email || `test-${Date.now()}-${Math.random().toString(36).slice(2)}@test.com`,
      hash,
      overrides.first_name || 'Test',
      overrides.last_name || 'User',
      overrides.role || 'developer',
      overrides.division || 'fullstack',
      overrides.onboarding_completed !== undefined ? overrides.onboarding_completed : true,
    ]
  );
  const user = result.rows[0];
  user._plainPassword = password;
  testUserIds.push(user.id);
  return user;
}

function getAuthToken(user) {
  return jwt.sign({ userId: user.id }, process.env.JWT_SECRET || 'test_jwt_secret_for_testing_only', {
    expiresIn: '1h',
  });
}

async function createTestProject(userId) {
  const slug = `test-project-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const result = await query(
    `INSERT INTO projects (name, slug, description, created_by) VALUES ($1, $2, $3, $4) RETURNING *`,
    [`Test Project ${Date.now()}`, slug, 'Test project for automated tests', userId]
  );
  const project = result.rows[0];
  testProjectIds.push(project.id);
  // Add creator as member
  await query('INSERT INTO project_members (project_id, user_id, role) VALUES ($1, $2, $3)', [
    project.id,
    userId,
    'owner',
  ]);
  return project;
}

async function cleanup() {
  // Clean up in reverse dependency order
  for (const pid of testProjectIds) {
    await query('DELETE FROM activity_log WHERE project_id = $1', [pid]).catch(() => {});
    await query('DELETE FROM task_comments WHERE task_id IN (SELECT id FROM tasks WHERE project_id = $1)', [pid]).catch(
      () => {}
    );
    await query('DELETE FROM tasks WHERE project_id = $1', [pid]).catch(() => {});
    await query('DELETE FROM assessments WHERE project_id = $1', [pid]).catch(() => {});
    await query('DELETE FROM srs_documents WHERE project_id = $1', [pid]).catch(() => {});
    await query('DELETE FROM knowledge_files WHERE project_id = $1', [pid]).catch(() => {});
    await query('DELETE FROM coaching_sessions WHERE project_id = $1', [pid]).catch(() => {});
    await query('DELETE FROM git_repositories WHERE project_id = $1', [pid]).catch(() => {});
    await query('DELETE FROM project_members WHERE project_id = $1', [pid]).catch(() => {});
    await query('DELETE FROM projects WHERE id = $1', [pid]).catch(() => {});
  }
  for (const uid of testUserIds) {
    await query(
      'DELETE FROM chat_messages WHERE conversation_id IN (SELECT id FROM chat_conversations WHERE user_id = $1)',
      [uid]
    ).catch(() => {});
    await query('DELETE FROM chat_conversations WHERE user_id = $1', [uid]).catch(() => {});
    await query('DELETE FROM activity_log WHERE user_id = $1', [uid]).catch(() => {});
    await query('DELETE FROM users WHERE id = $1', [uid]).catch(() => {});
  }
  testUserIds.length = 0;
  testProjectIds.length = 0;
}

async function closePool() {
  await pool.end();
}

module.exports = { getApp, createTestUser, getAuthToken, createTestProject, cleanup, closePool, query };
