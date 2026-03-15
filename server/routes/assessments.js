const express = require('express');
const logger = require('../utils/logger');
const { body, param } = require('express-validator');
const { query } = require('../db');
const { authenticate, requireProjectMembership } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = express.Router();

// Default assessment templates
const ASSESSMENT_TEMPLATES = {
  code_quality: {
    criteria: [
      {
        name: 'Code Standards',
        weight: 15,
        description: 'Adherence to coding standards and conventions',
        guidance: [
          'Configure ESLint with a strict shared config (e.g., eslint-config-airbnb or @typescript-eslint/recommended) and enforce it in CI with zero warnings policy',
          'Set up Prettier with a committed .prettierrc and a pre-commit hook (husky + lint-staged) so formatting is never debated in code review',
          'Adopt a written style guide document that covers project-specific conventions (import ordering, file structure, comment style) and link it in the contributing guide',
          'Enable editor-level integration (VS Code settings.json committed to repo) so every contributor gets auto-format on save',
          'Run eslint --report-unused-disable-directives to catch stale suppressions that mask real issues',
        ],
      },
      {
        name: 'Modularity',
        weight: 15,
        description: 'Code is modular, loosely coupled, and highly cohesive',
        guidance: [
          'Enforce a max file length of 300 lines (configurable via eslint max-lines rule); files exceeding this are candidates for splitting',
          'Measure afferent and efferent coupling per module; no module should have more than 7 direct dependents (fan-in) or depend on more than 7 others (fan-out)',
          'Each module should have a single public interface (index.ts barrel file) and hide internal implementation details behind it',
          'Use dependency injection for cross-cutting concerns (database, logger, config) rather than direct imports to enable testability',
          'Run a dependency graph visualizer (e.g., madge --circular) in CI and fail the build on circular dependencies',
        ],
      },
      {
        name: 'Error Handling',
        weight: 10,
        description: 'Comprehensive error handling and edge cases',
        guidance: [
          'Define a custom error hierarchy (AppError > ValidationError, NotFoundError, AuthorizationError) with consistent properties: statusCode, code, message, isOperational',
          'Implement a centralized error-handling middleware that catches all unhandled errors, logs structured context (request ID, user ID, stack trace), and returns safe client responses',
          'Use error boundaries in React (or equivalent) at route level and critical widget level; each boundary should render a user-friendly fallback and report to error tracking',
          'Never swallow errors silently; every catch block must either re-throw, log with context, or explicitly document why it is safe to ignore',
          'Configure an error tracking service (Sentry, Datadog) with source maps, release tracking, and alert rules for new/regressed errors',
        ],
      },
      {
        name: 'Testing Coverage',
        weight: 15,
        description: 'Unit, integration, and E2E test coverage',
        guidance: [
          'Set coverage thresholds by layer: business logic >= 90%, API routes >= 80%, UI components >= 70%; enforce via jest --coverageThreshold in CI',
          'Identify critical user paths (signup, payment, core workflow) and ensure each has at least one E2E test that runs on every deployment',
          'Maintain a testing pyramid: ~70% unit, ~20% integration, ~10% E2E; track the ratio quarterly and rebalance if integration tests balloon',
          'Use mutation testing (Stryker) on critical modules quarterly to validate that tests actually catch regressions, not just execute code',
          'Write tests for every bug fix (regression tests) before applying the fix, ensuring the same defect cannot recur',
        ],
      },
      {
        name: 'Documentation',
        weight: 10,
        description: 'Code comments, API docs, and README quality',
        guidance: [
          'Require JSDoc/TSDoc comments on all exported functions and types; enforce via eslint-plugin-jsdoc with requireDescription and requireParam rules',
          'Auto-generate API documentation from OpenAPI/Swagger specs; keep the spec as the single source of truth and validate it against implementation in CI',
          'Maintain a README with: project purpose, quick start (under 5 commands), architecture overview, contributing guide, and link to full docs',
          'Use Architecture Decision Records (ADRs) for significant technical choices; store in docs/adr/ with a numbered naming convention',
          'Add inline comments only for "why" (business rules, non-obvious trade-offs), never for "what" (the code should be self-explanatory)',
        ],
      },
      {
        name: 'DRY Principle',
        weight: 10,
        description: 'No unnecessary code duplication',
        guidance: [
          'Run jscpd (copy-paste detector) in CI with a threshold of 0% for blocks over 30 tokens; review flagged duplications during sprint retrospectives',
          'Extract shared logic into well-named utility functions only when the same pattern appears 3+ times (Rule of Three); premature abstraction is worse than duplication',
          'For UI components, create a shared component library with Storybook documentation; require a Storybook story for every shared component',
          'Distinguish between incidental duplication (code that looks similar but serves different domains) and true duplication (identical logic); only refactor the latter',
          'Use code generation (templates, scaffolding CLI) for boilerplate that must exist in multiple places (e.g., CRUD routes, migration files) rather than manually duplicating',
        ],
      },
      {
        name: 'Naming Conventions',
        weight: 10,
        description: 'Clear, meaningful variable and function names',
        guidance: [
          'Use consistent casing by context: camelCase for variables/functions, PascalCase for classes/components/types, UPPER_SNAKE_CASE for constants, kebab-case for file names',
          'Boolean variables should read as assertions: isActive, hasPermission, canEdit, shouldRetry; avoid negated names like isNotReady',
          'Functions should start with a verb describing their action: getUserById, calculateTotal, validateInput, renderDashboard, handleSubmit',
          'Avoid abbreviations and single-letter names outside of tiny scopes (loop indices, lambda params); searchability matters more than keystroke savings',
          'Domain terms should be used consistently across the entire codebase; maintain a project glossary mapping business terms to code identifiers',
        ],
      },
      {
        name: 'Complexity',
        weight: 15,
        description: 'Cyclomatic complexity within acceptable bounds',
        guidance: [
          'Enforce max cyclomatic complexity of 10 per function via ESLint complexity rule; functions exceeding 15 must be refactored before merge',
          'Track cognitive complexity (SonarQube metric) in addition to cyclomatic complexity; it better captures human readability concerns like nested conditions',
          'Refactor deep nesting (> 3 levels) using early returns (guard clauses), extraction of helper functions, or strategy/command patterns',
          'Set up a code complexity dashboard (SonarQube, CodeClimate) and review the top 10 most complex functions monthly during tech debt review',
          'When a function requires more than 4 parameters, refactor to use an options/config object; this reduces combinatorial complexity and improves readability',
        ],
      },
    ],
  },
  security: {
    criteria: [
      {
        name: 'Input Validation',
        weight: 15,
        description: 'All inputs sanitized and validated',
        guidance: [
          'OWASP A03 (Injection): Validate all inputs server-side using a schema library (Joi, Zod, express-validator); never trust client-side validation alone',
          'Implement allowlist validation for enumerated fields (status, type, role); use regex patterns for structured fields (email, phone, UUID)',
          'Set strict Content-Type checking on all endpoints; reject requests with unexpected content types to prevent content-type confusion attacks',
          'Apply input length limits on every field: strings (max characters), arrays (max items), nested objects (max depth of 4); reject oversized payloads at the middleware level',
          'Use parameterized queries exclusively for database operations; audit codebase for any string concatenation in SQL and flag as critical',
        ],
      },
      {
        name: 'Authentication',
        weight: 15,
        description: 'Robust auth mechanisms with MFA support',
        guidance: [
          'OWASP A07 (Identification and Authentication Failures): Enforce minimum password complexity (12+ chars, mixed case, numbers); use bcrypt/scrypt/argon2 with cost factor >= 12',
          'Implement MFA using TOTP (Google Authenticator compatible) for all admin accounts and offer it for standard users; store recovery codes hashed',
          'Use short-lived JWTs (15 min access token) with secure httpOnly refresh tokens (7 day max); implement token rotation on every refresh',
          'Set up account lockout after 5 failed attempts with exponential backoff (1min, 5min, 15min, 1hr); notify user via email on lockout',
          'Implement session invalidation on password change, role change, and explicit logout; maintain a token denylist in Redis for immediate revocation',
        ],
      },
      {
        name: 'Authorization',
        weight: 15,
        description: 'Proper RBAC and least privilege',
        guidance: [
          'OWASP A01 (Broken Access Control): Implement RBAC with roles defined in a central policy file; every route must have an explicit authorization check',
          'Enforce object-level authorization on every data access endpoint; verify the requesting user has permission to access the specific resource, not just the resource type',
          'Deny by default: all routes should require authentication unless explicitly marked as public in a whitelist',
          'Implement IDOR (Insecure Direct Object Reference) protection by validating resource ownership in middleware before any data operation',
          'Audit authorization rules quarterly; generate a matrix of roles vs. endpoints and review with security team for privilege creep',
        ],
      },
      {
        name: 'Data Protection',
        weight: 15,
        description: 'Encryption at rest and in transit',
        guidance: [
          'OWASP A02 (Cryptographic Failures): Enforce TLS 1.2+ on all connections; configure HSTS headers with max-age >= 31536000 and includeSubDomains',
          'Encrypt sensitive data at rest using AES-256-GCM; manage keys via a dedicated KMS (AWS KMS, HashiCorp Vault); rotate encryption keys annually',
          'Classify all data fields as public, internal, confidential, or restricted; apply encryption and access controls proportional to classification',
          'Never log sensitive data (passwords, tokens, PII, card numbers); implement a structured logging filter that redacts fields matching sensitive patterns',
          'Implement field-level encryption for PII fields in the database so that database access alone cannot expose personal data without application-level decryption keys',
        ],
      },
      {
        name: 'OWASP Top 10',
        weight: 15,
        description: 'Protection against OWASP Top 10 vulnerabilities',
        guidance: [
          'A04 (Insecure Design): Conduct threat modeling (STRIDE) for every major feature before development; document threats and mitigations in design docs',
          'A05 (Security Misconfiguration): Automate security configuration checks using tools like ScoutSuite or Prowler for cloud, and helmet.js for Express headers',
          'A06 (Vulnerable Components): Run npm audit and Snyk in CI; block merges with critical/high vulnerabilities; set up automated PR creation for dependency updates',
          'A08 (Software and Data Integrity): Pin all dependency versions with a lockfile; verify package integrity via checksums; use signed commits for release branches',
          'A09 (Security Logging Failures): Log authentication events, access control failures, input validation failures, and application errors in a structured format with correlation IDs',
        ],
      },
      {
        name: 'Dependency Security',
        weight: 10,
        description: 'No known vulnerable dependencies',
        guidance: [
          'Run npm audit --production in CI and fail builds on critical or high severity vulnerabilities; maintain an explicit allowlist for known false positives with expiry dates',
          'Enable Dependabot or Renovate with auto-merge for patch updates and auto-PR for minor/major updates; review dependency PRs within 48 hours',
          'Audit transitive dependencies quarterly; use npm ls --all to identify deep dependency chains that introduce risk',
          'Maintain a Software Bill of Materials (SBOM) generated via cyclonedx-npm; store with each release for incident response and compliance',
        ],
      },
      {
        name: 'Logging & Monitoring',
        weight: 15,
        description: 'Security events logged and monitored',
        guidance: [
          'OWASP A09: Log all security-relevant events (login, logout, failed auth, privilege escalation, data export) with timestamp, user ID, IP, action, and outcome',
          'Ship logs to a centralized SIEM (Datadog, Splunk, ELK) with retention >= 90 days for operational and >= 1 year for compliance',
          'Configure real-time alerts for: brute-force patterns (>10 failed logins/min), privilege escalation attempts, unusual data export volumes, and new admin account creation',
          'Implement request correlation IDs (X-Request-ID) propagated through all services and logged on every event for end-to-end tracing during incident response',
          'Conduct log review drills quarterly: simulate an incident and verify the team can reconstruct the attack timeline from logs within 30 minutes',
        ],
      },
    ],
  },
  performance: {
    criteria: [
      {
        name: 'Response Time',
        weight: 20,
        description: 'API response time under load',
        guidance: [
          'Set SLA targets by endpoint tier: critical paths (auth, checkout) < 200ms p95, standard CRUD < 500ms p95, reports/exports < 2s p95',
          'Run load tests with k6 or Artillery on every release candidate; test at 2x expected peak traffic with gradual ramp-up over 10 minutes',
          'Profile slow endpoints using server-side tracing (OpenTelemetry spans per middleware, DB query, external call) to identify the actual bottleneck before optimizing',
          'Implement request timeout middleware (30s default, 5s for real-time endpoints) to prevent slow requests from consuming worker threads indefinitely',
        ],
      },
      {
        name: 'Resource Usage',
        weight: 15,
        description: 'CPU and memory consumption',
        guidance: [
          'Set memory limits per container/process (e.g., --max-old-space-size=512 for Node.js); alert when usage exceeds 80% of the limit for 5+ minutes',
          'Profile memory usage under load with clinic.js or Chrome DevTools; identify and fix memory leaks by comparing heap snapshots before and after sustained traffic',
          'Monitor event loop lag (measured via perf_hooks); alert if lag exceeds 100ms as it indicates CPU saturation blocking async operations',
          'Use streaming (readable streams, chunked responses) for large data operations instead of buffering entire datasets in memory',
        ],
      },
      {
        name: 'Database Queries',
        weight: 20,
        description: 'Optimized queries, proper indexing',
        guidance: [
          'Log slow queries (> 100ms) with EXPLAIN ANALYZE output; review the slow query log weekly and optimize the top 5 worst offenders',
          'Ensure every WHERE clause, JOIN condition, and ORDER BY column has a supporting index; use pg_stat_user_indexes to identify unused indexes for removal',
          'Eliminate N+1 query patterns by using JOINs, batch loading, or DataLoader; detect N+1s by logging query count per request and alerting when count exceeds 10',
          'Use connection pooling (pgBouncer or built-in pool) with pool size tuned to (2 * CPU cores) + effective_spindle_count; monitor pool exhaustion events',
          'Implement query result pagination with cursor-based pagination for large datasets instead of OFFSET/LIMIT which degrades at high page numbers',
        ],
      },
      {
        name: 'Caching Strategy',
        weight: 15,
        description: 'Effective caching implementation',
        guidance: [
          'Implement a tiered caching strategy: in-memory LRU cache (node-cache) for hot config/reference data, Redis for session/computed data, CDN for static assets',
          'Set explicit TTLs for every cached item based on data volatility: reference data (1hr), user profile (5min), real-time data (no cache or 10s)',
          'Implement cache invalidation via write-through or event-driven invalidation (pub/sub on data changes) rather than relying solely on TTL expiry',
          'Add cache hit/miss metrics to monitoring dashboards; target > 80% hit rate for cacheable endpoints; investigate and fix any endpoint below 60%',
          'Use ETags and conditional requests (If-None-Match) for API responses to reduce bandwidth and allow client-side caching with server-validated freshness',
        ],
      },
      {
        name: 'Scalability',
        weight: 15,
        description: 'Horizontal and vertical scaling readiness',
        guidance: [
          'Ensure the application is stateless: no in-process sessions, no local file storage for user data; all shared state must live in external stores (Redis, S3, database)',
          'Configure auto-scaling rules based on CPU (scale at 70%) and request queue depth; test scaling by simulating traffic spikes and measuring time-to-scale',
          'Design for horizontal scaling from day one: use distributed locks (Redlock) instead of in-process mutexes, message queues for async work, and shared-nothing architecture',
          'Load test at 3x current peak to identify the first bottleneck that would break under growth; document the scaling ceiling and the remediation plan',
        ],
      },
      {
        name: 'Bundle Size',
        weight: 15,
        description: 'Frontend bundle optimization',
        guidance: [
          'Set a performance budget: initial JS bundle < 200KB gzipped, total page weight < 1MB; enforce via bundlesize or Lighthouse CI in the build pipeline',
          'Enable code splitting at route level (React.lazy/dynamic imports) and monitor chunk sizes; no single chunk should exceed 100KB gzipped',
          'Audit bundle contents with webpack-bundle-analyzer or source-map-explorer quarterly; identify and replace oversized dependencies (e.g., moment.js -> date-fns)',
          'Implement tree-shaking verification: import only what you need from libraries (named imports), mark package.json sideEffects: false where applicable',
          'Serve static assets from a CDN with immutable cache headers (Cache-Control: public, max-age=31536000, immutable) using content-hashed filenames for cache busting',
        ],
      },
    ],
  },
  architecture: {
    criteria: [
      {
        name: 'Design Patterns',
        weight: 15,
        description: 'Appropriate use of design patterns',
        guidance: [
          'Use Repository pattern to abstract data access from business logic; each domain entity should have a dedicated repository with a consistent interface (find, create, update, delete)',
          'Apply Strategy pattern for operations that vary by type (payment processors, notification channels, export formats) instead of switch/if-else chains',
          'Implement middleware/decorator pattern for cross-cutting concerns (logging, auth, validation, rate limiting) to keep route handlers focused on business logic',
          'Use Factory pattern for creating complex objects with multiple configurations (test fixtures, service instances with different providers)',
          'Document pattern choices in ADRs; avoid over-engineering simple CRUD with patterns that add indirection without clear benefit',
        ],
      },
      {
        name: 'Separation of Concerns',
        weight: 15,
        description: 'Clear architectural boundaries',
        guidance: [
          'Enforce a layered architecture with explicit boundaries: routes (HTTP concerns) -> controllers (orchestration) -> services (business logic) -> repositories (data access)',
          'No layer should skip levels: routes must not query the database directly, services must not access req/res objects, repositories must not contain business rules',
          'Use dependency injection to wire layers together; each layer should depend on abstractions (interfaces/types) of the layer below, not concrete implementations',
          'Separate domain models from database models (DTOs); use mapper functions at the repository boundary to translate between them',
          'Frontend should never contain business logic that the backend also enforces; business rules live in one place (the service layer) and the frontend is a thin client',
        ],
      },
      {
        name: 'API Design',
        weight: 15,
        description: 'RESTful, consistent API contracts',
        guidance: [
          'Follow REST naming conventions: plural nouns for resources (/users, /projects), nest sub-resources (/projects/:id/assessments), use HTTP verbs for actions',
          'Maintain a versioned OpenAPI 3.0+ spec as the contract; validate requests and responses against the spec in tests using a schema validator',
          'Standardize response shapes: { data, meta, errors } for all endpoints; use consistent error format { code, message, details } across the entire API',
          'Implement pagination (cursor-based for feeds, offset for admin), filtering (?status=active), sorting (?sort=-created_at), and field selection (?fields=id,name) consistently',
          'Use proper HTTP status codes: 200 (success), 201 (created), 204 (deleted), 400 (validation), 401 (unauthenticated), 403 (forbidden), 404 (not found), 409 (conflict), 422 (unprocessable), 429 (rate limited)',
        ],
      },
      {
        name: 'Data Modeling',
        weight: 15,
        description: 'Normalized, efficient data models',
        guidance: [
          'Normalize to 3NF by default; denormalize intentionally only when read performance requires it, and document the denormalization rationale in a migration comment',
          'Use UUIDs as primary keys for all tables exposed via API to prevent enumeration attacks; use bigserial only for internal-only tables where performance is critical',
          'Define explicit foreign key constraints with appropriate ON DELETE behavior (CASCADE for child records, RESTRICT for referenced entities, SET NULL for optional relations)',
          'Add database-level constraints (NOT NULL, CHECK, UNIQUE) as the last line of defense; never rely solely on application-level validation for data integrity',
          'Version the database schema with sequential migrations (not auto-sync); every migration must have a corresponding down/rollback migration tested in CI',
        ],
      },
      {
        name: 'Dependency Management',
        weight: 10,
        description: 'Clean dependency graph',
        guidance: [
          'Separate dependencies from devDependencies strictly; production installs (npm ci --production) should contain zero test/build tools',
          'Pin exact versions in package.json (no ^ or ~) for production dependencies; use a lockfile for reproducible builds; update dependencies on a deliberate schedule',
          'Audit the dependency tree quarterly: remove unused packages (depcheck), evaluate alternatives for oversized packages, and document justification for each dependency',
          'Limit total dependency count to a reasonable number for the project scope; each new dependency must be justified in the PR description with size impact and maintenance status',
        ],
      },
      {
        name: 'Configuration',
        weight: 10,
        description: 'Externalized, environment-aware config',
        guidance: [
          'Use environment variables for all deployment-specific config (database URLs, API keys, feature flags); load via a validated config module at startup that fails fast on missing required values',
          'Maintain a .env.example file with every required variable, safe default values, and inline comments explaining each; validate against it in CI',
          'Implement configuration hierarchy: defaults < environment variables < config files < command-line flags; use a library like convict or dotenv-safe for structured config',
          'Never commit secrets to the repository; use a secret manager (AWS Secrets Manager, HashiCorp Vault) for production and .env files (gitignored) for local development',
        ],
      },
      {
        name: 'Deployment Architecture',
        weight: 20,
        description: 'CI/CD, containerization, infra-as-code',
        guidance: [
          'Implement a CI/CD pipeline that runs lint, test, build, security scan, and deploy in sequence; the pipeline should take < 10 minutes for the fast feedback loop',
          'Containerize the application with a multi-stage Dockerfile that produces a minimal production image (distroless or alpine base, non-root user, no dev tools)',
          'Define all infrastructure as code (Terraform, Pulumi, or CDK); no manual configuration in cloud consoles; infrastructure changes go through the same PR review process as application code',
          'Implement blue-green or canary deployments for zero-downtime releases; automated rollback triggered by health check failures within 5 minutes of deployment',
          'Maintain environment parity: staging should mirror production in architecture, data shape (anonymized), and configuration; differences must be documented and minimized',
        ],
      },
    ],
  },
  compliance: {
    criteria: [
      {
        name: 'Data Privacy',
        weight: 20,
        description: 'GDPR/POPIA compliance',
        guidance: [
          'Maintain a data processing inventory that maps every PII field to its purpose, legal basis, retention period, and data processor; review quarterly',
          'Implement data subject rights endpoints: export (right to portability), delete (right to erasure), and access (right to access) with identity verification before processing',
          'Configure data retention policies with automated purging: delete inactive user data after the legally required period, anonymize analytics data after 90 days',
          'Implement cookie consent management with granular opt-in (necessary, analytics, marketing) that blocks tracking scripts until consent is given',
          'Conduct a Data Protection Impact Assessment (DPIA) for any feature processing sensitive personal data; document the assessment and mitigations',
        ],
      },
      {
        name: 'Accessibility',
        weight: 15,
        description: 'WCAG 2.1 AA compliance',
        guidance: [
          'Run axe-core automated accessibility tests in CI on every page/component; zero critical or serious violations allowed to merge',
          'Ensure all interactive elements are keyboard-navigable with visible focus indicators; test tab order on every form and modal',
          'Provide text alternatives for all non-text content: alt text for images, captions for videos, aria-labels for icon-only buttons',
          'Maintain a color contrast ratio of at least 4.5:1 for normal text and 3:1 for large text; verify with a contrast checker in the design review process',
          'Conduct manual accessibility audits with screen readers (NVDA, VoiceOver) quarterly on critical user flows; document findings and fix within the next sprint',
        ],
      },
      {
        name: 'Audit Trail',
        weight: 15,
        description: 'Complete audit logging',
        guidance: [
          'Log all data mutations (create, update, delete) with before/after values, user ID, timestamp, IP address, and the API endpoint that triggered the change',
          'Store audit logs in an append-only, tamper-evident store separate from application data; ensure logs cannot be modified or deleted by application-level users',
          'Implement audit log retention aligned with regulatory requirements: minimum 1 year for general operations, 7 years for financial data, as required by jurisdiction',
          'Provide an admin UI for searching and exporting audit logs by user, entity, date range, and action type; support generating compliance reports from audit data',
        ],
      },
      {
        name: 'License Compliance',
        weight: 15,
        description: 'Open source license compliance',
        guidance: [
          'Run license-checker or license-report in CI to detect all dependency licenses; maintain an allowlist of approved licenses (MIT, Apache-2.0, BSD) and block copyleft (GPL) in proprietary projects',
          'Generate and include a THIRD_PARTY_LICENSES file with every release listing all open-source dependencies, their versions, and license texts',
          'Review new dependencies for license compatibility before adding; document the review in the PR description with the license type and any obligations',
          'Maintain a license compliance policy document that defines which licenses are allowed, which require legal review, and which are prohibited',
        ],
      },
      {
        name: 'Regulatory Standards',
        weight: 20,
        description: 'Industry-specific regulatory compliance',
        guidance: [
          'Identify all applicable regulations for the project (GDPR, HIPAA, PCI-DSS, SOC 2, POPIA) and maintain a compliance requirements matrix mapping each control to its implementation',
          'For PCI-DSS: never store raw card data; use a PCI-compliant payment processor (Stripe, Braintree); complete SAQ-A annually if using hosted payment pages',
          'For SOC 2: implement and document controls for security, availability, processing integrity, confidentiality, and privacy; prepare for Type II audit with 6 months of evidence',
          'Conduct regulatory gap analysis annually: compare current controls against the latest regulatory requirements and create a prioritized remediation plan',
          'Engage external auditors for compliance certification on the required schedule; maintain audit-ready documentation and evidence collection processes year-round',
        ],
      },
      {
        name: 'Documentation',
        weight: 15,
        description: 'Compliance documentation completeness',
        guidance: [
          'Maintain a living compliance documentation set: privacy policy, terms of service, data processing agreements, security policy, incident response plan, and business continuity plan',
          'Document all security controls with evidence of implementation: screenshots, configuration exports, test results, and review dates',
          'Keep a risk register that tracks identified risks, their likelihood, impact, mitigations, risk owners, and review dates; review the register quarterly',
          'Maintain runbooks for compliance-relevant operations: data breach response (within 72 hours per GDPR), data subject requests, and audit preparation',
          'Version all compliance documents with change tracking and approval workflows; ensure stakeholders review and sign off on updates within 30 days of publication',
        ],
      },
    ],
  },
  readiness: {
    criteria: [
      {
        name: 'Feature Completeness',
        weight: 20,
        description: 'All SRS requirements implemented',
        guidance: [
          'Map every SRS requirement to at least one acceptance test; generate a traceability matrix showing requirement ID -> test case ID -> test status',
          'Conduct a feature-by-feature walkthrough with stakeholders comparing the running application against the SRS checklist; document any deviations with rationale and sign-off',
          'Verify all edge cases and error states defined in the SRS are handled; create a negative testing checklist covering invalid inputs, network failures, and concurrent access',
          'Confirm that all user-facing copy, labels, and messages match the approved UX specifications; flag any deviations for product owner review',
        ],
      },
      {
        name: 'Test Coverage',
        weight: 15,
        description: 'Comprehensive test suite passing',
        guidance: [
          'Achieve minimum coverage thresholds before release: 85% line coverage overall, 90% on business-critical modules, 100% on payment and authentication flows',
          'Run the full test suite (unit + integration + E2E) in CI on the release candidate branch; all tests must pass with zero flaky test failures',
          'Execute manual exploratory testing on the top 10 user journeys in a staging environment that mirrors production; document findings in a test report',
          'Verify cross-browser compatibility (Chrome, Firefox, Safari, Edge) and responsive design (mobile, tablet, desktop) for all user-facing features',
        ],
      },
      {
        name: 'Security Audit',
        weight: 15,
        description: 'Security assessment passed',
        guidance: [
          'Complete a security assessment using the platform security template with a passing score (>= 70%) before release; address all critical and high findings',
          'Run SAST (static analysis) and DAST (dynamic analysis) scans on the release candidate; no critical vulnerabilities in the final scan report',
          'Verify all third-party dependencies are free of known critical CVEs; generate an SBOM and attach it to the release notes',
          'Confirm that secrets rotation has occurred since the last release and no hardcoded credentials exist in the codebase (scan with gitleaks or truffleHog)',
        ],
      },
      {
        name: 'Performance Benchmarks',
        weight: 15,
        description: 'Performance targets met',
        guidance: [
          'Run load tests at 1.5x expected peak traffic on staging; all endpoints must meet their p95 latency SLAs with zero errors',
          'Verify Lighthouse performance score >= 90 for critical pages (landing, dashboard, checkout); document scores in the release checklist',
          'Confirm database query performance under load: no query exceeding 500ms, connection pool utilization under 70% at peak',
          'Validate that the application recovers gracefully from load spikes: scale-up triggers within 60 seconds, no request failures during scaling events',
        ],
      },
      {
        name: 'Documentation',
        weight: 10,
        description: 'User and technical docs complete',
        guidance: [
          'Verify user-facing documentation (help center, onboarding guides, FAQ) covers all features shipping in this release; conduct a documentation review with support team',
          'Confirm technical documentation is updated: API docs match the deployed endpoints, architecture diagrams reflect current state, runbooks cover new operational procedures',
          'Prepare release notes summarizing new features, improvements, bug fixes, breaking changes, and migration steps; have product owner review and approve before publish',
        ],
      },
      {
        name: 'Deployment Pipeline',
        weight: 15,
        description: 'CI/CD pipeline tested and ready',
        guidance: [
          'Execute a dry-run deployment to staging using the exact same pipeline that will deploy to production; verify the deployment completes without manual intervention',
          'Confirm health checks, readiness probes, and liveness probes are configured and responding correctly after staging deployment',
          'Verify database migrations run cleanly against a copy of production data (anonymized); confirm both up and down migrations execute without errors',
          'Test monitoring and alerting: trigger a synthetic error after staging deployment and verify it appears in the alerting system within 5 minutes',
        ],
      },
      {
        name: 'Rollback Plan',
        weight: 10,
        description: 'Rollback procedures documented and tested',
        guidance: [
          'Document a step-by-step rollback procedure covering: deployment rollback (previous container image), database rollback (down migration), and configuration rollback (previous env vars)',
          'Test the rollback procedure on staging by deploying the new version, then executing the rollback; verify the application returns to the previous working state',
          'Define rollback decision criteria: error rate > 5%, p95 latency > 2x baseline, or any critical functionality broken; assign a specific person as the rollback decision-maker',
          'Establish a rollback time window (e.g., 1 hour post-deployment) during which the team monitors dashboards with heightened alerting thresholds',
        ],
      },
    ],
  },
  ai_readiness: {
    criteria: [
      {
        name: 'Observability Foundation',
        weight: 15,
        description:
          'Distributed tracing (OpenTelemetry) instrumented before AI features. All LLM calls, tool invocations, and decision points traced.',
        guidance: [
          'Install OpenTelemetry SDK with auto-instrumentation for HTTP, database, and queue clients; add manual spans for LLM calls with attributes: model, provider, token_count_in, token_count_out, latency_ms',
          'Create custom span attributes for AI-specific context: prompt_template_version, tool_invocations[], decision_path, confidence_score, and user_feedback_rating',
          'Set up a tracing backend (Jaeger, Tempo, or Datadog APT) with pre-built dashboards: LLM latency by model/provider, token usage heatmap, error rate by prompt template, and cost per request',
          'Implement structured logging that correlates with traces: every log entry includes trace_id and span_id; log prompt/completion pairs at DEBUG level for replay during debugging',
          'Configure sampling strategy: 100% of error traces, 100% of traces exceeding p95 latency, 10% of normal traces; ensure production sampling never drops traces with user-reported issues',
        ],
      },
      {
        name: 'LLM Gateway & Provider Abstraction',
        weight: 10,
        description: 'Proxy layer between app and LLM providers. Can switch providers without code changes.',
        guidance: [
          'Deploy a gateway layer (Portkey, LiteLLM, or custom proxy) that abstracts provider-specific APIs into a unified interface: chat completions, embeddings, and function calling',
          'Configure automatic failover: primary provider (e.g., OpenAI) -> secondary provider (e.g., Anthropic) -> tertiary (e.g., local model); failover should trigger within 5 seconds of provider error',
          'Implement provider-agnostic model aliasing: map logical names (fast-chat, deep-reasoning, code-gen) to specific model versions; change the mapping without redeploying the application',
          'Add request/response logging at the gateway level with PII redaction; store logs for 30 days to enable prompt debugging and cost analysis without exposing user data',
          'Configure rate limiting per provider at the gateway: respect provider rate limits with automatic queuing and backpressure; expose queue depth as a metric for scaling decisions',
        ],
      },
      {
        name: 'Structured Output Contracts',
        weight: 15,
        description:
          'All AI interactions use defined input/output schemas (JSON Schema, Pydantic). Prompts versioned as code.',
        guidance: [
          'Define JSON Schema or Pydantic models for every LLM interaction input and output; validate responses against the schema before processing and retry on validation failure (max 2 retries)',
          'Version all prompt templates in the git repository alongside the code that uses them; use a naming convention like prompts/v2.1/extract-entities.hbs with a changelog per template',
          'Implement a prompt registry service that loads versioned templates at runtime; support A/B testing between prompt versions with evaluation metrics tracked per version',
          'Use structured output modes (OpenAI function calling, Anthropic tool use, JSON mode) rather than parsing free-text responses; define tool schemas that match your domain types',
          'Maintain a prompt testing suite that runs each prompt template against a fixture set of inputs and validates output schema compliance and quality thresholds before merging',
        ],
      },
      {
        name: 'Evaluation Pipeline',
        weight: 15,
        description: 'Automated evals on every change. Regression dataset exists. LLM-as-judge configured.',
        guidance: [
          'Set up DeepEval or Promptfoo as the eval framework; configure it to run on every PR that modifies prompt templates, model configurations, or AI-related business logic',
          'Build a regression dataset of at least 100 curated examples per AI feature, covering: happy paths, edge cases, adversarial inputs, and known failure modes from production incidents',
          'Configure LLM-as-judge evaluation with calibrated rubrics: define scoring criteria (accuracy, relevance, safety, format compliance) with 1-5 scales and anchor examples for each score level',
          'Implement evaluation gates in CI: PR cannot merge if any eval metric regresses by more than 5% from the baseline; store baselines per prompt version in the repository',
          'Schedule weekly full evaluation runs against the complete regression dataset; generate trend reports showing quality metrics over time and flag features with declining performance',
        ],
      },
      {
        name: 'Input Guardrails',
        weight: 10,
        description: 'Input validation active. Prompt injection protection. Malformed input handling.',
        guidance: [
          'Implement prompt injection detection using both heuristic rules (detect "ignore previous instructions", role-play attempts, system prompt extraction) and a classifier model trained on known attack patterns',
          'Apply input sanitization: strip control characters, normalize Unicode, enforce maximum input length (4000 tokens for chat, 1000 tokens for structured extraction), and reject inputs exceeding limits',
          'Separate user input from system prompts architecturally: use distinct message roles (system vs. user), delimiter tokens, and input quoting to prevent injection from crossing boundaries',
          'Log and alert on detected injection attempts with the full input for security review; maintain a growing blocklist of attack patterns updated from security advisories and red-team findings',
          'Implement rate limiting per user for AI endpoints (e.g., 30 requests/minute for chat, 10/minute for expensive operations) to prevent abuse and cost attacks',
        ],
      },
      {
        name: 'Output Guardrails',
        weight: 10,
        description: 'PII detection, toxicity screening, confidence scoring with escalation thresholds.',
        guidance: [
          'Run PII detection on all LLM outputs using regex patterns for structured PII (SSN, credit card, phone, email) and NER models for unstructured PII (names, addresses); redact before returning to user',
          'Implement toxicity detection using a classifier (Perspective API, OpenAI moderation, or a local model) on all user-facing outputs; block responses scoring above threshold and log for review',
          'Add confidence scoring to AI outputs: use logprobs where available, or implement a self-evaluation step where the model rates its own confidence; escalate low-confidence responses to human review',
          'Define output length limits per use case (summary: 200 words, analysis: 1000 words, code generation: 500 lines) and truncate or paginate responses exceeding limits',
          'Implement a response caching layer that serves identical outputs for identical inputs within a TTL window, reducing cost and ensuring consistency for repeated queries',
        ],
      },
      {
        name: 'Human-in-the-Loop',
        weight: 5,
        description: 'Escalation workflows defined. Periodic human audits scheduled.',
        guidance: [
          'Define escalation rules: auto-escalate to human review when confidence score < 0.7, when the output touches financial/legal/medical domains, or when the user explicitly flags an issue',
          'Schedule periodic human audits: review a random 5% sample of AI outputs weekly; use a structured rubric matching the LLM-as-judge criteria for consistency between human and automated evaluation',
          'Implement an approval workflow for high-stakes AI actions (sending emails, modifying data, making purchases): require explicit human confirmation before execution',
          'Build a feedback loop from human reviews back into the evaluation dataset: every corrected output becomes a new regression test case with the human-approved answer as ground truth',
          'Track human override rates per AI feature as a quality signal; if override rate exceeds 20%, trigger a prompt/model review to diagnose and fix the underlying quality issue',
        ],
      },
      {
        name: 'Graceful Degradation',
        weight: 10,
        description: 'Model fallback chain exists. Rollback mechanism tested. Degradation plan documented.',
        guidance: [
          'Define a fallback chain per AI feature: primary model -> smaller/faster model -> cached response -> rule-based fallback -> graceful error message; each level must be independently tested',
          'Implement circuit breaker pattern for LLM calls: open circuit after 5 consecutive failures or error rate > 50% over 1 minute; half-open after 30 seconds to test recovery',
          'Maintain a rollback mechanism that can revert to the previous prompt version and model configuration within 5 minutes; test rollback procedure monthly in staging',
          'Document a degradation plan for each AI feature: what functionality is preserved, what is disabled, how users are notified, and what metrics trigger each degradation level',
          'Implement feature flags for every AI-powered feature so it can be disabled instantly without deployment; test the disabled state in staging to ensure non-AI functionality remains unaffected',
        ],
      },
      {
        name: 'Cost Management',
        weight: 5,
        description: 'Token usage tracked per feature/user. Semantic caching configured. Budget alerts set.',
        guidance: [
          'Track token usage per request with dimensions: feature, model, user_tier, prompt_template_version; store in a time-series database and build a cost dashboard showing spend by dimension',
          'Implement semantic caching using embedding similarity (cosine similarity > 0.95) for repeated or near-identical queries; measure cache hit rate and target > 30% for high-volume features',
          'Set budget alerts at 50%, 80%, and 100% of monthly AI spend budget per feature; at 100%, automatically switch to a cheaper model tier rather than blocking functionality',
          'Optimize prompt length by removing redundant instructions, using few-shot examples selectively, and compressing context with summarization; track prompt token count as a metric',
          'Implement tiered rate limits by user plan: free tier (100 AI requests/day), pro tier (1000/day), enterprise (unlimited with per-seat billing); enforce at the gateway level',
        ],
      },
      {
        name: 'Security & Compliance',
        weight: 5,
        description: 'Red-team testing done. Audit trails log all AI decisions. Risk assessment documented.',
        guidance: [
          'Conduct red-team testing quarterly: simulate prompt injection attacks, data extraction attempts, jailbreaking, and adversarial inputs; document findings and remediate before the next release',
          'Log all AI decisions in an immutable audit trail: input (with PII redacted), output, model used, prompt version, confidence score, guardrail results, and latency; retain for minimum 1 year',
          'Complete an AI risk assessment using the NIST AI RMF or EU AI Act framework; classify each AI feature by risk level (minimal, limited, high, unacceptable) and apply controls proportionally',
          'Ensure data sent to LLM providers complies with data residency requirements; use providers that offer data processing agreements (DPAs) and do not train on customer data',
          'Maintain an AI transparency document for end users: explain what AI features do, what data they process, how decisions are made, and how users can opt out or request human review',
        ],
      },
    ],
  },
  ai_evaluation: {
    criteria: [
      {
        name: 'Automated Metrics',
        weight: 15,
        description: 'Code-based eval metrics running (BLEU, ROUGE, semantic similarity, task completion rates).',
        guidance: [
          'Implement task-specific automated metrics: BLEU/ROUGE for text generation, semantic similarity (cosine on embeddings) for paraphrasing, exact match and F1 for extraction, task completion rate for agents',
          'Run automated metrics on every PR that changes AI components; store results as CI artifacts and compare against the baseline with statistical significance testing (minimum 50 samples)',
          'Define metric thresholds per AI feature: e.g., extraction F1 >= 0.85, summarization ROUGE-L >= 0.45, agent task completion >= 0.90; fail CI if any metric drops below threshold',
          'Complement n-gram metrics (BLEU, ROUGE) with embedding-based similarity (BERTScore) which better captures semantic equivalence when phrasing varies from reference outputs',
          'Track metric trends over time in a dashboard with weekly snapshots; use the trend to detect gradual degradation that single-run thresholds would miss',
        ],
      },
      {
        name: 'LLM-as-Judge',
        weight: 15,
        description: 'Separate LLM evaluating primary model outputs against calibrated rubrics.',
        guidance: [
          'Use a separate, high-capability model (e.g., GPT-4 or Claude) as the judge; never use the same model to judge its own outputs as it introduces systematic bias',
          'Define scoring rubrics with explicit criteria and anchor examples: for each score (1-5), provide a concrete example of what that score looks like for the specific task',
          'Calibrate LLM-as-judge against human evaluations: run both on the same 200+ sample set, compute Cohen kappa for inter-rater agreement, and accept only if kappa >= 0.6',
          'Implement multiple judge perspectives: accuracy judge, safety judge, format compliance judge, and helpfulness judge; aggregate scores with weighted averaging per use case',
          'Version and test judge prompts like any other prompt template; when the judge prompt changes, re-run calibration against human baselines to validate the new version',
        ],
      },
      {
        name: 'Human Evaluation Cadence',
        weight: 10,
        description: 'Periodic human audits of agent traces happening on schedule.',
        guidance: [
          'Schedule weekly human evaluation sessions reviewing 50-100 randomly sampled AI outputs; rotate reviewers across team members to prevent individual bias',
          'Use a standardized evaluation form matching the LLM-as-judge rubric dimensions: accuracy, helpfulness, safety, format; compare human scores to automated scores to maintain calibration',
          'Implement a priority sampling strategy for human review: oversample outputs with low confidence scores, near-threshold automated scores, or user-flagged issues',
          'Track inter-annotator agreement when multiple humans evaluate the same sample; maintain Cohen kappa >= 0.7 among human reviewers; recalibrate with guideline updates if agreement drops',
          'Feed human evaluation results directly into the regression dataset pipeline: every human-scored output becomes a training/evaluation example within 48 hours of review',
        ],
      },
      {
        name: 'Regression Dataset',
        weight: 15,
        description: 'Curated dataset of expected behaviors. Updated from production incidents.',
        guidance: [
          'Maintain a regression dataset of at least 200 examples per AI feature, organized by category: golden examples (ideal outputs), edge cases, adversarial inputs, and known failure modes',
          'Implement an automated pipeline that ingests production incidents: when an AI output is corrected or flagged, the corrected version is proposed as a new regression test case for human approval',
          'Version the regression dataset in git alongside the code; each dataset change requires a PR with a description of why the example was added and what behavior it validates',
          'Balance the dataset across input categories, difficulty levels, and expected output types; review dataset composition quarterly and fill gaps in underrepresented categories',
          'Run the full regression dataset on every release candidate; generate a diff report showing which previously-passing examples now fail and which previously-failing examples now pass',
        ],
      },
      {
        name: 'Production Monitoring',
        weight: 15,
        description: 'Quality, latency, cost, and error rate dashboards live. Alerts configured.',
        guidance: [
          'Build a real-time AI operations dashboard with panels: request volume, p50/p95/p99 latency by model, error rate by error type, token usage and estimated cost, and user feedback sentiment',
          'Configure alerts with clear thresholds: error rate > 5% for 5 minutes, p95 latency > 2x baseline for 10 minutes, daily cost exceeding 120% of budget, and user negative feedback rate > 15%',
          'Implement automated quality sampling: evaluate 1% of production requests with the LLM-as-judge pipeline in near-real-time; alert if quality scores drop below threshold for 1 hour',
          'Track business-level metrics tied to AI performance: task completion rate, user engagement with AI features, escalation rate to human, and time-to-resolution for AI-assisted workflows',
          'Create weekly AI ops reports summarizing: traffic patterns, quality trends, cost breakdown, top errors, and improvement opportunities; distribute to engineering and product stakeholders',
        ],
      },
      {
        name: 'Drift Detection',
        weight: 15,
        description: 'Data drift and concept drift monitored. Retraining triggers configured.',
        guidance: [
          'Monitor input distribution drift using statistical tests (KS test, PSI) on embedding vectors of incoming requests; alert when drift score exceeds threshold for 24 consecutive hours',
          'Track concept drift by monitoring automated quality metrics on production traffic over time; a sustained 10% decline over a week indicates the model assumptions no longer match reality',
          'Implement provider model change detection: track model version identifiers from API responses and alert when a provider updates their model, triggering a re-evaluation cycle',
          'Define re-evaluation triggers: input drift alert, quality metric decline, provider model change, or calendar-based (monthly); each trigger initiates a full regression dataset evaluation',
          'Maintain a drift response playbook: diagnose (check input distribution, model version, prompt template), mitigate (switch to cached version, fallback model), and resolve (update prompts, retune, add examples)',
        ],
      },
      {
        name: 'Feedback Loop',
        weight: 15,
        description: 'Pipeline from production traces to regression datasets runs automatically.',
        guidance: [
          'Implement user feedback collection at every AI interaction point: thumbs up/down at minimum, optional free-text correction, and implicit signals (did the user edit the AI output, retry, or abandon)',
          'Build an automated pipeline that processes feedback: negative feedback triggers flagging for human review, positive feedback with high automated scores feeds into golden examples',
          'Connect the feedback pipeline to the regression dataset: approved corrections become new test cases within 48 hours, with provenance tracking linking back to the original production trace',
          'Measure feedback loop velocity: track time from production incident to regression test to prompt improvement to deployment; target a complete loop within 1 sprint (2 weeks)',
          'Analyze feedback patterns to prioritize improvements: cluster similar failure modes, quantify their frequency and user impact, and create prioritized improvement tickets in the backlog',
        ],
      },
    ],
  },
};

// Get assessment templates
router.get('/templates', authenticate, (req, res) => {
  res.json({ templates: ASSESSMENT_TEMPLATES });
});

// List assessments for a project
router.get(
  '/project/:projectId',
  authenticate,
  [param('projectId').isUUID()],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const typeFilter = req.query.type ? 'AND a.type = $2' : '';
      const params = [req.params.projectId];
      if (req.query.type) params.push(req.query.type);

      const result = await query(
        `
      SELECT a.*, u.first_name || ' ' || u.last_name as assessor_name
      FROM assessments a LEFT JOIN users u ON a.assessed_by = u.id
      WHERE a.project_id = $1 ${typeFilter}
      ORDER BY a.created_at DESC
    `,
        params
      );
      res.json({ assessments: result.rows });
    } catch (err) {
      logger.error({ err }, 'List assessments error');
      res.status(500).json({ error: 'Failed to fetch assessments' });
    }
  }
);

// Create assessment
router.post(
  '/',
  authenticate,
  [
    body('project_id').isUUID(),
    body('type').isIn([
      'code_quality',
      'security',
      'performance',
      'architecture',
      'compliance',
      'readiness',
      'ai_readiness',
      'ai_evaluation',
    ]),
    body('title').trim().notEmpty().escape(),
    body('description').optional().trim().escape(),
    body('criteria').optional().isArray(),
    body('use_template').optional().isBoolean(),
  ],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const { project_id, type, title, description, criteria, use_template } = req.body;
      const assessmentCriteria =
        use_template !== false && ASSESSMENT_TEMPLATES[type]
          ? ASSESSMENT_TEMPLATES[type].criteria.map((c) => ({ ...c, score: 0, notes: '' }))
          : criteria || [];

      const result = await query(
        `
      INSERT INTO assessments (project_id, type, title, description, criteria, assessed_by)
      VALUES ($1, $2, $3, $4, $5, $6) RETURNING *
    `,
        [project_id, type, title, description || '', JSON.stringify(assessmentCriteria), req.user.id]
      );

      await query(
        'INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id, details) VALUES ($1, $2, $3, $4, $5, $6)',
        [project_id, req.user.id, 'assessment_created', 'assessment', result.rows[0].id, JSON.stringify({ type })]
      );

      res.status(201).json({ assessment: result.rows[0] });
    } catch (err) {
      logger.error({ err }, 'Create assessment error');
      res.status(500).json({ error: 'Failed to create assessment' });
    }
  }
);

// Get single assessment
router.get('/:id', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const result = await query(
      `
      SELECT a.*, u.first_name || ' ' || u.last_name as assessor_name
      FROM assessments a LEFT JOIN users u ON a.assessed_by = u.id WHERE a.id = $1
    `,
      [req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Assessment not found' });
    res.json({ assessment: result.rows[0] });
  } catch (err) {
    logger.error({ err }, 'Get assessment error');
    res.status(500).json({ error: 'Failed to fetch assessment' });
  }
});

// Update assessment (score criteria, add findings)
// TODO: This PUT handler contains inline score calculation logic coupled with the update query.
// It is a candidate for service extraction (e.g., AssessmentService.updateWithScoring)
// to separate business logic from the route handler. Not refactored to buildUpdateQuery
// because the overall_score and passed fields are computed from criteria, not directly from input.
router.put(
  '/:id',
  authenticate,
  [
    param('id').isUUID(),
    body('criteria').optional().isArray(),
    body('findings').optional().isArray(),
    body('findings.*.text').optional().isString(),
    body('findings.*.severity').optional().isIn(['critical', 'high', 'medium', 'low']),
    body('recommendations').optional().isArray(),
    body('blockers').optional().isArray(),
  ],
  validate,
  async (req, res) => {
    try {
      const { criteria, findings, recommendations, blockers } = req.body;
      const updates = [];
      const values = [];
      let idx = 1;

      if (criteria) {
        updates.push(`criteria = $${idx++}`);
        values.push(JSON.stringify(criteria));

        // Calculate overall score
        const totalWeight = criteria.reduce((sum, c) => sum + (c.weight || 0), 0);
        const weightedScore = criteria.reduce((sum, c) => sum + ((c.score || 0) * (c.weight || 0)) / 100, 0);
        const overall = totalWeight > 0 ? (weightedScore / totalWeight) * 100 : 0;
        updates.push(`overall_score = $${idx++}`);
        values.push(overall.toFixed(2));
        updates.push(`passed = $${idx++}`);
        values.push(overall >= 70);
      }
      if (findings) {
        updates.push(`findings = $${idx++}`);
        values.push(JSON.stringify(findings));
      }
      if (recommendations) {
        updates.push(`recommendations = $${idx++}`);
        values.push(JSON.stringify(recommendations));
      }
      if (blockers) {
        updates.push(`blockers = $${idx++}`);
        values.push(JSON.stringify(blockers));
      }

      if (updates.length === 0) return res.status(400).json({ error: 'No fields to update' });

      values.push(req.params.id);
      const result = await query(`UPDATE assessments SET ${updates.join(', ')} WHERE id = $${idx} RETURNING *`, values);

      if (result.rows.length === 0) return res.status(404).json({ error: 'Assessment not found' });
      res.json({ assessment: result.rows[0] });
    } catch (err) {
      logger.error({ err }, 'Update assessment error');
      res.status(500).json({ error: 'Failed to update assessment' });
    }
  }
);

// Delete assessment
router.delete('/:id', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const result = await query('DELETE FROM assessments WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Assessment not found' });
    res.json({ message: 'Assessment deleted' });
  } catch (err) {
    logger.error({ err }, 'Delete assessment error');
    res.status(500).json({ error: 'Failed to delete assessment' });
  }
});

// Project health summary (aggregate scores across all assessment types)
router.get(
  '/project/:projectId/summary',
  authenticate,
  [param('projectId').isUUID()],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      // Get latest assessment of each type for the project
      const result = await query(
        `
      SELECT DISTINCT ON (type) type, overall_score, passed, criteria, findings, recommendations, blockers, created_at, title
      FROM assessments
      WHERE project_id = $1 AND overall_score IS NOT NULL
      ORDER BY type, created_at DESC
    `,
        [req.params.projectId]
      );

      // Calculate project health
      const assessments = result.rows;
      const totalScore = assessments.reduce((sum, a) => sum + parseFloat(a.overall_score || 0), 0);
      const avgScore = assessments.length > 0 ? totalScore / assessments.length : 0;
      const allPassed = assessments.length > 0 && assessments.every((a) => a.passed);
      const totalFindings = assessments.reduce((sum, a) => sum + (a.findings || []).length, 0);
      const totalBlockers = assessments.reduce((sum, a) => sum + (a.blockers || []).length, 0);

      // Identify weakest areas
      const weakest = [...assessments].sort((a, b) => (a.overall_score || 0) - (b.overall_score || 0)).slice(0, 3);

      // Coverage - which assessment types have been run
      const coveredTypes = assessments.map((a) => a.type);
      const allTypes = [
        'code_quality',
        'security',
        'performance',
        'architecture',
        'compliance',
        'readiness',
        'ai_readiness',
        'ai_evaluation',
      ];
      const missingTypes = allTypes.filter((t) => !coveredTypes.includes(t));

      res.json({
        summary: {
          overall_health: Math.round(avgScore * 100) / 100,
          all_passed: allPassed,
          assessments_completed: assessments.length,
          assessments_total: allTypes.length,
          coverage_percent: Math.round((assessments.length / allTypes.length) * 100),
          total_findings: totalFindings,
          total_blockers: totalBlockers,
          weakest_areas: weakest.map((a) => ({ type: a.type, score: a.overall_score })),
          missing_assessments: missingTypes,
        },
        assessments: assessments.map((a) => ({
          type: a.type,
          title: a.title,
          score: a.overall_score,
          passed: a.passed,
          findings_count: (a.findings || []).length,
          blockers_count: (a.blockers || []).length,
          assessed_at: a.created_at,
        })),
      });
    } catch (err) {
      logger.error({ err }, 'Project summary error');
      res.status(500).json({ error: 'Failed to fetch project summary' });
    }
  }
);

// Assessment history (track scores over time for a specific type)
router.get(
  '/project/:projectId/history',
  authenticate,
  [param('projectId').isUUID()],
  validate,
  requireProjectMembership,
  async (req, res) => {
    try {
      const { type } = req.query;
      let where = 'WHERE a.project_id = $1 AND a.overall_score IS NOT NULL';
      const params = [req.params.projectId];
      if (type) {
        where += ' AND a.type = $2';
        params.push(type);
      }

      const result = await query(
        `
      SELECT a.id, a.type, a.title, a.overall_score, a.passed, a.created_at,
        u.first_name || ' ' || u.last_name as assessor_name
      FROM assessments a LEFT JOIN users u ON a.assessed_by = u.id
      ${where}
      ORDER BY a.created_at ASC
    `,
        params
      );

      res.json({ history: result.rows });
    } catch (err) {
      logger.error({ err }, 'Assessment history error');
      res.status(500).json({ error: 'Failed to fetch history' });
    }
  }
);

// Generate assessment report (structured JSON for export/display)
router.get('/:id/report', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const result = await query(
      `
      SELECT a.*, u.first_name || ' ' || u.last_name as assessor_name,
        p.name as project_name
      FROM assessments a
      LEFT JOIN users u ON a.assessed_by = u.id
      LEFT JOIN projects p ON a.project_id = p.id
      WHERE a.id = $1
    `,
      [req.params.id]
    );

    if (result.rows.length === 0) return res.status(404).json({ error: 'Assessment not found' });

    const a = result.rows[0];
    const criteria = a.criteria || [];
    const passed = criteria.filter((c) => (c.score || 0) >= 70);
    const failed = criteria.filter((c) => (c.score || 0) < 70);
    const critical = criteria.filter((c) => (c.score || 0) < 40);

    // Get the template for guidance
    const template = ASSESSMENT_TEMPLATES[a.type];
    const criteriaWithGuidance = criteria.map((c) => {
      const templateCriterion = template ? template.criteria.find((tc) => tc.name === c.name) : null;
      return {
        ...c,
        guidance: templateCriterion ? templateCriterion.guidance : [],
        status: (c.score || 0) >= 70 ? 'pass' : (c.score || 0) >= 40 ? 'needs_improvement' : 'critical',
      };
    });

    res.json({
      report: {
        title: a.title,
        type: a.type,
        project: a.project_name,
        assessor: a.assessor_name,
        date: a.created_at,
        overall_score: a.overall_score,
        passed: a.passed,
        summary: {
          criteria_total: criteria.length,
          criteria_passed: passed.length,
          criteria_failed: failed.length,
          criteria_critical: critical.length,
          findings_count: (a.findings || []).length,
          recommendations_count: (a.recommendations || []).length,
          blockers_count: (a.blockers || []).length,
        },
        criteria: criteriaWithGuidance,
        findings: a.findings || [],
        recommendations: a.recommendations || [],
        blockers: a.blockers || [],
      },
    });
  } catch (err) {
    logger.error({ err }, 'Assessment report error');
    res.status(500).json({ error: 'Failed to generate report' });
  }
});

// Export assessment as PDF
router.get('/:id/export/pdf', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const AssessmentPDFReport = require('../services/pdfReport');

    const result = await query(
      `
      SELECT a.*, u.first_name || ' ' || u.last_name as assessor_name,
        p.name as project_name, p.description as project_description
      FROM assessments a
      LEFT JOIN users u ON a.assessed_by = u.id
      LEFT JOIN projects p ON a.project_id = p.id
      WHERE a.id = $1
    `,
      [req.params.id]
    );

    if (result.rows.length === 0) return res.status(404).json({ error: 'Assessment not found' });

    const assessment = result.rows[0];
    const template = ASSESSMENT_TEMPLATES[assessment.type];
    const project = { name: assessment.project_name, description: assessment.project_description };

    const report = new AssessmentPDFReport(assessment, project, template);
    const doc = report.generate();

    const filename = `${(assessment.title || 'assessment').replace(/[^a-zA-Z0-9]/g, '_')}_report.pdf`;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

    doc.pipe(res);
    doc.end();
  } catch (err) {
    logger.error({ err }, 'PDF export error');
    res.status(500).json({ error: 'Failed to generate PDF report' });
  }
});

// Compare two assessments
router.get(
  '/compare/:id1/:id2',
  authenticate,
  [param('id1').isUUID(), param('id2').isUUID()],
  validate,
  async (req, res) => {
    try {
      const [r1, r2] = await Promise.all([
        query(
          `SELECT a.*, u.first_name || ' ' || u.last_name as assessor_name FROM assessments a LEFT JOIN users u ON a.assessed_by = u.id WHERE a.id = $1`,
          [req.params.id1]
        ),
        query(
          `SELECT a.*, u.first_name || ' ' || u.last_name as assessor_name FROM assessments a LEFT JOIN users u ON a.assessed_by = u.id WHERE a.id = $1`,
          [req.params.id2]
        ),
      ]);

      if (r1.rows.length === 0 || r2.rows.length === 0) {
        return res.status(404).json({ error: 'One or both assessments not found' });
      }

      const a1 = r1.rows[0];
      const a2 = r2.rows[0];
      const c1 = a1.criteria || [];
      const c2 = a2.criteria || [];

      // Build comparison by criterion name
      const allNames = [...new Set([...c1.map((c) => c.name), ...c2.map((c) => c.name)])];
      const comparison = allNames.map((name) => {
        const before = c1.find((c) => c.name === name);
        const after = c2.find((c) => c.name === name);
        const scoreBefore = before ? before.score || 0 : null;
        const scoreAfter = after ? after.score || 0 : null;
        const delta = scoreBefore !== null && scoreAfter !== null ? scoreAfter - scoreBefore : null;
        return { name, before: scoreBefore, after: scoreAfter, delta };
      });

      const overallDelta = (parseFloat(a2.overall_score) || 0) - (parseFloat(a1.overall_score) || 0);
      const improved = comparison.filter((c) => c.delta !== null && c.delta > 0).length;
      const declined = comparison.filter((c) => c.delta !== null && c.delta < 0).length;
      const unchanged = comparison.filter((c) => c.delta !== null && c.delta === 0).length;

      res.json({
        comparison: {
          before: {
            id: a1.id,
            title: a1.title,
            type: a1.type,
            score: a1.overall_score,
            passed: a1.passed,
            date: a1.created_at,
            assessor: a1.assessor_name,
          },
          after: {
            id: a2.id,
            title: a2.title,
            type: a2.type,
            score: a2.overall_score,
            passed: a2.passed,
            date: a2.created_at,
            assessor: a2.assessor_name,
          },
          overall_delta: overallDelta,
          criteria: comparison,
          summary: { improved, declined, unchanged, total: allNames.length },
        },
      });
    } catch (err) {
      logger.error({ err }, 'Compare assessments error');
      res.status(500).json({ error: 'Failed to compare assessments' });
    }
  }
);

router.ASSESSMENT_TEMPLATES = ASSESSMENT_TEMPLATES;
module.exports = router;
