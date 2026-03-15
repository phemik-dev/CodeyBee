# Software Requirements Specification

## CodeyBee: Collaborative Code Quality Platform

**Document Version:** 1.0.0
**Date:** 2026-03-15
**Standard:** IEEE 830-1998 / ISO/IEC/IEEE 29148:2018
**Status:** Approved
**Prepared by:** AI BizHive Engineering Team

---

## Table of Contents

1. [Introduction](#1-introduction)
   1. [Purpose](#11-purpose)
   2. [Scope](#12-scope)
   3. [Definitions, Acronyms, and Abbreviations](#13-definitions-acronyms-and-abbreviations)
   4. [References](#14-references)
   5. [Overview](#15-overview)
2. [Overall Description](#2-overall-description)
   1. [Product Perspective](#21-product-perspective)
   2. [Product Functions](#22-product-functions)
   3. [User Characteristics](#23-user-characteristics)
   4. [Constraints](#24-constraints)
   5. [Assumptions and Dependencies](#25-assumptions-and-dependencies)
3. [Specific Requirements](#3-specific-requirements)
   1. [Functional Requirements](#31-functional-requirements)
   2. [Non-Functional Requirements](#32-non-functional-requirements)
   3. [External Interface Requirements](#33-external-interface-requirements)
4. [Appendices](#4-appendices)
   1. [Appendix A: Belt System Thresholds](#appendix-a-belt-system-thresholds)
   2. [Appendix B: Assessment Template Types](#appendix-b-assessment-template-types)
   3. [Appendix C: Database Schema](#appendix-c-database-schema)
   4. [Appendix D: API Endpoint Catalog](#appendix-d-api-endpoint-catalog)

---

## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification (SRS) defines the functional, non-functional, and interface requirements for **CodeyBee**, a collaborative code quality and project governance platform developed by AI BizHive. The document follows the IEEE 830-1998 standard structure and serves as the authoritative reference for developers, testers, project managers, and stakeholders involved in the continued development and maintenance of CodeyBee.

The intended audience includes:

- **Developers** implementing features against these requirements
- **QA engineers** deriving test cases from functional requirements
- **Project leads** tracking feature completeness and scope
- **Stakeholders** evaluating platform capabilities

### 1.2 Scope

CodeyBee is a web-based platform that enables software development teams to build enterprise-grade software through structured assessment, requirements management, AI-powered analysis, automated quality checks, and one-click deployment. The platform is part of the [AI BizHive](https://aibizhive.com) product suite.

The system encompasses the following major capability areas:

- **Project Management** — Create, configure, and manage software projects with team members, client tracking, and activity audit trails.
- **Quality Assessment** — Execute 8 types of manual assessments with weighted scoring, plus 27 automated quality checks with a martial arts belt grading system (ported from Git Sensei).
- **Requirements Management** — Author and version IEEE 830-compliant SRS documents with approval workflows.
- **AI Coaching** — Provide contextual coding guidance through Codey, a Claude-powered AI assistant with conversation persistence.
- **Task Management** — Coordinate cross-division work through a Kanban board with task dependencies, priorities, and comments.
- **Knowledge Base** — Manage markdown documents with categories, tags, and full-text search.
- **Coaching Sessions** — Conduct structured coaching sessions using the GROW model and SBI feedback frameworks.
- **Deployment** — One-click deployment with automatic project type detection, GitHub webhook auto-deploy, and rollback support.
- **GitHub Integration** — Connect repositories, analyze structure, and auto-generate pre-scored assessments.
- **Git Scaffolding** — Generate project repositories with CI/CD templates and download as ZIP archives.

CodeyBee does **not** include:

- Source code editing or IDE functionality
- Continuous integration execution (it analyzes CI configurations but does not run pipelines)
- Hosting of production applications (deployment targets the platform's own server)

### 1.3 Definitions, Acronyms, and Abbreviations

| Term | Definition |
|------|-----------|
| **Belt System** | A martial arts-themed grading system (White through Black Belt) that maps a repository's quality score (0-100) to a proficiency level. Ported from Git Sensei. Thresholds: White (0-19), Yellow (20-39), Green (40-59), Brown (60-79), Black (80-100). |
| **IEEE 830** | IEEE Std 830-1998, the IEEE Recommended Practice for Software Requirements Specifications, which defines the structure and content guidelines this document follows. |
| **GROW Model** | A structured coaching framework: Goal, Reality, Options, Will. Used in CodeyBee coaching sessions to guide developer improvement conversations. |
| **SBI Feedback Model** | Situation-Behavior-Impact: a feedback framework used in coaching sessions to provide specific, actionable feedback to developers. |
| **JWT** | JSON Web Token, used for stateless authentication between the React SPA and the Express API. |
| **PAT** | Personal Access Token, specifically GitHub PATs used for repository access and API authentication. |
| **SRS** | Software Requirements Specification. |
| **SPA** | Single Page Application. The CodeyBee frontend is a React SPA using HashRouter. |
| **HMAC** | Hash-based Message Authentication Code. Used to verify GitHub webhook payloads using SHA-256. |
| **Codey** | The AI-powered coaching chatbot within CodeyBee, backed by Anthropic's Claude API (claude-sonnet-4-20250514). |
| **Division** | A team specialization category: frontend, backend, fullstack, qa, or deployment. Used for task assignment and coaching. |
| **UUID** | Universally Unique Identifier (v4). All primary keys in the database use UUID. |
| **JSONB** | PostgreSQL binary JSON data type, used for flexible schema storage of criteria, findings, action items, tags, and tech stacks. |

### 1.4 References

| Reference | Description |
|-----------|-------------|
| IEEE Std 830-1998 | IEEE Recommended Practice for Software Requirements Specifications |
| ISO/IEC/IEEE 29148:2018 | Systems and software engineering — Life cycle processes — Requirements engineering |
| Keep a Changelog 1.1.0 | Changelog format standard (https://keepachangelog.com/en/1.1.0/) |
| Anthropic Claude API | Claude Messages API v2023-06-01 (https://docs.anthropic.com/en/docs/about-claude/models) |
| GitHub REST API v3 | GitHub API for repository, user, and webhook operations |
| Express.js 5 | Web framework for Node.js (https://expressjs.com/) |

### 1.5 Overview

Section 2 provides an overall description of the product including its architecture, user classes, constraints, and assumptions. Section 3 specifies all functional and non-functional requirements with unique identifiers. Section 4 contains appendices with the belt system thresholds, assessment templates, database schema, and API endpoint catalog.

---

## 2. Overall Description

### 2.1 Product Perspective

CodeyBee is a self-contained web application with the following architectural characteristics:

**System Architecture:**

```
┌─────────────────────────────────────────────────────────┐
│                    React 18 SPA (UMD)                   │
│              HashRouter / Vanilla CSS / Babel            │
│                  public/js/app.jsx → app.js              │
├─────────────────────────────────────────────────────────┤
│                  Express 5 REST API                      │
│        JWT Auth │ Helmet │ CORS │ Rate Limiting          │
│                   Port 3001 (default)                    │
├──────────┬──────────┬───────────┬───────────────────────┤
│  Routes  │ Services │ Middleware│   Utilities            │
│  (13)    │  (7)     │  (2)      │  logger, errors,      │
│          │          │           │  queryBuilder          │
├──────────┴──────────┴───────────┴───────────────────────┤
│              PostgreSQL 14+ (uuid-ossp)                  │
│       15 tables │ 8 enum types │ 20+ indexes            │
│              Connection pool (pg, max: 20)               │
├─────────────────────────────────────────────────────────┤
│                External Services                         │
│   Anthropic Claude API │ GitHub REST API v3              │
│   File System (uploads, repos, deploys)                  │
└─────────────────────────────────────────────────────────┘
```

**Backend:** Node.js 18+ runtime with Express 5 framework. Middleware stack includes Helmet (security headers), CORS (cross-origin), compression (gzip), cookie-parser, and express-rate-limit. The server binds to 127.0.0.1 on the configured port (default 3001).

**Frontend:** React 18 loaded via UMD/CDN scripts, transpiled from JSX using Babel. The SPA uses HashRouter for client-side routing. Styles are vanilla CSS. Cache busting uses a `?v=N` parameter on script/style tags in `public/index.html`.

**Database:** PostgreSQL 14+ with the `uuid-ossp` extension for UUID v4 primary key generation. The schema defines 8 custom enum types and 15 tables with foreign key constraints, cascading deletes, and `updated_at` triggers. Connection pooling is managed by the `pg` library.

**Authentication:** JWT tokens issued on login with configurable expiry (default 24h). Passwords are hashed with bcryptjs using 12 salt rounds. GitHub authentication uses personal access tokens verified against the GitHub API.

**AI Integration:** The Codey chatbot uses Anthropic's Claude API (model: `claude-sonnet-4-20250514`) with a 4096 max token response limit and 60-second request timeout. An OpenAI fallback is available through the LLM abstraction layer (`server/services/llm.js`).

### 2.2 Product Functions

The following is a summary of the major functions grouped by domain:

**F1. Authentication and User Management**
- Email/password registration and login with JWT token issuance
- GitHub account connection via personal access token
- GitHub token-based login (passwordless for GitHub-connected users)
- Role-based access control with 5 roles: admin, lead, developer, reviewer, viewer
- Division assignment: frontend, backend, fullstack, qa, deployment
- User profile management and onboarding flow
- User dashboard with notifications and activity feed

**F2. Project Management**
- Create, update, and archive projects with metadata (client, tech stack, repository URL)
- Team member management with project-scoped roles
- Project status lifecycle: draft, planning, active, review, completed, archived
- Activity logging with audit trail for all project-scoped actions
- Client tracking and project grouping by engagement

**F3. SRS Document Management**
- Create IEEE 830-compliant SRS documents with structured sections
- Sections: introduction, purpose, scope, definitions, overall description, product perspective, product features, user characteristics, constraints, assumptions/dependencies, functional requirements (JSONB), non-functional requirements (JSONB), external interfaces, system requirements, acceptance criteria (JSONB)
- Version tracking with full revision history and JSONB snapshots
- Status workflow: draft, in_review, approved, revision_needed, final
- Approval workflow with approver tracking and timestamps
- PDF export of SRS documents

**F4. Manual Quality Assessments**
- 8 assessment template types: code_quality, security, performance, architecture, compliance, readiness, ai_readiness, ai_evaluation
- Weighted scoring with JSONB criteria, findings, recommendations, and blockers
- Configurable pass threshold (default 70%) and maximum score (default 100)
- Assessment comparison: side-by-side diff between two assessments
- PDF report export with detailed consulting-grade guidance on all 58 criteria across 8 types
- Project health summary dashboard with assessment history
- Assessment review workflow with reviewer tracking

**F5. Automated Quality Checks (Belt Grading)**
- 27 automated quality checks with content-level analysis via GitHub API
- 7 assessment categories: Foundation (5 checks), Documentation (6), Code Health (5), Testing (3), Security (3), CI/CD (3), Community (5)
- Each check has a weighted score, name, what/why/how guidance
- Secret detection scanning with 10 regex patterns across repository files
- Martial arts belt grading: White Belt through Black Belt based on weighted score percentage
- Coach plan generation: quick wins, high-impact items, and training plan for weakest categories
- Per-category score breakdown with pass/fail counts

**F6. Codey AI Coach**
- Claude-powered AI assistant using Anthropic Messages API (claude-sonnet-4-20250514)
- Conversation persistence with full message history in PostgreSQL
- Per-project and general (project-agnostic) conversations
- Configurable API key storage via admin settings table
- System prompt customization for contextual coaching
- 5000-character message length limit
- 60-second API request timeout with error handling
- OpenAI model fallback through LLM abstraction layer
- Keyword-based fallback responses when no AI provider is configured

**F7. Task Management**
- Kanban board with 6 statuses: backlog, todo, in_progress, in_review, done, blocked
- Cross-division task assignment (frontend, backend, qa, deployment, fullstack)
- Task priorities (1-5 scale), due dates, and completion tracking
- Parent-child task hierarchy with `parent_task_id`
- Task dependencies via `depends_on` UUID array
- Task comments for asynchronous team communication with attachment support (JSONB)
- Task metadata storage (JSONB) for flexible extension

**F8. Knowledge Base**
- Upload and manage markdown documents with file size tracking
- 6 categories: skill, rule, guideline, template, reference, coaching
- Tag-based organization with JSONB tag arrays
- Full-text content search across knowledge entries
- Markdown rendering for rich document viewing
- File upload with MIME type validation

**F9. Coaching Sessions**
- Structured coaching sessions using GROW model and SBI feedback frameworks
- Action items tracking with JSONB storage
- Division-specific coaching assignments
- Coach and coachee (user) tracking via foreign keys
- Status workflow: scheduled, in_progress, completed, action_required
- Session date scheduling and completion timestamps
- Session notes with free-text topic description

**F10. Deployment System**
- One-click deployment with automatic project type detection
- Supported project types: Node.js, PHP (Laravel/Composer), Python, static HTML
- Dependency installation: `npm install`, `composer install --no-dev --optimize-autoloader`, `pip install`
- Build step execution: `npm run build` (if build script exists in package.json)
- Build output detection: scans dist/, build/, out/ directories for index.html
- Asset path fixing for subdirectory serving (rewrites absolute paths to relative)
- Symlink-based site serving via `public/sites/` directory
- GitHub webhook auto-deploy on push events (HMAC SHA-256 verified)
- Pull-and-redeploy for existing deployments
- Rollback to previous git commit with automatic rebuild
- Undeploy with symlink cleanup and status update
- Deployment status tracking with history, file count, disk size, git branch, and last commit
- Private repository support via token-authenticated clone URLs
- 120-second command execution timeout

**F11. GitHub Integration**
- Connect repositories via GitHub personal access token
- GitHub user profile and email fetching for account linking
- Automated repository structure analysis (tree, commits, branches, tags, languages)
- Auto-generate pre-scored assessments with evidence extracted from repository content
- Webhook endpoint for push-triggered auto-deployment (`/webhook/github`)
- HMAC SHA-256 signature verification for webhook security

**F12. Git Scaffolding**
- Generate project repositories with CI/CD templates and documentation
- Per-project repository tracking in `git_repositories` table
- Download generated scaffolds as ZIP archives via Archiver library
- Repository status tracking (initializing, ready, etc.)
- Structure metadata storage (JSONB)

### 2.3 User Characteristics

CodeyBee defines five user roles with progressively narrowing permissions:

| Role | Description | Typical User |
|------|-------------|-------------|
| **Admin** | Full system access. Manages users, projects, settings, API keys, and all platform features. | Engineering manager, platform administrator |
| **Lead** | Project-level authority. Creates projects, manages members, approves SRS documents, conducts assessments. | Tech lead, team lead, senior engineer |
| **Developer** | Executes work within assigned projects. Creates tasks, writes SRS sections, views assessments, uses Codey. | Software developer, engineer |
| **Reviewer** | Read-heavy role focused on quality. Reviews assessments, SRS documents, and coaching sessions. | QA engineer, external auditor, code reviewer |
| **Viewer** | Read-only access to project data. Cannot create or modify resources. | Stakeholder, client representative, observer |

Users are additionally categorized by **division**, which determines task assignment affinity and coaching focus:

- **Frontend** — UI/UX and client-side development
- **Backend** — API, database, and server-side logic
- **Fullstack** — Cross-cutting frontend and backend work
- **QA** — Testing, quality assurance, and assessment
- **Deployment** — DevOps, infrastructure, and release management

### 2.4 Constraints

1. **Runtime Constraint:** The server requires Node.js 18+ and PostgreSQL 14+ with the `uuid-ossp` extension.
2. **Frontend Constraint:** The React SPA is transpiled from JSX via Babel CLI (not a bundler like Webpack). Assets are served statically with manual cache-busting version parameters.
3. **AI Provider Constraint:** Codey AI requires an Anthropic API key (`ANTHROPIC_API_KEY`) or falls back to OpenAI. If neither is configured, keyword-based fallback responses are used.
4. **Deployment Constraint:** The deployment system executes shell commands (`git clone`, `npm install`, `composer install`) on the host machine with a 120-second timeout per command. Deployments are symlink-based and serve content from the platform's `public/sites/` directory.
5. **File Size Constraint:** HTTP request body limit is 10MB (`express.json({ limit: '10mb' })`). File upload limit is configurable via `MAX_FILE_SIZE` (default 10MB).
6. **Rate Limiting Constraint:** API endpoints are rate-limited to 500 requests per 15-minute window. Authentication endpoints (`/api/auth/login`, `/api/auth/register`) are limited to 20 requests per 15-minute window.
7. **Single-Server Constraint:** The application runs as a single Node.js process bound to `127.0.0.1`. Horizontal scaling is not natively supported.
8. **License Constraint:** Proprietary license owned by AI BizHive.

### 2.5 Assumptions and Dependencies

**Assumptions:**

1. Users have modern web browsers supporting ES6+ and React 18 UMD builds.
2. The host machine has `git`, `npm`, `composer`, and/or `pip` installed for deployment operations.
3. GitHub personal access tokens provided by users have sufficient scope for repository read access (`repo` scope for private repositories).
4. PostgreSQL is running and accessible at the configured `DB_HOST:DB_PORT` with the configured credentials.

**Dependencies:**

| Dependency | Purpose | Version |
|------------|---------|---------|
| Express | HTTP framework | 5.x |
| pg (node-postgres) | PostgreSQL client with connection pooling | Latest |
| jsonwebtoken | JWT creation and verification | Latest |
| bcryptjs | Password hashing (12 salt rounds) | Latest |
| helmet | Security headers middleware | Latest |
| express-rate-limit | Request rate limiting | Latest |
| express-validator | Input validation middleware | Latest |
| pdfkit | PDF report generation | Latest |
| archiver | ZIP archive creation for scaffold downloads | Latest |
| marked | Markdown to HTML rendering | Latest |
| simple-git | Git operations for scaffold generation | Latest |
| pino | Structured JSON logging | Latest |
| Anthropic Claude API | AI coaching (external service) | 2023-06-01 |
| GitHub REST API | Repository analysis and webhook events (external service) | v3 |

---

## 3. Specific Requirements

### 3.1 Functional Requirements

#### 3.1.1 Authentication and User Management

**FR-001: User Registration**
The system shall allow users to register with email, password, first name, last name, role, and division. Passwords shall be hashed using bcryptjs with 12 salt rounds before storage. Email addresses shall be unique across all users. Upon successful registration, the system shall return a JWT token.

**FR-002: User Login**
The system shall authenticate users via email and password. Upon successful authentication, the system shall issue a JWT token with a configurable expiry period (default: 24 hours) and update the user's `last_login` timestamp.

**FR-003: GitHub Account Connection**
The system shall allow authenticated users to connect their GitHub account by providing a personal access token. The system shall verify the token by fetching the user's GitHub profile from `https://api.github.com/user` and store the `github_id`, `github_login`, `github_avatar`, and encrypted `github_token` in the users table.

**FR-004: GitHub Token Login**
The system shall allow users with connected GitHub accounts to log in using their GitHub personal access token, bypassing email/password authentication. The system shall verify the token against the GitHub API and match the returned `github_id` to an existing user record.

**FR-005: User Profile Management**
The system shall allow authenticated users to view and update their profile, including first name, last name, division, and avatar URL. Profile updates shall use the shared `buildUpdateQuery` utility for dynamic SQL generation.

**FR-006: Onboarding Flow**
The system shall track whether a user has completed onboarding via the `onboarding_completed` boolean flag. The system shall provide an endpoint to mark onboarding as complete. The frontend shall display an adaptive Codey-guided onboarding experience for new users.

**FR-007: User Dashboard**
The system shall provide a dashboard endpoint returning aggregated data for the current user, including project count, recent activity, and notifications.

**FR-008: User Notifications**
The system shall provide a notifications endpoint returning the current user's activity feed derived from the `activity_log` table.

#### 3.1.2 Project Management

**FR-009: Project CRUD**
The system shall allow authorized users to create, read, update, and archive projects. Each project shall have a name, auto-generated slug (unique), description, client name, status, repository URL, and tech stack (JSONB array). Project statuses shall follow the lifecycle: draft, planning, active, review, completed, archived.

**FR-010: Team Member Management**
The system shall allow project creators and leads to add and manage team members on a project. Each membership record shall store the project ID, user ID, role within the project (default: "member"), and join timestamp. The combination of project_id and user_id shall be unique.

**FR-011: Project Membership Authorization**
The system shall enforce project membership on all project-scoped routes using the `requireProjectMembership` middleware. Admin users shall bypass membership checks. Non-members shall receive a 403 Forbidden response.

**FR-012: Activity Logging**
The system shall log all significant project actions to the `activity_log` table, recording the project ID, user ID, action name, entity type, entity ID, details (JSONB), IP address, and timestamp. Activity logs shall be queryable by project and user with time-based sorting.

**FR-013: Client Tracking**
The system shall support client name tracking on projects and provide a dedicated endpoint to list all unique client names across projects.

#### 3.1.3 SRS Document Management

**FR-014: SRS Document CRUD**
The system shall allow project members to create, read, and update SRS documents. Each SRS document shall include all IEEE 830 sections: introduction, purpose, scope, definitions, overall description, product perspective, product features, user characteristics, constraints, assumptions/dependencies, functional requirements (JSONB array), non-functional requirements (JSONB array), external interfaces, system requirements, and acceptance criteria (JSONB array).

**FR-015: SRS Version Tracking**
The system shall track SRS document versions using semantic versioning (e.g., "1.0.0"). Each version change shall create a revision record in the `srs_revisions` table containing the version number, change description, author, and a full JSONB snapshot of the document state at that point.

**FR-016: SRS Approval Workflow**
The system shall support an SRS status workflow: draft, in_review, approved, revision_needed, final. When a document is approved, the system shall record the approver (approved_by) and approval timestamp (approved_at).

**FR-017: SRS PDF Export**
The system shall generate PDF exports of SRS documents via the `/api/srs/:id/export` endpoint, rendering all sections into a formatted PDF using the PDFKit library.

#### 3.1.4 Manual Quality Assessments

**FR-018: Assessment Templates**
The system shall provide 8 assessment template types: code_quality, security, performance, architecture, compliance, readiness, ai_readiness, and ai_evaluation. Each template shall define weighted criteria with consulting-grade guidance covering all 58 criteria.

**FR-019: Assessment CRUD**
The system shall allow project members to create, read, update, and delete assessments. Each assessment shall store the type, title, description, criteria (JSONB array with weighted items), overall score, max score (default 100), pass threshold (default 70), pass/fail status, findings (JSONB), recommendations (JSONB), and blockers (JSONB).

**FR-020: Assessment Comparison**
The system shall support side-by-side comparison of two assessments via the `/api/assessments/compare/:id1/:id2` endpoint, returning both assessment details for differential analysis.

**FR-021: Assessment PDF Export**
The system shall generate professional PDF assessment reports via the `/api/assessments/:id/export/pdf` endpoint, including scores, criteria breakdown, findings, recommendations, and guidance.

**FR-022: Project Health Summary**
The system shall provide a project health summary endpoint (`/api/assessments/project/:projectId/summary`) aggregating the latest assessment scores by type and computing an overall project health indicator.

**FR-023: Assessment History**
The system shall provide an assessment history endpoint (`/api/assessments/project/:projectId/history`) returning all assessments for a project ordered by creation date, enabling trend analysis.

#### 3.1.5 Automated Quality Checks

**FR-024: Repository Quality Analysis**
The system shall execute 27 automated quality checks against a GitHub repository when triggered via the `/api/quality/analyze` endpoint. The analysis shall fetch repository data (tree, commits, branches, tags, languages, and file contents) from the GitHub API in parallel batches of 10 files.

**FR-025: Quality Check Definitions**
The system shall evaluate the following 27 checks, each with a name, category, weight, and what/why/how guidance:

- **Foundation (5):** gitignore (weight 3), package_manager (3), env_template (2), code_structure (3), lock_file (2)
- **Documentation (6):** readme_exists (4), readme_quality (6), description (2), license (3), changelog (2), contributing (2)
- **Code Health (5):** linter (4), editorconfig (1), file_hygiene (2), commit_quality (3), no_large_files (2)
- **Testing (3):** test_suite (5), tests_in_ci (4), type_checking (3)
- **Security (3):** no_secrets (6), security_policy (2), dependency_audit (3)
- **CI/CD (3):** ci_config (5), docker (3), branch_strategy (2)
- **Community (5):** issues_enabled (1), recent_activity (2), releases (2), pr_templates (1), topics (1)

**FR-026: Secret Detection**
The system shall scan repository source files (up to 15 files, < 100KB each) for hardcoded secrets using 10 regex patterns covering AWS keys, API keys, passwords, tokens, private keys, GitHub tokens, JWT tokens, OpenAI/Stripe keys, and database connection strings. Files matching skip patterns (lock files, minified files, node_modules, vendor, dist, build) shall be excluded.

**FR-027: Belt Grading Calculation**
The system shall calculate a weighted quality score as `(earned_weight / max_weight) * 100` and assign a belt grade: Black Belt (80-100), Brown Belt (60-79), Green Belt (40-59), Yellow Belt (20-39), White Belt (0-19).

**FR-028: Coach Plan Generation**
The system shall generate a coaching plan containing: (a) quick wins — up to 5 failed low-weight checks, (b) high-impact items — all failed checks with weight >= 4, and (c) a training plan targeting the 3 weakest categories with specific check names to address.

**FR-029: Belt System Definitions**
The system shall expose belt system definitions via the `/api/quality/belts` endpoint, returning all belt levels with minimum scores, labels, icons, titles, and colors.

**FR-030: Project Quality Score**
The system shall provide a project-level quality score endpoint (`/api/quality/project/:projectId/score`) returning the most recent automated analysis results for a project.

#### 3.1.6 Codey AI Coach

**FR-031: AI Chat**
The system shall accept user messages via the `/api/codey/chat` endpoint and forward them to the Anthropic Claude API (model: claude-sonnet-4-20250514) with conversation history and a system prompt. Messages shall be limited to 5000 characters. API responses shall be parsed to extract text content blocks.

**FR-032: Conversation Persistence**
The system shall persist all Codey conversations and messages in the `codey_conversations` and `codey_messages` tables. Each conversation shall be associated with a user and optionally with a project. Message history shall be maintained for context continuity across sessions.

**FR-033: Conversation Management**
The system shall allow users to list their conversations, create new conversations, retrieve message history for a conversation, and delete conversations (with cascading deletion of messages).

**FR-034: AI Configuration**
The system shall allow admin users to configure AI settings (API key) via the settings key-value store. The system shall expose a status endpoint to check whether an AI provider is configured.

**FR-035: LLM Fallback**
The system shall support multiple LLM providers through an abstraction layer. If Anthropic is unavailable, the system shall fall back to OpenAI. If no provider is configured, the system shall return keyword-based fallback responses.

#### 3.1.7 Task Management

**FR-036: Task CRUD**
The system shall allow project members to create, read, and update tasks within a project. Each task shall include a title, description, division, status, priority (1-5), assignee, creator, parent task ID, dependency array, due date, and metadata (JSONB).

**FR-037: Kanban Board**
The system shall provide a Kanban board view (`/api/tasks/project/:projectId/board`) grouping tasks by their 6 statuses: backlog, todo, in_progress, in_review, done, blocked.

**FR-038: Task Comments**
The system shall allow project members to add comments to tasks and retrieve all comments for a task, ordered by creation date. Comments shall support JSONB attachment metadata.

**FR-039: Task Dependencies**
The system shall support task dependencies via a `depends_on` UUID array column, enabling teams to track blocking relationships between tasks.

#### 3.1.8 Knowledge Base

**FR-040: Knowledge Entry CRUD**
The system shall allow project members to create, read, update, and delete knowledge entries. Each entry shall have a filename, original name, content (markdown text), category, tags (JSONB array), file size, MIME type, and uploader reference.

**FR-041: Knowledge File Upload**
The system shall support markdown file uploads via the `/api/knowledge/upload` endpoint with file size tracking and MIME type recording. Files shall be stored in the configured upload directory under a `knowledge/` subdirectory.

**FR-042: Knowledge Categories and Tags**
The system shall organize knowledge entries by 6 categories (skill, rule, guideline, template, reference, coaching) and support tag-based filtering with full-text content search.

#### 3.1.9 Coaching Sessions

**FR-043: Coaching Session CRUD**
The system shall allow project members to create, read, and update coaching sessions. Each session shall include a title, topic, status, notes, action items (JSONB array), division, session date, coach, and coachee references.

**FR-044: Coaching Status Workflow**
The system shall enforce a coaching session status workflow: scheduled, in_progress, completed, action_required. Status transitions shall update the corresponding timestamp fields.

**FR-045: Action Item Tracking**
The system shall store action items as a JSONB array within each coaching session, enabling structured tracking of follow-up tasks agreed upon during coaching.

#### 3.1.10 Deployment System

**FR-046: One-Click Deployment**
The system shall deploy a project by cloning its GitHub repository, detecting the project type (Node.js, PHP-Laravel, PHP-Composer, Python, static), installing dependencies, running build steps, and creating a symlink from `public/sites/<safe-name>` to the build output directory. The deployment record shall be persisted in the `deployments` table.

**FR-047: Project Type Detection**
The system shall automatically detect the project type based on file presence: `artisan` + `composer.json` = php-laravel, `composer.json` = php-composer, `package.json` = node, `requirements.txt` or `pyproject.toml` = python, `index.html` = static.

**FR-048: Pull and Redeploy**
The system shall allow pulling the latest code from a deployed project's repository and re-running dependency installation and build steps via the `/api/deploy/:projectId/pull` endpoint.

**FR-049: Rollback**
The system shall support rolling back a deployment to the previous git commit by executing `git checkout HEAD~1 -- .` and re-running build steps. A new deployment record with status "rolled_back" shall be created.

**FR-050: Undeploy**
The system shall support removing a deployment by deleting the symlink and updating the deployment status to "undeployed" via the `/api/deploy/:projectId/undeploy` endpoint.

**FR-051: Deployment Status**
The system shall report deployment status including: deployed flag, current status, URL, file path, files exist check, file count, disk size, git branch, last commit, detected project type, and deployment history (last 5 entries).

**FR-052: Webhook Auto-Deploy**
The system shall accept GitHub push webhook events at `/webhook/github`, verify the HMAC SHA-256 signature against the stored webhook secret, match the repository to a project by URL, and trigger a pull-and-redeploy. The webhook shall also handle `ping` events with a `pong` response.

#### 3.1.11 GitHub Integration

**FR-053: Repository Connection**
The system shall allow project members to connect a GitHub repository to a project via personal access token. The system shall validate the token by fetching the user's GitHub profile.

**FR-054: Repository Analysis**
The system shall analyze a connected repository's structure by fetching the file tree, recent commits, branches, tags, and programming languages from the GitHub API via the `/api/github/analyze` endpoint.

**FR-055: Auto-Scored Assessments**
The system shall auto-generate pre-scored assessments by analyzing repository content (file presence, README quality, license, linter config, test files, CI config, Docker config, secrets) and producing assessment records with evidence-based scores via the `/api/github/auto-assess` endpoint.

#### 3.1.12 Git Scaffolding

**FR-056: Scaffold Generation**
The system shall generate project repository scaffolds with CI/CD templates and documentation via the `/api/git/generate` endpoint. Generated scaffolds shall be tracked in the `git_repositories` table with status and structure metadata.

**FR-057: Scaffold Download**
The system shall allow downloading generated scaffolds as ZIP archives via the `/api/git/:id/download` endpoint using the Archiver library.

**FR-058: Project Scaffold Lookup**
The system shall provide an endpoint to retrieve the scaffold associated with a project via `/api/git/project/:projectId`.

#### 3.1.13 System Administration

**FR-059: Health Check**
The system shall expose a health check endpoint at `/api/health` that verifies database connectivity by executing `SELECT 1` and returns the system status, timestamp, and version number.

**FR-060: Database Auto-Initialization**
The system shall automatically initialize the database schema on first startup if the `users` table does not exist. It shall execute the full `schema.sql` file and create the default admin user with a bcrypt-hashed password.

**FR-061: Database Migrations**
The system shall run safe-to-repeat migrations on every startup to ensure schema consistency, including: GitHub OAuth columns, settings table, Codey conversation tables, deployments table, and the `automated` assessment type enum value.

### 3.2 Non-Functional Requirements

#### 3.2.1 Security Requirements

**NFR-001: Password Hashing**
All user passwords shall be hashed using bcryptjs with a cost factor of 12 salt rounds before storage. Plaintext passwords shall never be persisted or logged.

**NFR-002: JWT Authentication**
All API endpoints (except `/api/health`, `/webhook/github`, `/api/auth/register`, and `/api/auth/login`) shall require a valid JWT token in the `Authorization: Bearer <token>` header. Tokens shall have a configurable expiry (default: 24 hours).

**NFR-003: Security Headers**
The server shall use Helmet middleware to set secure HTTP headers. Content Security Policy shall be disabled to allow inline React UMD scripts.

**NFR-004: Rate Limiting**
The system shall enforce rate limiting with the following thresholds:
- General API: 500 requests per 15-minute window per IP
- Authentication endpoints: 20 requests per 15-minute window per IP
Rate limit responses shall use standard headers and return HTTP 429 with a JSON error message.

**NFR-005: Webhook HMAC Verification**
GitHub webhook payloads shall be verified using HMAC SHA-256 with `crypto.timingSafeEqual` to prevent timing attacks. The webhook secret shall be stored in the `settings` table, not in environment variables.

**NFR-006: Input Validation**
All API endpoints shall validate incoming request data using `express-validator`. String fields shall have length limits. The Codey chat message input shall be limited to 5000 characters.

**NFR-007: Project Membership Middleware**
All project-scoped routes shall use the `requireProjectMembership` middleware to verify that the requesting user is a member of the target project. Admin users shall bypass this check.

**NFR-008: CORS Configuration**
The server shall enable CORS with `origin: true` and `credentials: true` to support cross-origin requests from the SPA frontend.

#### 3.2.2 Performance Requirements

**NFR-009: Database Connection Pooling**
The system shall use PostgreSQL connection pooling via the `pg` library with a maximum of 20 concurrent connections to prevent connection exhaustion under load.

**NFR-010: Response Compression**
All HTTP responses shall be compressed using gzip via the `compression` middleware to reduce bandwidth usage.

**NFR-011: Parallel Data Fetching**
The automated quality analyzer shall fetch repository data (repo info, tree, commits, branches, tags, languages) in parallel using `Promise.all`. File contents shall be fetched in batches of 10 to avoid GitHub API rate limits.

**NFR-012: Database Indexing**
The database shall maintain indexes on frequently queried columns including: `projects.status`, `projects.created_by`, `srs_documents.project_id`, `srs_documents.status`, `assessments.project_id`, `assessments.type`, `tasks.project_id`, `tasks.status`, `tasks.division`, `tasks.assigned_to`, `activity_log.project_id`, `activity_log.user_id`, `activity_log.created_at`, `coaching_sessions.project_id`, `coaching_sessions.user_id`, `codey_conversations.user_id`, `codey_conversations.updated_at`, `codey_messages.conversation_id`, `codey_messages.created_at`, and `deployments.project_id`.

**NFR-013: Deployment Command Timeout**
Shell commands executed during deployment (git clone, npm install, build) shall have a 120-second timeout to prevent hung processes.

#### 3.2.3 Reliability Requirements

**NFR-014: Activity Audit Trail**
All significant system actions shall be logged to the `activity_log` table with project context, user context, action type, entity references, and timestamps. This provides a complete audit trail for compliance and debugging.

**NFR-015: Error Handling Hierarchy**
The system shall implement a three-tier error handling hierarchy:
1. **Operational errors** (AppError instances with `isOperational: true`) shall return the error message, status code, and error code to the client.
2. **Known middleware errors** (entity.too.large, LIMIT_FILE_SIZE, invalid file type) shall return appropriate HTTP status codes with descriptive messages.
3. **Unexpected errors** shall be logged with full details via the Pino logger and return a generic HTTP 500 "Internal server error" response to the client.

**NFR-016: Structured Logging**
The system shall use Pino for structured JSON logging. Console.log shall never be used in production code. Log levels shall include info, debug, error, and fatal.

**NFR-017: Database Initialization Resilience**
Database initialization shall be idempotent. Schema creation, migrations, and admin user setup shall be safe to re-run without data loss. The system shall use `CREATE TABLE IF NOT EXISTS`, `ADD COLUMN IF NOT EXISTS`, and `ADD VALUE IF NOT EXISTS` patterns.

**NFR-018: Graceful Degradation**
If the Anthropic Claude API is unavailable or unconfigured, the Codey AI coach shall fall back to OpenAI, then to keyword-based responses, rather than failing entirely.

#### 3.2.4 Usability Requirements

**NFR-019: Responsive SPA**
The frontend shall be a responsive single-page application using React 18 with HashRouter for client-side routing. The application shall work in modern browsers supporting ES6+.

**NFR-020: Onboarding Flow**
New users shall be guided through an adaptive onboarding experience powered by Codey. The system shall track onboarding completion status and not re-show the flow to users who have completed it.

**NFR-021: Toast Notifications**
The frontend shall display toast notifications for success, error, and informational events. The notification bell in the header shall show the user's activity feed.

**NFR-022: Markdown Rendering**
Knowledge base entries, SRS documents, and coaching notes shall render markdown content to HTML using the Marked library for rich formatting display.

**NFR-023: Cache Busting**
Frontend JavaScript and CSS assets shall use versioned query parameters (`?v=N`) on script and style tags in `index.html` to ensure users receive updated assets after deployments.

### 3.3 External Interface Requirements

#### 3.3.1 GitHub REST API v3

**EI-001: Authentication**
All GitHub API requests shall use personal access tokens via the `Authorization: token <PAT>` header with `Accept: application/vnd.github.v3+json` and `User-Agent: CodeyBee-App`.

**EI-002: User Profile**
The system shall fetch GitHub user profiles from `GET https://api.github.com/user` for account connection and token-based login.

**EI-003: User Email**
The system shall fetch the primary email address from `GET https://api.github.com/user/emails` when the profile email is private.

**EI-004: Repository Data**
The system shall fetch repository metadata, file trees, recent commits (up to 10), branches, tags, and programming languages from the GitHub API for quality analysis.

**EI-005: File Content**
The system shall fetch individual file contents from the GitHub API for deep content analysis (README quality scoring, secret detection, CI stage identification, linter rule detection).

**EI-006: Webhooks**
The system shall receive GitHub push webhook events at `POST /webhook/github`. Payloads shall be verified via HMAC SHA-256 using the `x-hub-signature-256` header.

#### 3.3.2 Anthropic Claude API

**EI-007: Messages Endpoint**
The system shall send chat requests to `POST https://api.anthropic.com/v1/messages` with the following headers: `Content-Type: application/json`, `x-api-key: <API_KEY>`, `anthropic-version: 2023-06-01`.

**EI-008: Request Format**
Each request shall include: model (`claude-sonnet-4-20250514`), max_tokens (4096), system prompt (string), and messages (array of `{role, content}` objects).

**EI-009: Response Parsing**
The system shall parse Claude API responses by extracting the text content from the first content block of type "text" in the response's `content` array.

**EI-010: Timeout and Error Handling**
Claude API requests shall have a 60-second timeout. Timeouts shall destroy the request and reject with a timeout error. Non-200 status codes shall be rejected with the response body included in the error message.

#### 3.3.3 PostgreSQL Database

**EI-011: Connection Configuration**
The database connection shall be configured via environment variables: `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`. The connection pool shall support up to 20 concurrent connections.

**EI-012: UUID Generation**
The database shall use the `uuid-ossp` extension for UUID v4 primary key generation via `uuid_generate_v4()`.

**EI-013: Automatic Timestamps**
All tables with `updated_at` columns shall have `BEFORE UPDATE` triggers that automatically set `updated_at = NOW()` on every update.

#### 3.3.4 File System

**EI-014: Upload Directory**
File uploads shall be stored in the directory specified by the `UPLOAD_DIR` environment variable (default: `./uploads`). Knowledge base files shall be stored in a `knowledge/` subdirectory.

**EI-015: Repository Directory**
Git scaffold repositories shall be stored in the directory specified by the `GIT_REPOS_DIR` environment variable (default: `./repos`).

**EI-016: Deployment Directories**
Deployed projects shall be cloned into a `deploys/` directory relative to the server root. Public-facing symlinks shall be created in `public/sites/` pointing to the appropriate build output directory.

---

## 4. Appendices

### Appendix A: Belt System Thresholds

The automated quality grading system uses the following belt thresholds, calculated from weighted check scores:

| Belt | Score Range | Title | Description | Color |
|------|-------------|-------|-------------|-------|
| Black Belt | 80 - 100 | Master | Exemplary repository with comprehensive quality practices | #e6edf3 |
| Brown Belt | 60 - 79 | Expert | Strong practices with room for refinement | #a0522d |
| Green Belt | 40 - 59 | Practitioner | Good foundation with several areas to improve | #3fb950 |
| Yellow Belt | 20 - 39 | Apprentice | Basic setup present, many improvements needed | #d29922 |
| White Belt | 0 - 19 | Beginner | Starting out, fundamental practices missing | #8b949e |

**Score Calculation:**

```
percentage = (earned_weight / max_weight) * 100
```

Where `earned_weight` is the sum of weights for all passing checks, and `max_weight` is the sum of all check weights (total: 80).

### Appendix B: Assessment Template Types

CodeyBee supports 8 manual assessment types plus 1 automated type:

| Type Enum Value | Display Name | Purpose |
|----------------|-------------|---------|
| `code_quality` | Code Quality | Evaluates code readability, maintainability, DRY principles, naming conventions, and technical debt |
| `security` | Security | Assesses authentication, authorization, input validation, secret management, and vulnerability exposure |
| `performance` | Performance | Reviews response times, database query efficiency, caching strategies, and resource utilization |
| `architecture` | Architecture | Evaluates system design, separation of concerns, dependency management, and scalability patterns |
| `compliance` | Compliance | Checks adherence to coding standards, regulatory requirements, and organizational policies |
| `readiness` | Readiness | Assesses deployment readiness including CI/CD, monitoring, documentation, and rollback capability |
| `ai_readiness` | AI Readiness | Evaluates the project's preparedness for AI integration, data quality, and model serving infrastructure |
| `ai_evaluation` | AI Evaluation | Reviews AI-generated code quality, prompt engineering practices, and AI-assisted workflow effectiveness |
| `automated` | Automated (Belt) | System-generated assessment from the 27 automated quality checks and belt grading |

Each manual assessment stores:
- **Criteria:** JSONB array of weighted scoring items
- **Findings:** JSONB array of observations and evidence
- **Recommendations:** JSONB array of improvement suggestions
- **Blockers:** JSONB array of critical issues preventing approval

### Appendix C: Database Schema

The CodeyBee database consists of 15 tables and 8 custom enum types:

#### Enum Types

| Enum | Values |
|------|--------|
| `user_role` | admin, lead, developer, reviewer, viewer |
| `division_type` | frontend, backend, deployment, fullstack, qa |
| `project_status` | draft, planning, active, review, completed, archived |
| `srs_status` | draft, in_review, approved, revision_needed, final |
| `task_status` | backlog, todo, in_progress, in_review, done, blocked |
| `assessment_type` | code_quality, security, performance, architecture, compliance, readiness, automated |
| `knowledge_category` | skill, rule, guideline, template, reference, coaching |
| `coaching_status` | scheduled, in_progress, completed, action_required |

#### Tables

| # | Table | Primary Key | Description | Key Columns |
|---|-------|-------------|-------------|-------------|
| 1 | `users` | UUID | User accounts and profiles | email (unique), password_hash, role, division, github_id (unique), onboarding_completed |
| 2 | `projects` | UUID | Software projects | name, slug (unique), client_name, status, repository_url, tech_stack (JSONB), created_by (FK) |
| 3 | `project_members` | UUID | Project-user membership (M:N) | project_id (FK), user_id (FK), role, UNIQUE(project_id, user_id) |
| 4 | `srs_documents` | UUID | IEEE 830 SRS documents | project_id (FK), title, version, status, 15 section columns, approved_by (FK), approved_at |
| 5 | `srs_revisions` | UUID | SRS version history | srs_id (FK), version, changes, changed_by (FK), snapshot (JSONB) |
| 6 | `assessments` | UUID | Quality assessments | project_id (FK), type, criteria (JSONB), overall_score, findings/recommendations/blockers (JSONB) |
| 7 | `knowledge_files` | UUID | Knowledge base entries | project_id (FK), filename, content (TEXT), category, tags (JSONB), uploaded_by (FK) |
| 8 | `tasks` | UUID | Project tasks | project_id (FK), title, division, status, priority (1-5), assigned_to (FK), parent_task_id (FK), depends_on (UUID[]), due_date |
| 9 | `task_comments` | UUID | Task discussion comments | task_id (FK), user_id (FK), content, attachments (JSONB) |
| 10 | `coaching_sessions` | UUID | Coaching sessions | project_id (FK), user_id (FK), coach_id (FK), status, action_items (JSONB), division, session_date |
| 11 | `activity_log` | UUID | Audit trail | project_id (FK), user_id (FK), action, entity_type, entity_id, details (JSONB), ip_address (INET) |
| 12 | `git_repositories` | UUID | Scaffold repositories | project_id (FK), name, path, status, structure (JSONB), generated_at |
| 13 | `settings` | TEXT (key) | Key-value configuration | key (PK), value, updated_at |
| 14 | `codey_conversations` | UUID | AI chat conversations | user_id (FK), project_id (FK), title |
| 15 | `codey_messages` | UUID | AI chat messages | conversation_id (FK), role, content |
| 16 | `deployments` | UUID | Deployment records | project_id (FK), status, deploy_path, deploy_url, log (TEXT), completed_at |

#### Indexes (20+)

All foreign key columns and frequently filtered columns are indexed:
`idx_projects_status`, `idx_projects_created_by`, `idx_srs_project`, `idx_srs_status`, `idx_assessments_project`, `idx_assessments_type`, `idx_knowledge_project`, `idx_knowledge_category`, `idx_tasks_project`, `idx_tasks_status`, `idx_tasks_division`, `idx_tasks_assigned`, `idx_activity_project`, `idx_activity_user`, `idx_activity_created`, `idx_coaching_project`, `idx_coaching_user`, `idx_codey_conv_user`, `idx_codey_conv_updated`, `idx_codey_msg_conv`, `idx_codey_msg_created`, `idx_deployments_project`

#### Triggers

All tables with `updated_at` columns use the `update_updated_at()` trigger function to automatically set the timestamp on updates: `trg_users_updated`, `trg_projects_updated`, `trg_srs_updated`, `trg_assessments_updated`, `trg_knowledge_updated`, `trg_tasks_updated`, `trg_coaching_updated`, `trg_codey_conv_updated`.

### Appendix D: API Endpoint Catalog

All endpoints are prefixed with `/api` and require JWT authentication unless noted otherwise.

#### Authentication (`/api/auth`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | No | Create a new user account |
| POST | `/auth/login` | No | Authenticate and receive JWT |
| POST | `/auth/github/connect` | Yes | Connect GitHub account via PAT |
| POST | `/auth/github/login` | No | Login with GitHub token |
| GET | `/auth/me` | Yes | Get current user profile |
| PUT | `/auth/profile` | Yes | Update user profile |
| POST | `/auth/onboarding/complete` | Yes | Mark onboarding as complete |

#### Users (`/api/users`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/users` | Yes | List all users |
| GET | `/users/dashboard` | Yes | Get dashboard data |
| GET | `/users/notifications` | Yes | Get user notifications |

#### Projects (`/api/projects`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/projects` | Yes | List all projects |
| GET | `/projects/clients` | Yes | List all client names |
| POST | `/projects` | Yes | Create a new project |
| GET | `/projects/:id` | Yes | Get project details |
| PUT | `/projects/:id` | Yes | Update a project |
| POST | `/projects/:id/members` | Yes | Add a team member |
| GET | `/projects/:id/activity` | Yes | Get project activity log |

#### SRS Documents (`/api/srs`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/srs/project/:projectId` | Yes | List SRS documents for a project |
| POST | `/srs` | Yes | Create a new SRS document |
| GET | `/srs/:id` | Yes | Get SRS document details |
| PUT | `/srs/:id` | Yes | Update an SRS document |
| GET | `/srs/:id/export` | Yes | Export SRS as PDF |

#### Assessments (`/api/assessments`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/assessments/templates` | Yes | Get assessment templates |
| GET | `/assessments/project/:projectId` | Yes | List assessments for a project |
| POST | `/assessments` | Yes | Create an assessment |
| GET | `/assessments/:id` | Yes | Get assessment details |
| PUT | `/assessments/:id` | Yes | Update an assessment |
| DELETE | `/assessments/:id` | Yes | Delete an assessment |
| GET | `/assessments/project/:projectId/summary` | Yes | Get project health summary |
| GET | `/assessments/project/:projectId/history` | Yes | Get assessment history |
| GET | `/assessments/:id/report` | Yes | Get detailed assessment report |
| GET | `/assessments/:id/export/pdf` | Yes | Export assessment as PDF |
| GET | `/assessments/compare/:id1/:id2` | Yes | Compare two assessments |

#### Automated Quality (`/api/quality`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/quality/analyze` | Yes | Run 27 automated quality checks |
| GET | `/quality/belts` | Yes | Get belt system definitions |
| GET | `/quality/project/:projectId/score` | Yes | Get quality score for a project |

#### Tasks (`/api/tasks`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/tasks/project/:projectId` | Yes | List tasks for a project |
| GET | `/tasks/project/:projectId/board` | Yes | Get Kanban board view |
| POST | `/tasks` | Yes | Create a task |
| GET | `/tasks/:id` | Yes | Get task details |
| PUT | `/tasks/:id` | Yes | Update a task |
| POST | `/tasks/:id/comments` | Yes | Add a comment to a task |
| GET | `/tasks/:id/comments` | Yes | Get comments for a task |

#### Knowledge Base (`/api/knowledge`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/knowledge/project/:projectId` | Yes | List knowledge files for a project |
| POST | `/knowledge/upload` | Yes | Upload a markdown file |
| POST | `/knowledge` | Yes | Create a knowledge entry |
| GET | `/knowledge/:id` | Yes | Get knowledge file details |
| PUT | `/knowledge/:id` | Yes | Update a knowledge entry |
| DELETE | `/knowledge/:id` | Yes | Delete a knowledge entry |

#### Coaching (`/api/coaching`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/coaching/project/:projectId` | Yes | List coaching sessions |
| POST | `/coaching` | Yes | Create a coaching session |
| GET | `/coaching/:id` | Yes | Get session details |
| PUT | `/coaching/:id` | Yes | Update a coaching session |

#### Codey AI (`/api/codey`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/codey/settings` | Yes | Get AI configuration |
| POST | `/codey/settings` | Yes | Update AI API key settings |
| GET | `/codey/status` | Yes | Check if AI is configured |
| GET | `/codey/conversations` | Yes | List user conversations |
| POST | `/codey/conversations` | Yes | Create a new conversation |
| GET | `/codey/conversations/:id/messages` | Yes | Get conversation messages |
| DELETE | `/codey/conversations/:id` | Yes | Delete a conversation |
| POST | `/codey/chat` | Yes | Send a message to Codey AI |

#### GitHub Integration (`/api/github`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/github/connect` | Yes | Connect a GitHub repository |
| POST | `/github/analyze` | Yes | Analyze repository structure |
| POST | `/github/auto-assess` | Yes | Generate auto-scored assessments |

#### Deployment (`/api/deploy`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/deploy` | Yes | Deploy a project |
| POST | `/deploy/:projectId/pull` | Yes | Pull latest and redeploy |
| POST | `/deploy/:projectId/rollback` | Yes | Rollback to previous state |
| POST | `/deploy/:projectId/undeploy` | Yes | Remove deployment |
| GET | `/deploy/:projectId/status` | Yes | Get deployment status |

#### Git Scaffolding (`/api/git`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/git/generate` | Yes | Generate a project scaffold |
| GET | `/git/project/:projectId` | Yes | Get scaffold for a project |
| GET | `/git/:id/download` | Yes | Download scaffold as ZIP |

#### Webhooks

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/webhook/github` | HMAC | GitHub push webhook (HMAC SHA-256 verified) |

#### Health

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/health` | No | Health check with database connectivity |

---

*End of Software Requirements Specification*
