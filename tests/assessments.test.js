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

describe('Assessments API', () => {
  describe('GET /api/assessments/templates', () => {
    test('returns all 8 template types', async () => {
      const res = await request(app)
        .get('/api/assessments/templates')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.templates).toBeDefined();
      const templateKeys = Object.keys(res.body.templates);
      expect(templateKeys).toContain('code_quality');
      expect(templateKeys).toContain('security');
      expect(templateKeys).toContain('performance');
      expect(templateKeys).toContain('architecture');
      expect(templateKeys).toContain('compliance');
      expect(templateKeys).toContain('readiness');
      expect(templateKeys).toContain('ai_readiness');
      expect(templateKeys).toContain('ai_evaluation');
      expect(templateKeys.length).toBe(8);
    });
  });

  describe('POST /api/assessments', () => {
    test('creates assessment with template criteria', async () => {
      const res = await request(app)
        .post('/api/assessments')
        .set('Authorization', `Bearer ${token}`)
        .send({
          project_id: testProject.id,
          type: 'code_quality',
          title: 'Code Quality Assessment Test',
          use_template: true,
        });

      expect(res.status).toBe(201);
      expect(res.body.assessment).toBeDefined();
      expect(res.body.assessment.type).toBe('code_quality');
      const criteria = typeof res.body.assessment.criteria === 'string'
        ? JSON.parse(res.body.assessment.criteria)
        : res.body.assessment.criteria;
      expect(criteria.length).toBe(8);
    });

    test('creates ai_readiness assessment with 10 criteria', async () => {
      const res = await request(app)
        .post('/api/assessments')
        .set('Authorization', `Bearer ${token}`)
        .send({
          project_id: testProject.id,
          type: 'ai_readiness',
          title: 'AI Readiness Assessment Test',
          use_template: true,
        });

      expect(res.status).toBe(201);
      const criteria = typeof res.body.assessment.criteria === 'string'
        ? JSON.parse(res.body.assessment.criteria)
        : res.body.assessment.criteria;
      expect(criteria.length).toBe(10);
    });

    test('creates ai_evaluation assessment with 7 criteria', async () => {
      const res = await request(app)
        .post('/api/assessments')
        .set('Authorization', `Bearer ${token}`)
        .send({
          project_id: testProject.id,
          type: 'ai_evaluation',
          title: 'AI Evaluation Assessment Test',
          use_template: true,
        });

      expect(res.status).toBe(201);
      const criteria = typeof res.body.assessment.criteria === 'string'
        ? JSON.parse(res.body.assessment.criteria)
        : res.body.assessment.criteria;
      expect(criteria.length).toBe(7);
    });
  });

  describe('GET /api/assessments/:id', () => {
    test('returns assessment with criteria', async () => {
      // First create one
      const createRes = await request(app)
        .post('/api/assessments')
        .set('Authorization', `Bearer ${token}`)
        .send({
          project_id: testProject.id,
          type: 'security',
          title: 'Security Assessment Get Test',
          use_template: true,
        });

      const id = createRes.body.assessment.id;
      const res = await request(app)
        .get(`/api/assessments/${id}`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.assessment).toBeDefined();
      expect(res.body.assessment.id).toBe(id);
      expect(res.body.assessment.criteria).toBeDefined();
    });
  });

  describe('PUT /api/assessments/:id', () => {
    let assessmentId;
    let assessmentCriteria;

    beforeAll(async () => {
      const createRes = await request(app)
        .post('/api/assessments')
        .set('Authorization', `Bearer ${token}`)
        .send({
          project_id: testProject.id,
          type: 'performance',
          title: 'Performance Assessment Update Test',
          use_template: true,
        });
      assessmentId = createRes.body.assessment.id;
      assessmentCriteria = typeof createRes.body.assessment.criteria === 'string'
        ? JSON.parse(createRes.body.assessment.criteria)
        : createRes.body.assessment.criteria;
    });

    test('updates scores and calculates weighted overall', async () => {
      // Set all criteria to score 80
      const scoredCriteria = assessmentCriteria.map(c => ({ ...c, score: 80 }));
      const res = await request(app)
        .put(`/api/assessments/${assessmentId}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ criteria: scoredCriteria });

      expect(res.status).toBe(200);
      expect(res.body.assessment.overall_score).toBeDefined();
      // With all scores at 80, the weighted overall should be 80
      const score = parseFloat(res.body.assessment.overall_score);
      expect(score).toBeCloseTo(80, 0);
      expect(res.body.assessment.passed).toBe(true);
    });

    test('correctly determines pass/fail at 70 threshold', async () => {
      // Set all criteria to score 60 (below 70 threshold)
      const failCriteria = assessmentCriteria.map(c => ({ ...c, score: 60 }));
      const res = await request(app)
        .put(`/api/assessments/${assessmentId}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ criteria: failCriteria });

      expect(res.status).toBe(200);
      const score = parseFloat(res.body.assessment.overall_score);
      expect(score).toBeCloseTo(60, 0);
      expect(res.body.assessment.passed).toBe(false);
    });

    test('adds findings, recommendations, blockers', async () => {
      const res = await request(app)
        .put(`/api/assessments/${assessmentId}`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          findings: ['Finding 1', 'Finding 2'],
          recommendations: ['Recommendation 1'],
          blockers: ['Blocker 1'],
        });

      expect(res.status).toBe(200);
      const findings = typeof res.body.assessment.findings === 'string'
        ? JSON.parse(res.body.assessment.findings)
        : res.body.assessment.findings;
      expect(findings).toHaveLength(2);
      const recommendations = typeof res.body.assessment.recommendations === 'string'
        ? JSON.parse(res.body.assessment.recommendations)
        : res.body.assessment.recommendations;
      expect(recommendations).toHaveLength(1);
      const blockers = typeof res.body.assessment.blockers === 'string'
        ? JSON.parse(res.body.assessment.blockers)
        : res.body.assessment.blockers;
      expect(blockers).toHaveLength(1);
    });
  });

  describe('GET /api/assessments/project/:projectId', () => {
    test('lists assessments for project', async () => {
      const res = await request(app)
        .get(`/api/assessments/project/${testProject.id}`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.assessments).toBeDefined();
      expect(Array.isArray(res.body.assessments)).toBe(true);
      expect(res.body.assessments.length).toBeGreaterThan(0);
    });

    test('filters by type', async () => {
      const res = await request(app)
        .get(`/api/assessments/project/${testProject.id}?type=ai_readiness`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.assessments).toBeDefined();
      for (const a of res.body.assessments) {
        expect(a.type).toBe('ai_readiness');
      }
    });
  });
});
