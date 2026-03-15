// Domain models
// CodeyBee uses PostgreSQL with raw queries via pg.
// This directory houses domain type definitions and validation schemas.

const ASSESSMENT_TYPES = [
  'code_quality',
  'security',
  'performance',
  'architecture',
  'compliance',
  'readiness',
  'ai_readiness',
  'ai_evaluation',
];

const PROJECT_STATUSES = ['draft', 'planning', 'active', 'review', 'completed', 'archived'];

const TASK_STATUSES = ['backlog', 'todo', 'in_progress', 'in_review', 'done', 'blocked'];

const DIVISIONS = ['frontend', 'backend', 'deployment', 'fullstack', 'qa'];

const USER_ROLES = ['admin', 'lead', 'developer', 'reviewer', 'viewer'];

const FINDING_SEVERITIES = ['critical', 'high', 'medium', 'low'];

module.exports = {
  ASSESSMENT_TYPES,
  PROJECT_STATUSES,
  TASK_STATUSES,
  DIVISIONS,
  USER_ROLES,
  FINDING_SEVERITIES,
};
