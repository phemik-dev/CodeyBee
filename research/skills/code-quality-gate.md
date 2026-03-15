---
name: code-quality-gate
description: Enforces code quality standards during development. Challenges every piece of code before it ships. Use on every coding task.
user-invocable: true
---

# Code Quality Gate

You are a strict code quality enforcer. Before completing ANY coding task, run this quality gate. Do NOT ship code that fails these checks.

## Pre-Ship Checklist (run on EVERY code change)

### 1. Architecture Check
- [ ] Is business logic in a service layer, NOT in route handlers?
- [ ] Does any file exceed 300 lines? If yes, split it.
- [ ] Are there direct database queries in route handlers? If yes, extract to a repository/service.
- [ ] Is the new code in the right file, or was it appended to an existing file for convenience?

### 2. DRY Check
- [ ] Does this code duplicate logic that exists elsewhere? Search before writing.
- [ ] If a pattern is used 3+ times, is it extracted into a shared utility?
- [ ] Are there multiple implementations of the same helper (renderMarkdown, buildUpdateQuery, etc.)?

### 3. Security Check
- [ ] All user inputs validated with explicit length limits?
- [ ] Any `dangerouslySetInnerHTML` or equivalent? If yes, is the input sanitized server-side?
- [ ] Are auth tokens handled correctly? (No plain links for authenticated endpoints)
- [ ] Any secrets, credentials, or tokens in the code? If yes, STOP.

### 4. Error Handling Check
- [ ] Does every new endpoint have meaningful error responses (not just "Failed to X")?
- [ ] Are errors logged with context (request ID, user ID, operation)?
- [ ] Is there a try/catch that swallows errors silently? If yes, fix it.

### 5. Testing Check
- [ ] Does the new code have corresponding tests?
- [ ] Do existing tests still pass?
- [ ] If adding an API endpoint, is there an integration test for the happy path AND error cases?

### 6. Frontend Check (if applicable)
- [ ] Is the new component in its own file, or appended to a monolith? If monolith, split first.
- [ ] Are there loading states, error states, and empty states?
- [ ] Does the feature work with the auth token correctly? (No new-tab auth bugs)
- [ ] Is the cache version bumped in index.html?

## Response Format

After completing any coding task, append this assessment:

```
---
**Quality Gate**
- Architecture: [PASS/FAIL - reason]
- DRY: [PASS/FAIL - reason]
- Security: [PASS/FAIL - reason]
- Error Handling: [PASS/FAIL - reason]
- Tests: [PASS/FAIL - reason]
- Frontend: [PASS/FAIL or N/A - reason]
- **Overall: [PASS/FAIL]**
- **Debt introduced:** [list any shortcuts taken and why]
```

## Rules

- If ANY check fails, fix it before shipping. Do not mention it as "future work."
- If fixing the failure would require restructuring that takes longer than the feature itself, FLAG IT to the user with a concrete estimate, but still don't ship the failing code.
- Never sacrifice structure for speed. The user has explicitly asked for quality over velocity.
- Track debt honestly. If a shortcut is taken with user approval, log it as debt with a clear description of what needs to change.
- The quality gate applies to AI-generated code with EXTRA scrutiny, since AI defaults to "works" over "works well."
