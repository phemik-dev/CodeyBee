# CodeyBee Development Rules

These rules are non-negotiable. They exist because CodeyBee scored 37% on its own quality assessment and had to be refactored three times to reach acceptable levels. Nobody should repeat this process.

## The Core Rule

**Write code that passes CodeyBee's own assessments.** If the code you're writing wouldn't score 70%+ on CodeyBee's quality, security, and architecture assessments, don't ship it.

## Architecture Rules

1. **Route handlers are thin.** Routes handle HTTP: validation, calling services, returning responses. No database queries in route handlers. Use `server/services/`.
2. **Service layer for business logic.** Every domain has a service (`projectService.js`, `assessmentService.js`). Services own queries, calculations, and side effects.
3. **No file over 300 lines.** If a file exceeds this, split it before adding more code. The 3,000-line app.jsx and 900-line codey.js taught us this lesson.
4. **Use shared utilities.** `buildUpdateQuery()` exists in `server/utils/queryBuilder.js`. Custom errors exist in `server/utils/errors.js`. Use them instead of reimplementing.

## DRY Rules

5. **Check before writing.** Before writing a function, search the codebase for existing implementations. The `renderMarkdown()` was defined 3 times because nobody checked.
6. **Extract at 3 occurrences.** If a pattern appears 3+ times, extract it into a shared utility. Document it in `server/utils/`.
7. **Use `buildUpdateQuery`** for all dynamic UPDATE operations. Never hand-write the `updates[]` + `values[]` + `idx` pattern.

## Quality Rules

8. **Every endpoint needs tests.** Add integration tests in `tests/` for happy path and error cases. Run `npm test` before every commit.
9. **Lint must pass.** Run `npm run lint` with zero errors before committing. Warnings are tracked.
10. **Prettier must pass.** Run `npm run format:check`. No formatting debates.
11. **Use the logger.** `const logger = require('../utils/logger')`. Never `console.log`. Ever.
12. **Use custom errors.** `throw new NotFoundError('Project')` not `res.status(404).json(...)` inline. The centralized error handler formats the response.

## Security Rules

13. **Validate all inputs.** Every endpoint uses `express-validator`. Set length limits on every field.
14. **Check project membership.** Use `requireProjectMembership` middleware on all project-scoped routes.
15. **No secrets in code.** Use environment variables. The `.env.example` documents what's needed.
16. **Auth on downloads.** Never use `<a href>` for authenticated endpoints. Fetch with the token and trigger download via blob URL.

## Frontend Rules

17. **Components in separate files** (when we split the monolith). No appending to a single file for convenience.
18. **Bump cache version** in `index.html` after every JS/CSS change. The `?v=N` parameter on script/style tags.
19. **Transpile after editing.** Run `npx babel public/js/app.jsx --presets=@babel/preset-env,@babel/preset-react --out-file public/js/app.js` after every JSX change.

## Documentation Rules

20. **Update CHANGELOG.md** for every feature or fix.
21. **Update OpenAPI spec** (`docs/openapi.yml`) when adding/changing API endpoints.
22. **Database changes go through migrations.** Use `npm run migrate:create` then write up/down functions. Never `ALTER TABLE` ad-hoc.

## The Lesson That Created These Rules

CodeyBee was built to assess code quality. When assessed by its own tool, it scored:
- Code Quality: 37% → refactored to 77% (auto-scored)
- Security: 42% → refactored to 80% (auto-scored)
- Architecture: 44% → refactored to 73% (auto-scored)

The gap between knowing what good code looks like and writing good code is the core problem of AI-assisted development. These rules exist to close that gap by default, not by manual intervention.
