const request = require('supertest');
const { getApp, createTestUser, getAuthToken, cleanup, closePool } = require('./helpers');

// Load test env before app
require('./setup');

const app = getApp();

afterAll(async () => {
  await cleanup();
  await closePool();
});

afterEach(async () => {
  await cleanup();
});

describe('Authentication API', () => {
  describe('POST /api/auth/register', () => {
    test('succeeds with valid data', async () => {
      const email = `register-test-${Date.now()}@test.com`;
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          email,
          password: 'ValidPass@123',
          first_name: 'Register',
          last_name: 'Test',
          division: 'fullstack',
        });

      expect(res.status).toBe(201);
      expect(res.body.user).toBeDefined();
      expect(res.body.user.email).toBe(email);
      expect(res.body.token).toBeDefined();
      expect(res.body.user.password_hash).toBeUndefined();

      // Track for cleanup
      const { query } = require('./helpers');
      const dbUser = await query('SELECT id FROM users WHERE email = $1', [email]);
      if (dbUser.rows.length > 0) {
        // Manual cleanup since we didn't use createTestUser
        await query('DELETE FROM users WHERE email = $1', [email]);
      }
    });

    test('fails with duplicate email (409)', async () => {
      const user = await createTestUser();
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          email: user.email,
          password: 'ValidPass@123',
          first_name: 'Dup',
          last_name: 'Test',
          division: 'fullstack',
        });

      expect(res.status).toBe(409);
      expect(res.body.error).toBeDefined();
    });

    test('fails with weak password (400)', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          email: `weak-pass-${Date.now()}@test.com`,
          password: 'weak',
          first_name: 'Weak',
          last_name: 'Pass',
          division: 'fullstack',
        });

      expect(res.status).toBe(400);
      expect(res.body.error).toBeDefined();
    });

    test('fails with missing fields (400)', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          email: `missing-${Date.now()}@test.com`,
        });

      expect(res.status).toBe(400);
      expect(res.body.error).toBeDefined();
    });
  });

  describe('POST /api/auth/login', () => {
    test('succeeds with valid credentials', async () => {
      const user = await createTestUser({ password: 'LoginTest@123' });
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: user.email,
          password: 'LoginTest@123',
        });

      expect(res.status).toBe(200);
      expect(res.body.user).toBeDefined();
      expect(res.body.user.email).toBe(user.email);
      expect(res.body.token).toBeDefined();
    });

    test('fails with wrong password (401)', async () => {
      const user = await createTestUser();
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: user.email,
          password: 'WrongPass@999',
        });

      expect(res.status).toBe(401);
      expect(res.body.error).toBeDefined();
    });

    test('fails with nonexistent email (401)', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: `nonexistent-${Date.now()}@test.com`,
          password: 'SomePass@123',
        });

      expect(res.status).toBe(401);
      expect(res.body.error).toBeDefined();
    });
  });

  describe('GET /api/auth/me', () => {
    test('succeeds with valid token', async () => {
      const user = await createTestUser();
      const token = getAuthToken(user);
      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.user).toBeDefined();
      expect(res.body.user.id).toBe(user.id);
    });

    test('fails without token (401)', async () => {
      const res = await request(app).get('/api/auth/me');
      expect(res.status).toBe(401);
      expect(res.body.error).toBeDefined();
    });

    test('fails with invalid token (401)', async () => {
      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', 'Bearer invalid.token.here');

      expect(res.status).toBe(401);
      expect(res.body.error).toBeDefined();
    });
  });

  describe('PUT /api/auth/profile', () => {
    test('succeeds updating name', async () => {
      const user = await createTestUser();
      const token = getAuthToken(user);
      const res = await request(app)
        .put('/api/auth/profile')
        .set('Authorization', `Bearer ${token}`)
        .send({ first_name: 'Updated', last_name: 'Name' });

      expect(res.status).toBe(200);
      expect(res.body.user).toBeDefined();
      expect(res.body.user.first_name).toBe('Updated');
      expect(res.body.user.last_name).toBe('Name');
    });
  });

  describe('POST /api/auth/onboarding/complete', () => {
    test('succeeds', async () => {
      const user = await createTestUser({ onboarding_completed: false });
      const token = getAuthToken(user);
      const res = await request(app)
        .post('/api/auth/onboarding/complete')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });
});
