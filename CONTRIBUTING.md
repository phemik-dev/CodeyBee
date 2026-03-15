# Contributing to CodeyBee

## Development Setup

```bash
npm install
cp .env.example .env
# Edit .env with your database credentials
npm test          # Run tests
npm run lint      # Lint code
npm run format    # Format code with Prettier
```

## Code Standards

- **Architecture:** Business logic in services, not route handlers. Routes handle HTTP concerns only.
- **File size:** Max 300 lines per file. Split if larger.
- **Formatting:** Prettier enforced. Run `npm run format` before committing.
- **Linting:** ESLint with zero errors policy. Warnings tracked.
- **Testing:** Every new endpoint needs integration tests (happy path + error cases).
- **Logging:** Use the Pino logger (`require('../utils/logger')`), never `console.log`.
- **Errors:** Use AppError subclasses from `server/utils/errors.js`.
- **DRY:** Use `buildUpdateQuery` from `server/utils` for dynamic updates. Extract shared logic after 3 occurrences.

## Git Workflow

1. Create a feature branch from `main`
2. Write tests first (or alongside)
3. Run `npm test && npm run lint && npm run format:check` before pushing
4. Open a PR with description of changes
5. All checks must pass before merge
