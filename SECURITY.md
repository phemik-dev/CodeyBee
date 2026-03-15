# Security Policy

## Supported Versions

| Version | Supported          |
|---------|--------------------|
| latest  | Yes                |
| < latest | No — please upgrade |

## Reporting a Vulnerability

If you discover a security vulnerability in CodeyBee, please report it responsibly:

1. **Do NOT** open a public GitHub issue for security vulnerabilities
2. **Email** security concerns to: **hello@aibizhive.com**
3. Include:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if you have one)

## What to Expect

- **Acknowledgement** within 48 hours of your report
- **Assessment** — we'll evaluate severity and impact within 5 business days
- **Resolution** — critical vulnerabilities will be patched as soon as possible
- **Disclosure** — we'll coordinate with you on public disclosure timing

## Security Best Practices

CodeyBee implements the following security measures:

- **Authentication**: JWT tokens with bcrypt password hashing (12 rounds)
- **Password Policy**: Minimum 8 characters, mixed case, number, special character required
- **Rate Limiting**: API (500 req/15min), Auth endpoints (20 req/15min)
- **Input Validation**: express-validator on all API routes
- **Security Headers**: Helmet middleware enabled
- **Environment Variables**: Secrets stored in .env, never committed
- **Dependency Auditing**: Regular npm audit recommended
- **HMAC Verification**: Webhook payloads verified with SHA-256 signatures
- **File Upload Restrictions**: .md, .txt, .json, .yaml, .yml only (10MB max)

## Dependency Updates

We recommend running `npm audit` regularly and keeping dependencies up to date:

```bash
npm audit
npm audit fix
```
