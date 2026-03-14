const request = require('supertest');
const { getApp, cleanup, closePool } = require('./helpers');

// Load test env before app
require('./setup');

const app = getApp();

afterAll(async () => {
  await cleanup();
  await closePool();
});

describe('Health Check', () => {
  test('GET /api/health - returns healthy status with timestamp', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('healthy');
    expect(res.body.timestamp).toBeDefined();
    expect(res.body.version).toBe('1.0.0');
  });
});
