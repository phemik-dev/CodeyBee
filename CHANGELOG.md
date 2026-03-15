# Changelog

All notable changes to CodeyBee are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [1.0.0] - 2026-03-15

### Cross-Pollination Features

Features ported and adapted from sibling AI BizHive platforms during the cross-pollination initiative.

#### P1: GitHub Token Authentication (from Git Sensei)
- Added `POST /api/auth/github/connect` endpoint for linking GitHub accounts via personal access token
- Added `POST /api/auth/github/login` endpoint for GitHub-based authentication
- Extended users table with `github_id`, `github_login`, `github_avatar`, and `github_token` columns
- Made `password_hash` nullable to support GitHub-only accounts
- Users can now connect their GitHub account and use it for authentication alongside email/password

#### P3: Automated Quality Checks + Belt Grading (from Git Sensei)
- Added `qualityAnalyzer.js` service with 27 automated repository quality checks
- Checks span 7 categories: Foundation (5), Documentation (6), Code Health (5), Testing (3), Security (3), CI/CD (3), Community (5)
- Each check includes weighted scoring with What/Why/How guidance
- Implemented martial arts-themed belt grading system:
  - White Belt (0-19): Beginner
  - Yellow Belt (20-39): Apprentice
  - Green Belt (40-59): Practitioner
  - Brown Belt (60-79): Expert
  - Black Belt (80-100): Master
- Added secret detection scanning with patterns for API keys, tokens, and credentials
- Added `POST /api/quality/analyze` endpoint to run checks against a GitHub repository
- Added `GET /api/quality/belts` endpoint to retrieve belt definitions
- Added `GET /api/quality/project/:projectId/score` to get project quality score
- Added `automated` value to the `assessment_type` enum

#### P4: Claude-Powered Codey AI (from AI BizHive ecosystem)
- Added `claudeAgent.js` service as Claude API client (using Claude Sonnet 4)
- Added `llm.js` abstraction layer supporting both Anthropic and OpenAI backends
- Added `codey_conversations` and `codey_messages` tables for conversation persistence
- Added `settings` table for secure API key storage
- Added full conversation management endpoints:
  - `GET /api/codey/conversations` — list conversations
  - `POST /api/codey/conversations` — create conversation
  - `GET /api/codey/conversations/:id/messages` — get message history
  - `DELETE /api/codey/conversations/:id` — delete conversation
  - `POST /api/codey/chat` — send message and receive AI response
- Added admin settings endpoints for API key configuration:
  - `GET /api/codey/settings` — view current AI configuration
  - `POST /api/codey/settings` — update API key
  - `GET /api/codey/status` — check if AI is configured and operational

#### P5: Deployment System + Webhooks (from deployment infrastructure)
- Added `deployer.js` service with automatic project type detection (Node.js, PHP/Laravel, Python)
- Added `deployments` table for tracking deployment state, paths, URLs, and logs
- Added deployment management endpoints:
  - `POST /api/deploy` — deploy a project (clone, install deps, build)
  - `POST /api/deploy/:projectId/pull` — pull latest changes and redeploy
  - `POST /api/deploy/:projectId/rollback` — rollback to previous deployment
  - `POST /api/deploy/:projectId/undeploy` — remove deployment entirely
  - `GET /api/deploy/:projectId/status` — check deployment status
- Added `POST /webhook/github` endpoint for GitHub push webhooks
  - HMAC SHA-256 signature verification using configurable webhook secret
  - Automatic deployment trigger on push events to connected repositories
  - Activity logging for webhook-triggered deployments

### Infrastructure
- Database migrations run automatically on server start for all new tables and columns
- Rate limiting applied globally (500 req/15min) with stricter auth limits (20 req/15min)
- All new endpoints follow existing patterns: JWT auth, UUID validation, project membership checks
