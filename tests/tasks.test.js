const request = require('supertest');
const { getApp, createTestUser, getAuthToken, createTestProject, cleanup, closePool } = require('./helpers');

// Load test env before app
require('./setup');

const app = getApp();

let testUser, token, testProject;

beforeAll(async () => {
  testUser = await createTestUser();
  token = getAuthToken(testUser);
  testProject = await createTestProject(testUser.id);
});

afterAll(async () => {
  await cleanup();
  await closePool();
});

describe('Tasks API', () => {
  describe('POST /api/tasks', () => {
    test('creates task with all fields', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${token}`)
        .send({
          project_id: testProject.id,
          title: 'Test Task Creation',
          description: 'A comprehensive test task',
          division: 'backend',
          priority: 2,
          assigned_to: testUser.id,
        });

      expect(res.status).toBe(201);
      expect(res.body.task).toBeDefined();
      expect(res.body.task.title).toBe('Test Task Creation');
      expect(res.body.task.division).toBe('backend');
      expect(res.body.task.priority).toBe(2);
      expect(res.body.task.status).toBe('backlog');
    });

    test('validates required fields (project_id, title, division)', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${token}`)
        .send({ description: 'Missing required fields' });

      expect(res.status).toBe(400);
      expect(res.body.error).toBeDefined();
    });
  });

  describe('GET /api/tasks/:id', () => {
    test('returns single task', async () => {
      const createRes = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${token}`)
        .send({
          project_id: testProject.id,
          title: 'Get Single Task Test',
          division: 'frontend',
        });

      const taskId = createRes.body.task.id;
      const res = await request(app)
        .get(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.task).toBeDefined();
      expect(res.body.task.id).toBe(taskId);
    });
  });

  describe('PUT /api/tasks/:id', () => {
    test('updates task status', async () => {
      const createRes = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${token}`)
        .send({
          project_id: testProject.id,
          title: 'Update Status Test',
          division: 'qa',
        });

      const taskId = createRes.body.task.id;
      const res = await request(app)
        .put(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ status: 'in_progress' });

      expect(res.status).toBe(200);
      expect(res.body.task.status).toBe('in_progress');
    });

    test('sets completed_at when status is done', async () => {
      const createRes = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${token}`)
        .send({
          project_id: testProject.id,
          title: 'Completed At Test',
          division: 'deployment',
        });

      const taskId = createRes.body.task.id;
      const res = await request(app)
        .put(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ status: 'done' });

      expect(res.status).toBe(200);
      expect(res.body.task.status).toBe('done');
      expect(res.body.task.completed_at).toBeDefined();
      expect(res.body.task.completed_at).not.toBeNull();
    });
  });

  describe('Task Comments', () => {
    let taskId;

    beforeAll(async () => {
      const createRes = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${token}`)
        .send({
          project_id: testProject.id,
          title: 'Task for Comment Tests',
          division: 'fullstack',
        });
      taskId = createRes.body.task.id;
    });

    test('POST /api/tasks/:id/comments - adds comment', async () => {
      const res = await request(app)
        .post(`/api/tasks/${taskId}/comments`)
        .set('Authorization', `Bearer ${token}`)
        .send({ content: 'This is a test comment' });

      expect(res.status).toBe(201);
      expect(res.body.comment).toBeDefined();
      expect(res.body.comment.content).toBe('This is a test comment');
    });

    test('GET /api/tasks/:id/comments - returns comments', async () => {
      const res = await request(app)
        .get(`/api/tasks/${taskId}/comments`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.comments).toBeDefined();
      expect(Array.isArray(res.body.comments)).toBe(true);
      expect(res.body.comments.length).toBeGreaterThan(0);
    });
  });

  describe('GET /api/tasks/project/:projectId', () => {
    test('lists tasks with filtering', async () => {
      // Create tasks in different divisions
      await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${token}`)
        .send({ project_id: testProject.id, title: 'Frontend Task Filter', division: 'frontend' });
      await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${token}`)
        .send({ project_id: testProject.id, title: 'Backend Task Filter', division: 'backend' });

      // List all
      const resAll = await request(app)
        .get(`/api/tasks/project/${testProject.id}`)
        .set('Authorization', `Bearer ${token}`);

      expect(resAll.status).toBe(200);
      expect(resAll.body.tasks).toBeDefined();
      expect(resAll.body.tasks.length).toBeGreaterThanOrEqual(2);
      expect(resAll.body.summary).toBeDefined();

      // Filter by division
      const resFiltered = await request(app)
        .get(`/api/tasks/project/${testProject.id}?division=frontend`)
        .set('Authorization', `Bearer ${token}`);

      expect(resFiltered.status).toBe(200);
      for (const task of resFiltered.body.tasks) {
        expect(task.division).toBe('frontend');
      }
    });
  });

  describe('GET /api/tasks/project/:projectId/board', () => {
    test('returns board grouped by division and status', async () => {
      const res = await request(app)
        .get(`/api/tasks/project/${testProject.id}/board`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.board).toBeDefined();
      expect(res.body.board.frontend).toBeDefined();
      expect(res.body.board.backend).toBeDefined();
      expect(res.body.board.deployment).toBeDefined();
      expect(res.body.board.fullstack).toBeDefined();
      expect(res.body.board.qa).toBeDefined();

      // Each division should have status columns
      const statuses = ['backlog', 'todo', 'in_progress', 'in_review', 'done', 'blocked'];
      for (const status of statuses) {
        expect(res.body.board.frontend[status]).toBeDefined();
        expect(Array.isArray(res.body.board.frontend[status])).toBe(true);
      }
    });
  });
});
