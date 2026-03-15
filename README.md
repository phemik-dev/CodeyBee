# CodeyBee: Collaborative Code Quality Platform

**Build Better Code, Together** | Part of [AI BizHive](https://aibizhive.com)

CodeyBee is a code quality and project governance platform that helps teams build enterprise-grade software through structured assessment, requirements management, AI-powered analysis, automated quality checks, and one-click deployment.

---

## Features

### Authentication & Users
- Email/password registration and login with JWT tokens
- GitHub token authentication (connect your GitHub account)
- Multi-user with role-based access: Admin, Lead, Developer, Reviewer, Viewer
- Division assignments: Frontend, Backend, Fullstack, QA, Deployment
- User dashboard with notifications and activity feed

### Project Management
- Create and manage projects with team members
- Project statuses: Draft, Planning, Active, Review, Completed, Archived
- Client tracking and tech stack metadata
- Activity logging and audit trail for all project actions

### SRS Documents
- IEEE 830 / ISO/IEC/IEEE 29148 compliant requirements editor
- Structured sections: Introduction, Purpose, Scope, Functional/Non-Functional Requirements, Acceptance Criteria
- Version tracking with full revision history and snapshots
- Status workflow: Draft, In Review, Approved, Revision Needed, Final

### Quality Assessments
- **8 manual assessment templates:** Code Quality, Security, Performance, Architecture, Compliance, Readiness, AI Readiness, AI Evaluation
- Weighted scoring with criteria, findings, recommendations, and blockers
- Assessment comparison (side-by-side between two assessments)
- PDF report export with detailed guidance
- Project health summary and assessment history

### Automated Quality Checks (Belt Grading)
- **27 automated quality checks** with content-level analysis (ported from Git Sensei)
- 7 assessment categories: Foundation, Documentation, Code Health, Testing, Security, CI/CD, Community
- Martial arts-themed belt grading system (White Belt through Black Belt)
- Each check includes What, Why, and How-to-fix guidance
- Secret detection scanning across repository files

### Belt Grading System

| Belt | Score Range | Title | Description |
|------|-----------|-------|-------------|
| Black Belt | 80 - 100 | Master | Exemplary repository with comprehensive quality practices |
| Brown Belt | 60 - 79 | Expert | Strong practices with room for refinement |
| Green Belt | 40 - 59 | Practitioner | Good foundation with several areas to improve |
| Yellow Belt | 20 - 39 | Apprentice | Basic setup present, many improvements needed |
| White Belt | 0 - 19 | Beginner | Starting out, fundamental practices missing |

**Assessment Categories (27 checks across 7 categories):**

| Category | Checks | What It Assesses |
|----------|--------|-----------------|
| Foundation (5) | .gitignore, package manager, env template, code structure, lock file | Core project setup and dependency management |
| Documentation (6) | README exists, README quality, description, license, changelog, contributing | Project discoverability and onboarding |
| Code Health (5) | Linter config, editorconfig, file hygiene, commit quality, no large files | Code consistency and repo cleanliness |
| Testing (3) | Test suite, tests in CI, type checking | Automated verification and type safety |
| Security (3) | No secrets, security policy, dependency audit | Vulnerability prevention and disclosure |
| CI/CD (3) | CI config, Docker, branch strategy | Build automation and deployment readiness |
| Community (5) | Issues enabled, recent activity, releases, PR templates, topics | Project health signals and contributor experience |

### Codey AI Coach
- Claude-powered AI assistant (using Claude Sonnet 4) for contextual coding guidance
- Conversation persistence with full message history
- Per-project and general conversations
- Configurable API key storage via admin settings
- Fallback support for OpenAI models

### Task Management
- Kanban board with statuses: Backlog, Todo, In Progress, In Review, Done, Blocked
- Cross-division task assignment (Frontend, Backend, QA, Deployment, Fullstack)
- Task priorities (1-5), due dates, parent tasks, and dependencies
- Task comments for async team communication

### Knowledge Base
- Upload and manage markdown documents with categories
- Categories: Skill, Rule, Guideline, Template, Reference, Coaching
- Tag-based organization with full-text content search
- Markdown rendering for rich document viewing

### Coaching Sessions
- Structured coaching sessions using GROW model and SBI feedback frameworks
- Action items tracking with JSONB storage
- Division-specific coaching assignments
- Status workflow: Scheduled, In Progress, Completed, Action Required

### Deployment System
- One-click deployment with automatic project type detection
- Supported project types: Node.js, PHP (Laravel/Composer), Python
- Dependency installation and build step execution
- GitHub webhook auto-deploy on push (HMAC-verified)
- Rollback support to previous deployment state
- Undeploy capability with full cleanup
- Deployment status tracking and logs

### GitHub Integration
- Connect repositories via GitHub personal access token
- Automated repository structure analysis
- Auto-generate pre-scored assessments with evidence from repo content
- Webhook endpoint for push-triggered auto-deployment

### Git Scaffolding
- Generate project repositories with CI/CD templates and documentation
- Download generated scaffolds as archives
- Per-project repository tracking

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Runtime** | Node.js 18+ |
| **Framework** | Express 5 |
| **Database** | PostgreSQL 14+ |
| **Frontend** | React 18 (UMD/SPA), Vanilla CSS |
| **Auth** | JWT (jsonwebtoken) + bcryptjs |
| **AI** | Claude API (Anthropic) with OpenAI fallback |
| **Testing** | Jest 30 + Supertest |
| **Security** | Helmet, CORS, express-rate-limit, express-validator |
| **Other** | PDFKit (reports), Archiver (downloads), Marked (markdown), simple-git |

---

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+

### Setup

```bash
# Clone the repository
git clone https://github.com/phemik-dev/CodeyBee.git
cd CodeyBee

# Install dependencies
npm install

# Configure environment
cp .env.example .env
```

Edit `.env` with your settings:

```env
NODE_ENV=development
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_NAME=codeybee_db
DB_USER=codeybee
DB_PASSWORD=your_secure_password_here
JWT_SECRET=generate_a_random_64_char_string
JWT_EXPIRES_IN=24h
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760
GIT_REPOS_DIR=./repos

# Optional: enables Codey AI coach
ANTHROPIC_API_KEY=your_anthropic_api_key
ANTHROPIC_MODEL=claude-sonnet-4-20250514
```

```bash
# Initialize the database (auto-runs on first start, or manually):
psql -U your_user -d codeybee_db -f server/db/schema.sql

# Start the server
node server/index.js

# Or use Docker
docker-compose up -d
```

### Default Admin Account

- **Email:** `admin@aibizhive.com`
- **Password:** Set the `ADMIN_PASSWORD` environment variable before first run. Default: `ChangeMe!2024`

> Change this password immediately in production.

---

## API Reference

All endpoints are prefixed with `/api` unless noted otherwise. Most require JWT authentication via `Authorization: Bearer <token>`.

### Auth (`/api/auth`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/auth/register` | Create a new account |
| `POST` | `/auth/login` | Authenticate and receive JWT |
| `POST` | `/auth/github/connect` | Connect GitHub account via token |
| `POST` | `/auth/github/login` | Login with GitHub token |
| `GET` | `/auth/me` | Get current user profile |
| `PUT` | `/auth/profile` | Update user profile |
| `POST` | `/auth/onboarding/complete` | Mark onboarding as complete |

### Users (`/api/users`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/users` | List all users |
| `GET` | `/users/dashboard` | Get dashboard data for current user |
| `GET` | `/users/notifications` | Get user notifications |

### Projects (`/api/projects`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/projects` | List all projects |
| `GET` | `/projects/clients` | List all clients |
| `POST` | `/projects` | Create a new project |
| `GET` | `/projects/:id` | Get project details |
| `PUT` | `/projects/:id` | Update a project |
| `POST` | `/projects/:id/members` | Add a team member |
| `GET` | `/projects/:id/activity` | Get project activity log |

### SRS Documents (`/api/srs`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/srs/project/:projectId` | List SRS documents for a project |
| `POST` | `/srs` | Create a new SRS document |
| `GET` | `/srs/:id` | Get SRS document details |
| `PUT` | `/srs/:id` | Update an SRS document |
| `GET` | `/srs/:id/export` | Export SRS as PDF |

### Assessments (`/api/assessments`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/assessments/templates` | Get assessment templates |
| `GET` | `/assessments/project/:projectId` | List assessments for a project |
| `POST` | `/assessments` | Create an assessment |
| `GET` | `/assessments/:id` | Get assessment details |
| `PUT` | `/assessments/:id` | Update an assessment |
| `DELETE` | `/assessments/:id` | Delete an assessment |
| `GET` | `/assessments/project/:projectId/summary` | Get project health summary |
| `GET` | `/assessments/project/:projectId/history` | Get assessment history |
| `GET` | `/assessments/:id/report` | Get detailed assessment report |
| `GET` | `/assessments/:id/export/pdf` | Export assessment as PDF |
| `GET` | `/assessments/compare/:id1/:id2` | Compare two assessments |

### Automated Quality (`/api/quality`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/quality/analyze` | Run 27 automated quality checks on a repo |
| `GET` | `/quality/belts` | Get belt system definitions |
| `GET` | `/quality/project/:projectId/score` | Get quality score for a project |

### Tasks (`/api/tasks`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/tasks/project/:projectId` | List tasks for a project |
| `GET` | `/tasks/project/:projectId/board` | Get Kanban board view |
| `POST` | `/tasks` | Create a task |
| `GET` | `/tasks/:id` | Get task details |
| `PUT` | `/tasks/:id` | Update a task |
| `POST` | `/tasks/:id/comments` | Add a comment to a task |
| `GET` | `/tasks/:id/comments` | Get comments for a task |

### Knowledge Base (`/api/knowledge`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/knowledge/project/:projectId` | List knowledge files for a project |
| `POST` | `/knowledge/upload` | Upload a markdown file |
| `POST` | `/knowledge` | Create a knowledge entry |
| `GET` | `/knowledge/:id` | Get knowledge file details |
| `PUT` | `/knowledge/:id` | Update a knowledge entry |
| `DELETE` | `/knowledge/:id` | Delete a knowledge entry |

### Coaching (`/api/coaching`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/coaching/project/:projectId` | List coaching sessions |
| `POST` | `/coaching` | Create a coaching session |
| `GET` | `/coaching/:id` | Get session details |
| `PUT` | `/coaching/:id` | Update a coaching session |

### Codey AI (`/api/codey`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/codey/settings` | Get AI configuration |
| `POST` | `/codey/settings` | Update AI API key settings |
| `GET` | `/codey/status` | Check if AI is configured |
| `GET` | `/codey/conversations` | List user conversations |
| `POST` | `/codey/conversations` | Create a new conversation |
| `GET` | `/codey/conversations/:id/messages` | Get conversation messages |
| `DELETE` | `/codey/conversations/:id` | Delete a conversation |
| `POST` | `/codey/chat` | Send a message to Codey AI |

### GitHub Integration (`/api/github`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/github/connect` | Connect a GitHub repository |
| `POST` | `/github/analyze` | Analyze connected repository structure |
| `POST` | `/github/auto-assess` | Generate auto-scored assessments |

### Deployment (`/api/deploy`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/deploy` | Deploy a project |
| `POST` | `/deploy/:projectId/pull` | Pull latest and redeploy |
| `POST` | `/deploy/:projectId/rollback` | Rollback to previous state |
| `POST` | `/deploy/:projectId/undeploy` | Remove deployment |
| `GET` | `/deploy/:projectId/status` | Get deployment status |

### Git Scaffolding (`/api/git`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/git/generate` | Generate a project scaffold |
| `GET` | `/git/project/:projectId` | Get scaffold for a project |
| `GET` | `/git/:id/download` | Download scaffold as archive |

### Webhooks

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/webhook/github` | GitHub push webhook (HMAC-verified, no auth) |

### Health

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Health check with database connectivity |

---

## Project Structure

```
CodeyBee/
  server/
    index.js              # Express app, middleware, webhook handler
    db/
      index.js            # PostgreSQL connection pool
      schema.sql          # Full database schema with migrations
    routes/
      auth.js             # Authentication & GitHub token auth
      projects.js         # Project CRUD & team management
      srs.js              # SRS document management
      assessments.js      # Manual assessments & reports
      quality.js          # Automated quality checks & belt grading
      tasks.js            # Task management & Kanban
      knowledge.js        # Knowledge base & file uploads
      coaching.js         # Coaching sessions
      codey.js            # Codey AI chatbot
      github.js           # GitHub repo integration
      git.js              # Git scaffold generation
      deploy.js           # Deployment management
      users.js            # User management & dashboard
    services/
      claudeAgent.js      # Claude API client
      llm.js              # LLM abstraction (Anthropic + OpenAI)
      deployer.js         # Deployment engine with type detection
      github.js           # GitHub API service
      repoAnalyzer.js     # Repository structure analyzer
      qualityAnalyzer.js  # 27 automated quality checks engine
      pdfReport.js        # PDF report generator
    middleware/
      auth.js             # JWT authentication middleware
      validate.js         # Request validation middleware
  tests/
    setup.js              # Test environment setup
    helpers.js            # Test utilities
    auth.test.js          # Auth endpoint tests
    projects.test.js      # Projects endpoint tests
    tasks.test.js         # Tasks endpoint tests
    assessments.test.js   # Assessments endpoint tests
    health.test.js        # Health check tests
  public/
    index.html            # SPA entry point
    js/
      app.js              # Compiled React application
      app.jsx             # React source
    css/
      app.css             # Application styles
  research/               # Strategic analysis & technical audits
  .env.example            # Environment variable template
  .eslintrc.json          # ESLint configuration
  jest.config.js          # Jest test configuration
  Dockerfile              # Container build
  docker-compose.yml      # Docker Compose setup
  package.json            # Dependencies and scripts
```

---

## Testing

```bash
# Run all tests (5 test suites with integration tests)
npm test

# Run with detailed output
npm run test:verbose

# Lint server and test code
npm run lint
```

The test suite uses **Jest + Supertest** for HTTP-level integration testing across authentication, projects, tasks, assessments, and health check endpoints.

---

## License

Proprietary — AI BizHive
