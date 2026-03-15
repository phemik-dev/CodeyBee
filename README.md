# CodeyBee

**Build Better Code, Together** | by [AI BizHive](https://aibizhive.com)

CodeyBee is a code quality and project governance platform that helps teams build enterprise-grade software through structured assessment, requirements management, and AI-powered analysis.

## Core Features

- **Quality Assessments** — 8 assessment types (Code Quality, Security, Performance, Architecture, Compliance, Readiness, AI Readiness, AI Evaluation) with weighted scoring, actionable guidance, and severity-tracked findings
- **GitHub Integration** — Connect a repository, auto-analyze structure and dependencies, generate pre-scored assessments with evidence
- **SRS Documents** — IEEE 830 compliant requirements editor with version control and revision history
- **Task Management** — Cross-division Kanban (Frontend, Backend, QA, Deployment, Fullstack) with async communication
- **Knowledge Base** — Shared rules, guidelines, templates, and standards
- **Coaching** — Structured sessions using GROW model and SBI feedback frameworks
- **Codey AI Coach** — Contextual guidance across all modules
- **Git Scaffolding** — Generate project repositories with CI/CD templates and documentation

## Tech Stack

- **Backend:** Node.js, Express 5, PostgreSQL
- **Frontend:** React 18 (SPA), Vanilla CSS
- **Auth:** JWT with bcrypt
- **Testing:** Jest + Supertest (39 integration tests)

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL 16+

### Setup

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your database credentials

# Initialize database
psql -U your_user -d your_db -f server/db/schema.sql

# Start development server
node server/index.js

# Run tests
npm test
```

### Docker

```bash
docker-compose up -d
```

## Project Structure

```
server/
  routes/        # API route handlers
  services/      # GitHub integration, repo analyzer
  middleware/     # Auth, validation
  db/            # Schema, connection pool
tests/           # Integration tests (Jest + Supertest)
public/
  js/            # React SPA
  css/           # Styles
  vendor/        # CDN libraries
research/        # Strategic analysis, technical audit
```

## API Endpoints

| Route | Description |
|-------|-------------|
| `POST /api/auth/register` | Create account |
| `POST /api/auth/login` | Authenticate |
| `GET /api/projects` | List projects |
| `POST /api/github/connect` | Connect GitHub repo |
| `POST /api/github/analyze` | Analyze connected repo |
| `POST /api/github/auto-assess` | Create auto-assessments |
| `GET /api/assessments/templates` | Get assessment templates |
| `GET /api/assessments/project/:id/summary` | Project health summary |
| `GET /api/assessments/:id/report` | Assessment report with guidance |

## Tests

```bash
npm test              # Run all tests
npm run test:verbose  # Run with detailed output
npm run lint          # Lint server code
```

## License

Proprietary — AI BizHive
