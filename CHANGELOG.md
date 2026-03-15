# Changelog

All notable changes to CodeyBee will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- GitHub integration: connect repos, auto-analyze, auto-assess (Phase 3)
- Assessment PDF export with professional report generation
- Assessment comparison view (before/after)
- Project health dashboard with coverage tracking
- Consulting-grade guidance on all 58 assessment criteria across 8 types
- AI Readiness and AI Evaluation assessment types
- LLM-powered Codey coach (Anthropic/OpenAI with keyword fallback)
- Client workspace isolation (project grouping by engagement)
- Notification bell with activity feed
- Interactive onboarding with adaptive Codey guide
- 39 integration tests (auth, projects, assessments, tasks, health)
- CI/CD pipeline (GitHub Actions)
- Docker + docker-compose deployment
- ESLint + Prettier code formatting
- Structured logging with Pino
- Database migration system (node-pg-migrate)
- Dependabot for automated dependency updates

### Fixed
- Project membership authorization enforced on all routes
- Admin credentials no longer logged to console
- Weighted score calculation in frontend (was simple average)
- Schema/code mismatch for onboarding_completed column
- PDF export auth bug (was opening unauthenticated tab)

### Security
- Added requireProjectMembership middleware to all project-scoped routes
- Message length limit on Codey chat (5000 chars)
- Input validation on all new endpoints

## [1.0.0] - 2026-03-13

### Added
- Initial release: Projects, SRS (IEEE 830), Assessments (6 types), Tasks (cross-division Kanban), Knowledge Base, Coaching, Git scaffolding, Codey AI Coach
