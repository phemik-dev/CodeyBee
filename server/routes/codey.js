const express = require('express');
const { body, param } = require('express-validator');
const { query } = require('../db');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = express.Router();

// ============================================================
// Codey - AI Code Quality Coach
// Deeply integrated with platform context
// ============================================================

const CODEY_PERSONA = {
  name: 'Codey',
  role: 'AI Code Quality Coach',
  company: 'AI BizHive',
  traits: [
    'Enterprise-grade mindset',
    'Security-first thinking',
    'Modular architecture advocate',
    'Compliance-aware',
    'Encouraging but honest',
  ]
};

// Knowledge base - best practices, patterns, standards
const KNOWLEDGE_BASE = {
  code_quality: {
    principles: [
      'Follow SOLID principles: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion',
      'Keep cyclomatic complexity below 10 per function',
      'Aim for 80%+ test coverage on critical paths, 60%+ overall',
      'Use consistent naming conventions across the codebase',
      'Keep functions under 30 lines, classes under 300 lines',
      'Apply DRY (Don\'t Repeat Yourself) but avoid premature abstraction',
      'Write self-documenting code; add comments only for "why", not "what"',
      'Handle errors explicitly - never swallow exceptions silently',
      'Use dependency injection for testability',
      'Prefer composition over inheritance',
    ],
    patterns: [
      'Repository Pattern for data access abstraction',
      'Factory Pattern for complex object creation',
      'Observer/Event Pattern for decoupled communication',
      'Strategy Pattern for interchangeable algorithms',
      'Middleware Pattern for cross-cutting concerns',
      'Circuit Breaker for resilient external service calls',
    ],
    antipatterns: [
      'God Objects - classes that know/do too much',
      'Spaghetti Code - tangled, unstructured logic',
      'Copy-Paste Programming - duplicated code blocks',
      'Magic Numbers - unexplained numeric literals',
      'Premature Optimization - optimizing before profiling',
      'Feature Envy - methods that use other class data excessively',
    ]
  },
  security: {
    owasp_top10: [
      'A01: Broken Access Control - enforce least privilege, deny by default',
      'A02: Cryptographic Failures - use strong encryption, never roll your own crypto',
      'A03: Injection - parameterize queries, validate all inputs',
      'A04: Insecure Design - threat model early, use secure design patterns',
      'A05: Security Misconfiguration - harden defaults, remove unused features',
      'A06: Vulnerable Components - keep dependencies updated, audit regularly',
      'A07: Auth Failures - use MFA, strong password policies, secure session management',
      'A08: Data Integrity Failures - verify software updates, use CI/CD integrity checks',
      'A09: Logging Failures - log security events, monitor for anomalies',
      'A10: SSRF - validate and sanitize all URLs, use allowlists',
    ],
    practices: [
      'Input validation on all user-facing endpoints',
      'Output encoding to prevent XSS',
      'CSRF tokens on state-changing operations',
      'Rate limiting on authentication endpoints',
      'Security headers: CSP, HSTS, X-Frame-Options',
      'Secrets management - never hardcode credentials',
      'Regular dependency vulnerability scanning',
      'Principle of least privilege for all service accounts',
    ]
  },
  srs_guidance: {
    tips: [
      'Start with a clear purpose statement - why does this software exist?',
      'Define scope boundaries explicitly - what is NOT included is as important as what is',
      'Write requirements that are testable - each one should have a clear pass/fail criteria',
      'Use consistent terminology - define terms in the Definitions section',
      'Separate functional requirements (what it does) from non-functional (how well it does it)',
      'Include acceptance criteria for every major feature',
      'Version your SRS and track all changes in revision history',
      'Keep requirements atomic - one requirement per item, not compound statements',
      'Use MoSCoW prioritization: Must, Should, Could, Won\'t',
      'Include user personas and scenarios to ground abstract requirements',
    ],
    sections: {
      introduction: 'Set the stage - what is this document, who is it for, what references are used',
      purpose: 'Why does this system need to exist? What problem does it solve?',
      scope: 'Clear boundaries - what\'s in scope and what\'s explicitly out of scope',
      functional: 'Describe WHAT the system does - features, behaviors, data handling',
      non_functional: 'Describe HOW WELL - performance, security, scalability, availability targets',
      constraints: 'Technical, regulatory, or business constraints that limit design choices',
      acceptance: 'How will we know it\'s done? Measurable criteria for each requirement',
    }
  },
  architecture: {
    principles: [
      'Separation of Concerns - each module has one clear responsibility',
      'Loose Coupling - modules should depend on abstractions, not implementations',
      'High Cohesion - related functionality grouped together',
      'API-First Design - define contracts before implementation',
      'Infrastructure as Code - reproducible, version-controlled environments',
      'Twelve-Factor App methodology for cloud-native services',
      'Event-Driven Architecture for async, scalable systems',
      'Domain-Driven Design for complex business logic',
    ],
    deployment: [
      'CI/CD pipeline with automated testing gates',
      'Blue-green or canary deployments for zero-downtime releases',
      'Container-based deployments for consistency across environments',
      'Infrastructure as Code with Terraform or Pulumi',
      'Centralized logging with ELK or similar stack',
      'Application Performance Monitoring (APM)',
      'Automated rollback procedures',
      'Environment parity - dev, staging, prod should mirror each other',
    ]
  },
  coaching: {
    feedback_frameworks: [
      'SBI Model: Situation, Behavior, Impact - for specific feedback',
      'GROW Model: Goal, Reality, Options, Will - for coaching conversations',
      'Start-Stop-Continue: simple framework for retrospective feedback',
    ],
    team_practices: [
      'Code reviews should focus on architecture and logic, not style (use linters for that)',
      'Pair programming for knowledge transfer and complex problem solving',
      'Architecture Decision Records (ADRs) for documenting design choices',
      'Regular retrospectives to continuously improve processes',
      'Blameless post-mortems when things go wrong',
      'Technical debt register - track it, plan for it, reduce it',
    ]
  },
  compliance: {
    standards: [
      'ISO 27001 - Information Security Management',
      'SOC 2 Type II - Service Organization Controls',
      'GDPR - General Data Protection Regulation (EU)',
      'POPIA - Protection of Personal Information Act (South Africa)',
      'WCAG 2.1 AA - Web Content Accessibility Guidelines',
      'PCI DSS - Payment Card Industry Data Security Standard',
    ],
    enterprise_readiness: [
      'Comprehensive audit logging with tamper detection',
      'Role-Based Access Control (RBAC) with least privilege',
      'Data encryption at rest (AES-256) and in transit (TLS 1.3)',
      'Automated backup and disaster recovery procedures',
      'SLA-backed uptime guarantees with monitoring',
      'Incident response plan documented and rehearsed',
      'Change management process with approval workflows',
      'Vulnerability management program with regular scanning',
    ]
  }
};

// Intent detection
function detectIntent(message) {
  const lower = message.toLowerCase();
  const intents = [];

  // Greetings
  if (/^(hi|hello|hey|good\s*(morning|afternoon|evening)|howdy|yo|sup|greetings)/i.test(lower)) {
    intents.push('greeting');
  }

  // SRS related
  if (/\b(srs|software requirements?|requirements?\s*(spec|document)|write.*requirements?|create.*srs|draft.*srs|purpose\s*section|scope\s*section|functional\s*req|non.?functional|acceptance\s*criteria)\b/i.test(lower)) {
    intents.push('srs');
  }

  // Code quality
  if (/\b(code\s*quality|clean\s*code|best\s*practice|refactor|code\s*review|code\s*smell|technical\s*debt|solid|dry|kiss|yagni|design\s*pattern|anti.?pattern)\b/i.test(lower)) {
    intents.push('code_quality');
  }

  // Security
  if (/\b(secur|owasp|vulnerab|injection|xss|csrf|auth(entication|orization)|encrypt|penetration|pen\s*test|threat|attack|exploit)\b/i.test(lower)) {
    intents.push('security');
  }

  // Architecture
  if (/\b(architect|microservice|monolith|api\s*design|system\s*design|infrastructure|deploy|ci.?cd|docker|kubernetes|cloud|devops|scalab)\b/i.test(lower)) {
    intents.push('architecture');
  }

  // Assessment
  if (/\b(assess|evaluat|scor|audit|review|quality\s*gate|check|criteria|readiness|compliance\s*check)\b/i.test(lower)) {
    intents.push('assessment');
  }

  // Tasks / workflow
  if (/\b(task|kanban|sprint|agile|workflow|assign|priority|backlog|blocker|division|team\s*work|async)\b/i.test(lower)) {
    intents.push('tasks');
  }

  // Coaching
  if (/\b(coach|mentor|learn|improve|grow|feedback|retrospective|performance|skills?\s*(gap|develop))\b/i.test(lower)) {
    intents.push('coaching');
  }

  // Git
  if (/\b(git|repo|repository|commit|branch|merge|pull\s*request|version\s*control|generate\s*repo)\b/i.test(lower)) {
    intents.push('git');
  }

  // Compliance / Enterprise
  if (/\b(comply|compliance|iso|soc\s*2|gdpr|popia|pci|hipaa|enterprise|regulated|audit|govern)\b/i.test(lower)) {
    intents.push('compliance');
  }

  // Testing
  if (/\b(test|unit\s*test|integration\s*test|e2e|end.to.end|tdd|bdd|coverage|jest|mocha|cypress|playwright)\b/i.test(lower)) {
    intents.push('testing');
  }

  // Platform help
  if (/\b(how\s*(do|can|to)|help|what\s*(is|are|does)|explain|show\s*me|guide|tutorial|where|feature)\b/i.test(lower)) {
    intents.push('help');
  }

  // Project-specific questions
  if (/\b(my\s*project|this\s*project|project\s*(status|progress|health)|overview)\b/i.test(lower)) {
    intents.push('project_context');
  }

  if (intents.length === 0) intents.push('general');
  return intents;
}

// Fetch project context for contextual responses
async function getProjectContext(projectId) {
  if (!projectId) return null;
  try {
    const project = await query('SELECT * FROM projects WHERE id = $1', [projectId]);
    if (project.rows.length === 0) return null;

    const tasks = await query('SELECT status, COUNT(*) as count FROM tasks WHERE project_id = $1 GROUP BY status', [projectId]);
    const srs = await query('SELECT id, title, status, version FROM srs_documents WHERE project_id = $1 ORDER BY updated_at DESC LIMIT 3', [projectId]);
    const assessments = await query('SELECT type, overall_score, passed FROM assessments WHERE project_id = $1 ORDER BY created_at DESC LIMIT 5', [projectId]);
    const knowledge = await query('SELECT COUNT(*) as count FROM knowledge_files WHERE project_id = $1', [projectId]);

    return {
      project: project.rows[0],
      taskSummary: tasks.rows,
      recentSRS: srs.rows,
      recentAssessments: assessments.rows,
      knowledgeCount: parseInt(knowledge.rows[0].count),
    };
  } catch (e) {
    return null;
  }
}

// Generate Codey's response
async function generateResponse(message, intents, projectContext, conversationHistory) {
  const responses = [];
  const lower = message.toLowerCase();

  // Greeting
  if (intents.includes('greeting')) {
    const greetings = [
      "Hey there! I'm **Codey**, your AI Code Quality Coach. How can I help you build better code today?",
      "Hello! Codey here, ready to help. Whether it's SRS writing, code quality, assessments, or architecture - I've got you covered. What are you working on?",
      "Hi! Welcome to CodeyBee. I'm Codey, and I'm here to help your team ship enterprise-grade software. What can I help with?",
      "Hey! Codey at your service. I can help with requirements, code reviews, security best practices, and more. What's on your mind?",
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  // Project context
  if (intents.includes('project_context') && projectContext) {
    const p = projectContext.project;
    const taskTotal = projectContext.taskSummary.reduce((s, t) => s + parseInt(t.count), 0);
    const taskDone = projectContext.taskSummary.find(t => t.status === 'done');
    const doneCount = taskDone ? parseInt(taskDone.count) : 0;
    const progress = taskTotal > 0 ? Math.round((doneCount / taskTotal) * 100) : 0;

    let resp = `Here's a snapshot of **${p.name}**:\n\n`;
    resp += `**Status:** ${p.status}\n`;
    resp += `**Tasks:** ${doneCount}/${taskTotal} completed (${progress}%)\n`;

    if (projectContext.recentSRS.length > 0) {
      resp += `**SRS Documents:** ${projectContext.recentSRS.length} document(s)\n`;
      projectContext.recentSRS.forEach(s => {
        resp += `  - ${s.title} (v${s.version}, ${s.status})\n`;
      });
    }

    if (projectContext.recentAssessments.length > 0) {
      resp += `\n**Recent Assessments:**\n`;
      projectContext.recentAssessments.forEach(a => {
        const icon = a.passed ? '✅' : a.overall_score ? '⚠️' : '📋';
        resp += `  ${icon} ${a.type}: ${a.overall_score ? a.overall_score + '/100' : 'Pending'}\n`;
      });
    }

    resp += `**Knowledge Base:** ${projectContext.knowledgeCount} file(s)\n`;

    // Recommendations
    resp += `\n**My recommendations:**\n`;
    if (projectContext.recentSRS.length === 0) {
      resp += `- 📝 Start by creating an SRS document to define your requirements clearly\n`;
    }
    if (projectContext.recentAssessments.length === 0) {
      resp += `- 🔍 Run a code quality assessment to establish your baseline\n`;
    }
    const blocked = projectContext.taskSummary.find(t => t.status === 'blocked');
    if (blocked) {
      resp += `- 🚧 You have ${blocked.count} blocked task(s) - these need attention\n`;
    }
    if (progress < 50 && taskTotal > 0) {
      resp += `- 💪 Task completion is at ${progress}% - consider reviewing priorities\n`;
    }

    return resp;
  }

  // SRS guidance
  if (intents.includes('srs')) {
    if (/write|create|draft|start|new|help.*srs|how.*srs/i.test(lower)) {
      let resp = "Great question! Here's how to write an effective SRS document:\n\n";
      resp += "**Step-by-step approach:**\n\n";
      resp += "1. **Start with Purpose & Scope** - Why does this system exist? What are its boundaries?\n";
      resp += "2. **Define your users** - Who are the stakeholders? What are their characteristics?\n";
      resp += "3. **List Functional Requirements** - What must the system DO? Be specific and testable.\n";
      resp += "   - Use the format: *\"The system shall [verb] [object] when [condition]\"*\n";
      resp += "4. **Define Non-Functional Requirements** - Performance, security, scalability targets\n";
      resp += "   - Example: *\"API response time shall be < 200ms at P95 under 1000 concurrent users\"*\n";
      resp += "5. **Set Acceptance Criteria** - How will you know each requirement is met?\n";
      resp += "6. **Document Constraints** - Technical, business, or regulatory limitations\n\n";
      resp += "**Pro tips:**\n";
      KNOWLEDGE_BASE.srs_guidance.tips.slice(0, 4).forEach(t => { resp += `- ${t}\n`; });
      resp += "\nYou can create an SRS in the **SRS tab** of your project. I've built the editor to follow the IEEE 830 / ISO 29148 standard.";
      return resp;
    }

    if (/functional\s*req/i.test(lower)) {
      return "**Writing Great Functional Requirements:**\n\n" +
        "Use this template: *\"The system shall [action] [object] [condition/qualifier]\"*\n\n" +
        "**Good examples:**\n" +
        "- \"The system shall allow users to reset their password via email verification\"\n" +
        "- \"The system shall generate a PDF report containing all assessment scores within 5 seconds\"\n" +
        "- \"The system shall reject login attempts after 5 consecutive failures and lock the account for 15 minutes\"\n\n" +
        "**Bad examples (too vague):**\n" +
        "- ❌ \"The system should be user-friendly\"\n" +
        "- ❌ \"Handle errors properly\"\n" +
        "- ❌ \"Must be fast\"\n\n" +
        "**Each requirement should be:**\n" +
        "- **Atomic** - one thing per requirement\n" +
        "- **Testable** - you can write a test for it\n" +
        "- **Traceable** - linked to a business need\n" +
        "- **Prioritized** - MoSCoW: Must/Should/Could/Won't";
    }

    if (/non.?functional/i.test(lower)) {
      return "**Non-Functional Requirements (Quality Attributes):**\n\n" +
        "These define HOW WELL the system performs, not what it does.\n\n" +
        "**Categories to cover:**\n\n" +
        "**Performance:**\n" +
        "- Response time targets (e.g., P95 < 200ms)\n" +
        "- Throughput (e.g., 10,000 requests/minute)\n" +
        "- Concurrent user capacity\n\n" +
        "**Security:**\n" +
        "- Authentication requirements (MFA, SSO)\n" +
        "- Data encryption standards (AES-256, TLS 1.3)\n" +
        "- Compliance requirements (GDPR, SOC 2)\n\n" +
        "**Reliability:**\n" +
        "- Uptime SLA (e.g., 99.9%)\n" +
        "- Recovery Time Objective (RTO)\n" +
        "- Recovery Point Objective (RPO)\n\n" +
        "**Scalability:**\n" +
        "- Expected growth rate\n" +
        "- Auto-scaling requirements\n" +
        "- Data volume projections\n\n" +
        "**Maintainability:**\n" +
        "- Code coverage thresholds\n" +
        "- Documentation standards\n" +
        "- Deployment frequency targets";
    }

    let resp = "I can help with SRS documents! Here are some tips:\n\n";
    KNOWLEDGE_BASE.srs_guidance.tips.slice(0, 5).forEach(t => { resp += `- ${t}\n`; });
    resp += "\nAsk me about specific sections like **functional requirements**, **non-functional requirements**, **acceptance criteria**, or **scope definition**.";
    return resp;
  }

  // Code quality
  if (intents.includes('code_quality')) {
    if (/solid/i.test(lower)) {
      return "**SOLID Principles Explained:**\n\n" +
        "**S - Single Responsibility:**\n" +
        "A class should have only one reason to change. If your class is doing authentication AND email sending, split it.\n\n" +
        "**O - Open/Closed:**\n" +
        "Open for extension, closed for modification. Use interfaces and inheritance to add behavior without changing existing code.\n\n" +
        "**L - Liskov Substitution:**\n" +
        "Subtypes must be substitutable for their base types. If it looks like a duck but needs batteries, your abstraction is wrong.\n\n" +
        "**I - Interface Segregation:**\n" +
        "Don't force clients to depend on methods they don't use. Many specific interfaces > one fat interface.\n\n" +
        "**D - Dependency Inversion:**\n" +
        "Depend on abstractions, not concretions. High-level modules shouldn't depend on low-level modules.";
    }

    if (/design\s*pattern/i.test(lower)) {
      let resp = "**Key Design Patterns for Enterprise Development:**\n\n";
      KNOWLEDGE_BASE.code_quality.patterns.forEach(p => { resp += `- ${p}\n`; });
      resp += "\nWhich pattern would you like me to explain in detail?";
      return resp;
    }

    if (/anti.?pattern|code\s*smell/i.test(lower)) {
      let resp = "**Common Anti-Patterns to Avoid:**\n\n";
      KNOWLEDGE_BASE.code_quality.antipatterns.forEach(p => { resp += `- ${p}\n`; });
      resp += "\n**How to fix them:**\n";
      resp += "1. Run regular code quality assessments (use the Assessments tab!)\n";
      resp += "2. Establish coding standards in your Knowledge Base\n";
      resp += "3. Enforce through code reviews and automated linting\n";
      resp += "4. Track technical debt and allocate time to address it";
      return resp;
    }

    if (/review|how.*review/i.test(lower)) {
      return "**Code Review Best Practices:**\n\n" +
        "**What to look for:**\n" +
        "1. **Logic errors** - Does the code do what it's supposed to?\n" +
        "2. **Edge cases** - What happens with empty inputs, nulls, maximums?\n" +
        "3. **Security** - Input validation, auth checks, data exposure\n" +
        "4. **Performance** - N+1 queries, unnecessary loops, missing indexes\n" +
        "5. **Readability** - Can a new team member understand this?\n" +
        "6. **Tests** - Are the new changes covered by tests?\n\n" +
        "**Code Review Etiquette:**\n" +
        "- Review the code, not the person\n" +
        "- Explain *why*, not just what to change\n" +
        "- Praise good work, not just flag issues\n" +
        "- Use suggestions, not demands\n" +
        "- Keep reviews under 400 lines if possible\n" +
        "- Respond within 24 hours";
    }

    let resp = "**Code Quality Best Practices:**\n\n";
    KNOWLEDGE_BASE.code_quality.principles.slice(0, 6).forEach(p => { resp += `- ${p}\n`; });
    resp += "\nAsk me about **SOLID principles**, **design patterns**, **anti-patterns**, or **code reviews** for deeper guidance.";
    return resp;
  }

  // Security
  if (intents.includes('security')) {
    if (/owasp/i.test(lower)) {
      let resp = "**OWASP Top 10 (2021) - Quick Reference:**\n\n";
      KNOWLEDGE_BASE.security.owasp_top10.forEach(item => { resp += `- ${item}\n`; });
      resp += "\nWhich vulnerability would you like to dive deeper into?";
      return resp;
    }

    if (/injection|sql|xss/i.test(lower)) {
      return "**Preventing Injection Attacks:**\n\n" +
        "**SQL Injection:**\n" +
        "- Always use parameterized queries / prepared statements\n" +
        "- Never concatenate user input into SQL strings\n" +
        "- Use an ORM with parameterized query support\n" +
        "- Apply principle of least privilege to DB accounts\n\n" +
        "**XSS (Cross-Site Scripting):**\n" +
        "- Encode output based on context (HTML, JS, URL, CSS)\n" +
        "- Use Content Security Policy (CSP) headers\n" +
        "- Sanitize HTML input with a whitelist-based sanitizer\n" +
        "- Use framework auto-escaping (React does this by default)\n\n" +
        "**Command Injection:**\n" +
        "- Avoid `exec()` and `eval()` with user input\n" +
        "- Use parameterized APIs instead of shell commands\n" +
        "- Whitelist allowed characters/values";
    }

    let resp = "**Security Best Practices:**\n\n";
    KNOWLEDGE_BASE.security.practices.forEach(p => { resp += `- ${p}\n`; });
    resp += "\nAsk me about **OWASP Top 10**, **injection prevention**, **authentication**, or **encryption** for specifics.";
    return resp;
  }

  // Architecture
  if (intents.includes('architecture')) {
    if (/deploy|ci.?cd|pipeline/i.test(lower)) {
      let resp = "**Deployment & CI/CD Best Practices:**\n\n";
      KNOWLEDGE_BASE.architecture.deployment.forEach(p => { resp += `- ${p}\n`; });
      resp += "\n**Suggested CI/CD Pipeline Stages:**\n";
      resp += "1. 🔍 Lint & Static Analysis\n";
      resp += "2. 🧪 Unit Tests\n";
      resp += "3. 🔗 Integration Tests\n";
      resp += "4. 🔒 Security Scan (SAST/DAST)\n";
      resp += "5. 📦 Build & Package\n";
      resp += "6. 🚀 Deploy to Staging\n";
      resp += "7. ✅ Smoke Tests\n";
      resp += "8. 📊 Performance Tests\n";
      resp += "9. 🎯 Deploy to Production\n";
      resp += "10. 📡 Post-deployment Monitoring";
      return resp;
    }

    if (/microservice|monolith/i.test(lower)) {
      return "**Microservices vs Monolith - Decision Guide:**\n\n" +
        "**Start with a Monolith when:**\n" +
        "- Small team (< 10 developers)\n" +
        "- Domain boundaries aren't clear yet\n" +
        "- You need to ship fast and iterate\n" +
        "- Simple deployment requirements\n\n" +
        "**Consider Microservices when:**\n" +
        "- Multiple teams need independent deployment cycles\n" +
        "- Different parts need different scaling\n" +
        "- Clear, stable domain boundaries exist\n" +
        "- You have the DevOps maturity to manage them\n\n" +
        "**The pragmatic approach:** Start as a well-structured monolith with clear module boundaries. Extract to microservices when you have a proven need.\n\n" +
        "AI BizHive recommends the **Modular Monolith** pattern for most projects - you get clean boundaries without distributed system complexity.";
    }

    let resp = "**Architecture Principles:**\n\n";
    KNOWLEDGE_BASE.architecture.principles.forEach(p => { resp += `- ${p}\n`; });
    resp += "\nAsk me about **deployment**, **CI/CD pipelines**, **microservices vs monolith**, or **API design**.";
    return resp;
  }

  // Assessment guidance
  if (intents.includes('assessment')) {
    if (/how.*assess|run.*assess|start.*assess/i.test(lower)) {
      return "**Running Assessments in CodeyBee:**\n\n" +
        "Go to your project's **Assessments** tab and choose from these types:\n\n" +
        "1. **Code Quality** - Standards, modularity, testing, complexity\n" +
        "2. **Security** - OWASP coverage, auth, encryption, vulnerability management\n" +
        "3. **Performance** - Response times, resource usage, query optimization\n" +
        "4. **Architecture** - Design patterns, API design, deployment readiness\n" +
        "5. **Compliance** - GDPR/POPIA, accessibility, audit trails\n" +
        "6. **Readiness** - Overall deployment readiness check\n\n" +
        "**Each assessment comes with pre-built criteria** based on enterprise standards. Score each criterion 0-100, add findings and recommendations.\n\n" +
        "**Pass threshold:** 70/100. I recommend running all 6 types before generating your Git repository to ensure enterprise readiness.";
    }

    return "**Assessment Filter System:**\n\n" +
      "CodeyBee provides 6 assessment types to ensure your code meets enterprise standards:\n\n" +
      "- **Code Quality** - Is the code clean, tested, and maintainable?\n" +
      "- **Security** - Are we protected against common vulnerabilities?\n" +
      "- **Performance** - Will it handle the expected load?\n" +
      "- **Architecture** - Is the design sound and scalable?\n" +
      "- **Compliance** - Does it meet regulatory requirements?\n" +
      "- **Readiness** - Is everything ready for production deployment?\n\n" +
      "Run assessments regularly throughout development, not just at the end. Would you like tips on any specific assessment type?";
  }

  // Tasks/workflow
  if (intents.includes('tasks')) {
    if (/async|division|cross.?team|workflow/i.test(lower)) {
      return "**Async Cross-Division Workflow in CodeyBee:**\n\n" +
        "CodeyBee organizes tasks by **division** so each team can work independently:\n\n" +
        "- **Frontend** - UI components, user experience, client-side logic\n" +
        "- **Backend** - APIs, business logic, data processing\n" +
        "- **Deployment** - CI/CD, infrastructure, monitoring\n" +
        "- **QA** - Testing, quality gates, bug tracking\n" +
        "- **Fullstack** - Cross-cutting concerns\n\n" +
        "**Async Communication Tips:**\n" +
        "1. Use **task comments** for async discussions (no meetings needed!)\n" +
        "2. Set clear **dependencies** between tasks across divisions\n" +
        "3. Use **priority levels** (1=Critical to 5=Low) to communicate urgency\n" +
        "4. Mark tasks as **blocked** when waiting on another division\n" +
        "5. Review the **Kanban board** daily for each division\n\n" +
        "This approach ensures each division can move independently while staying aligned.";
    }

    return "**Task Management Tips:**\n\n" +
      "- Break work into small, actionable tasks (1-3 days each)\n" +
      "- Assign each task to a specific **division** for accountability\n" +
      "- Use **priorities**: 1 (Critical) through 5 (Low)\n" +
      "- Track progress on the **Kanban board**\n" +
      "- Use **comments** for async team communication\n" +
      "- Move blocked items to **Blocked** status with a comment explaining why\n\n" +
      "Ask me about **async workflows** or **cross-division collaboration** for more details.";
  }

  // Coaching
  if (intents.includes('coaching')) {
    let resp = "**Coaching & Team Development:**\n\n";
    resp += "**Coaching Frameworks:**\n";
    KNOWLEDGE_BASE.coaching.feedback_frameworks.forEach(f => { resp += `- ${f}\n`; });
    resp += "\n**Team Practices:**\n";
    KNOWLEDGE_BASE.coaching.team_practices.forEach(p => { resp += `- ${p}\n`; });
    resp += "\nUse the **Coaching** tab in your project to schedule sessions, track action items, and document growth areas.";
    return resp;
  }

  // Git
  if (intents.includes('git')) {
    return "**Git Repository Generation:**\n\n" +
      "CodeyBee can generate a complete project repository for you! Here's what's included:\n\n" +
      "- **Project scaffold** - Source directories, config files, README\n" +
      "- **SRS documentation** - All your SRS documents in markdown format\n" +
      "- **Knowledge base** - Your skills, rules, and guidelines\n" +
      "- **Assessment summary** - Record of quality gate results\n" +
      "- **CI/CD pipeline** - GitHub Actions workflow template\n" +
      "- **.gitignore** - Properly configured for your tech stack\n" +
      "- **Branching** - `main` and `develop` branches created\n\n" +
      "Go to your project's **Git** tab and click **Generate Repository**. You can then download it as a ZIP.\n\n" +
      "**Best practice:** Run all 6 assessments and get passing scores before generating your final repo.";
  }

  // Compliance
  if (intents.includes('compliance')) {
    let resp = "**Enterprise Compliance & Standards:**\n\n";
    resp += "**Key Standards:**\n";
    KNOWLEDGE_BASE.compliance.standards.forEach(s => { resp += `- ${s}\n`; });
    resp += "\n**Enterprise Readiness Checklist:**\n";
    KNOWLEDGE_BASE.compliance.enterprise_readiness.forEach(r => { resp += `- ${r}\n`; });
    resp += "\nUse the **Compliance Assessment** to evaluate your project against these standards.";
    return resp;
  }

  // Testing
  if (intents.includes('testing')) {
    return "**Testing Strategy for Enterprise Software:**\n\n" +
      "**Testing Pyramid:**\n" +
      "```\n" +
      "        /  E2E  \\          (few, slow, expensive)\n" +
      "       / Integr. \\        (moderate amount)\n" +
      "      /   Unit    \\       (many, fast, cheap)\n" +
      "```\n\n" +
      "**Unit Tests** (70% of tests):\n" +
      "- Test individual functions/methods in isolation\n" +
      "- Mock external dependencies\n" +
      "- Should run in < 1 second per test\n\n" +
      "**Integration Tests** (20%):\n" +
      "- Test module interactions and API endpoints\n" +
      "- Test database queries with a test database\n" +
      "- Verify authentication/authorization flows\n\n" +
      "**E2E Tests** (10%):\n" +
      "- Test critical user journeys end-to-end\n" +
      "- Login → core workflow → expected outcome\n" +
      "- Run in CI before deployment\n\n" +
      "**Coverage targets:**\n" +
      "- Critical business logic: 90%+\n" +
      "- API endpoints: 80%+\n" +
      "- Overall: 70%+";
  }

  // Help with platform
  if (intents.includes('help')) {
    if (/what.*codey|who.*you|about.*you/i.test(lower)) {
      return "I'm **Codey**, your AI Code Quality Coach built into the CodeyBee platform by **AI BizHive**.\n\n" +
        "**What I can help with:**\n" +
        "- 📝 Writing SRS documents (requirements, acceptance criteria)\n" +
        "- 🔍 Code quality best practices and design patterns\n" +
        "- 🔒 Security guidance (OWASP, encryption, auth)\n" +
        "- 🏗️ Architecture decisions and deployment strategies\n" +
        "- 📊 Running and interpreting assessments\n" +
        "- 📋 Task management and async workflows\n" +
        "- 🎓 Coaching frameworks and team development\n" +
        "- 🗂️ Git repository generation\n" +
        "- ✅ Compliance and enterprise readiness\n\n" +
        "I'm context-aware - if you're in a project, I can give you specific insights about your project's health and progress.\n\n" +
        "Just ask me anything about building enterprise-grade software!";
    }

    return "**Here's what I can help you with:**\n\n" +
      "- **\"Help me write an SRS\"** - Guidance on requirements specification\n" +
      "- **\"Code quality best practices\"** - SOLID, patterns, anti-patterns\n" +
      "- **\"Security advice\"** - OWASP Top 10, injection prevention\n" +
      "- **\"How to run an assessment\"** - Quality gate walkthrough\n" +
      "- **\"Architecture advice\"** - Microservices, CI/CD, deployment\n" +
      "- **\"Task workflow tips\"** - Async team collaboration\n" +
      "- **\"Coaching frameworks\"** - Team development and feedback\n" +
      "- **\"My project status\"** - Context-aware project insights\n" +
      "- **\"Compliance standards\"** - ISO, SOC 2, GDPR, POPIA\n" +
      "- **\"Testing strategy\"** - Unit, integration, E2E testing\n\n" +
      "Try asking a question about any of these topics!";
  }

  // General / fallback
  const generalResponses = [
    "I'm here to help you build enterprise-grade software. You can ask me about:\n\n" +
    "- **SRS writing** - Requirements specification guidance\n" +
    "- **Code quality** - Best practices, SOLID, design patterns\n" +
    "- **Security** - OWASP, vulnerability prevention\n" +
    "- **Architecture** - System design, deployment strategies\n" +
    "- **Assessments** - Quality gates and scoring\n" +
    "- **Testing** - Test strategy and coverage\n" +
    "- **Compliance** - Enterprise standards and regulations\n\n" +
    "What would you like to explore?",
  ];

  return generalResponses[Math.floor(Math.random() * generalResponses.length)];
}

// ============================================================
// API Routes
// ============================================================

// List conversations
router.get('/conversations', authenticate, async (req, res) => {
  try {
    const result = await query(
      'SELECT * FROM chat_conversations WHERE user_id = $1 ORDER BY updated_at DESC LIMIT 50',
      [req.user.id]
    );
    res.json({ conversations: result.rows });
  } catch (err) {
    console.error('List conversations error:', err);
    res.status(500).json({ error: 'Failed to fetch conversations' });
  }
});

// Create conversation
router.post('/conversations', authenticate, [
  body('project_id').optional().isUUID(),
  body('title').optional().trim().escape(),
], validate, async (req, res) => {
  try {
    const { project_id, title } = req.body;
    const result = await query(
      'INSERT INTO chat_conversations (user_id, project_id, title) VALUES ($1, $2, $3) RETURNING *',
      [req.user.id, project_id || null, title || 'New Conversation']
    );
    res.status(201).json({ conversation: result.rows[0] });
  } catch (err) {
    console.error('Create conversation error:', err);
    res.status(500).json({ error: 'Failed to create conversation' });
  }
});

// Get conversation messages
router.get('/conversations/:id/messages', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    const result = await query(
      'SELECT * FROM chat_messages WHERE conversation_id = $1 ORDER BY created_at ASC',
      [req.params.id]
    );
    res.json({ messages: result.rows });
  } catch (err) {
    console.error('Get messages error:', err);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Send message to Codey
router.post('/chat', authenticate, [
  body('message').trim().notEmpty().withMessage('Message is required'),
  body('conversation_id').optional().isUUID(),
  body('project_id').optional().isUUID(),
], validate, async (req, res) => {
  try {
    const { message, conversation_id, project_id } = req.body;

    // Create or get conversation
    let convId = conversation_id;
    if (!convId) {
      const conv = await query(
        'INSERT INTO chat_conversations (user_id, project_id, title) VALUES ($1, $2, $3) RETURNING id',
        [req.user.id, project_id || null, message.substring(0, 100)]
      );
      convId = conv.rows[0].id;
    }

    // Save user message
    await query(
      'INSERT INTO chat_messages (conversation_id, role, content) VALUES ($1, $2, $3)',
      [convId, 'user', message]
    );

    // Get conversation history for context
    const history = await query(
      'SELECT role, content FROM chat_messages WHERE conversation_id = $1 ORDER BY created_at DESC LIMIT 10',
      [convId]
    );

    // Detect intent and get project context
    const intents = detectIntent(message);
    const projectContext = await getProjectContext(project_id);

    // Generate Codey's response
    const response = await generateResponse(message, intents, projectContext, history.rows.reverse());

    // Save assistant message
    await query(
      'INSERT INTO chat_messages (conversation_id, role, content, context) VALUES ($1, $2, $3, $4)',
      [convId, 'assistant', response, JSON.stringify({ intents })]
    );

    // Update conversation
    await query('UPDATE chat_conversations SET updated_at = NOW() WHERE id = $1', [convId]);

    res.json({
      conversation_id: convId,
      response,
      intents,
    });
  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({ error: 'Codey encountered an error. Please try again.' });
  }
});

// Delete conversation
router.delete('/conversations/:id', authenticate, [param('id').isUUID()], validate, async (req, res) => {
  try {
    await query('DELETE FROM chat_conversations WHERE id = $1 AND user_id = $2', [req.params.id, req.user.id]);
    res.json({ message: 'Conversation deleted' });
  } catch (err) {
    console.error('Delete conversation error:', err);
    res.status(500).json({ error: 'Failed to delete conversation' });
  }
});

module.exports = router;
