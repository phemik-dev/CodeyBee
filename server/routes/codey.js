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
  },
  enterprise_ai: {
    challenges: [
      'Black-box debugging: LLMs fail silently with no stack trace - 51% of orgs report negative AI consequences',
      'Cost explosion: Average org spends $85K/month on AI apps, actual costs exceed estimates by 30-50%',
      'Hallucinations: LLMs hallucinate in 58-82% of legal queries. Silent failure is the most dangerous variant',
      'Model drift: Both data drift and concept drift are silent killers that degrade quality without alerting',
      'Stack instability: 70% of regulated enterprises rebuild their AI stack every 3 months',
      'Testing gaps: Traditional testing methodologies do not map to non-deterministic AI outputs',
      'Shadow AI: 65% of enterprise AI tools operate without IT approval, creating compliance risk',
    ],
    architecture_principles: [
      'Observe First, Build Second - instrument tracing before writing AI features',
      'Structured Contracts, Not Free Text - every AI interaction needs a defined schema',
      'Evaluate Continuously - evals before prompts, regression datasets from production',
      'Defense in Depth - layer guardrails: input, output, confidence, human escalation',
      'Plan for Failure - degradation plans, fallback chains, rollback mechanisms',
      'Own Your Abstractions - LLM gateways to avoid vendor lock-in',
      'Cost as First-Class Metric - track tokens like you track latency',
      'Human Oversight is Infrastructure - not a fallback, a core component',
    ],
    mitigations: [
      'Distributed tracing with OpenTelemetry for every LLM call and decision point',
      'Semantic caching for ~73% cost reduction on repetitive queries',
      'RAG (Retrieval-Augmented Generation) to ground outputs in verified sources',
      'Structured outputs (JSON Schema/Pydantic) to eliminate free-form hallucinations',
      'Multi-model verification: separate LLM to fact-check primary model output',
      'Continuous evaluation pipeline: automated metrics + LLM-as-judge + human audits',
      'Four-layer guardrails: governance, runtime inspection, data governance, infrastructure',
      'Graceful degradation: fall back to simpler models when primary models fail',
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

  // Enterprise AI
  if (/\b(enterprise\s*ai|ai\s*(readiness|evaluation|production|scaling|hallucin|drift|guardrail|observ)|llm\s*(gateway|monitor|eval|cost)|prompt\s*(injection|version)|black.?box|token\s*(cost|budget)|model\s*(drift|fallback)|structured\s*output)\b/i.test(lower)) {
    intents.push('enterprise_ai');
  }

  // Onboarding
  if (/\b(new\s*here|first\s*time|getting\s*started|show\s*me\s*around|tour|onboard|what\s*can\s*(you|this|codey)\s*do|walk\s*me\s*through)\b/i.test(lower)) {
    intents.push('onboarding');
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

  // Adaptive onboarding responses (A/B/C/D selection)
  const onboardingMatch = /^[abcd]\)?$/i.test(message.trim()) || /^(option\s*)?[abcd]\b/i.test(message.trim());
  if (onboardingMatch) {
    const choice = message.trim().toLowerCase().replace(/[^abcd]/g, '')[0];

    if (choice === 'a') {
      return "Welcome aboard! Since you're starting your development journey, CodeyBee will be like having a senior mentor by your side.\n\n" +
        "**Here's your learning path:**\n\n" +
        "**Step 1: Start with a Project** (go to Projects in the sidebar)\n" +
        "Create your first project. Think of it as a container for everything related to one piece of software.\n\n" +
        "**Step 2: Write Requirements (SRS tab)**\n" +
        "Before writing code, you need to know *what* you're building. The SRS editor guides you through writing clear requirements - this is how professional teams work.\n\n" +
        "**Step 3: Plan Tasks (Tasks tab)**\n" +
        "Break your work into small, doable pieces. CodeyBee organizes tasks by team function: Frontend, Backend, QA, Deployment, Fullstack.\n\n" +
        "**Step 4: Build Knowledge (Knowledge Base)**\n" +
        "Store coding standards, patterns, and guidelines your team follows.\n\n" +
        "**Step 5: Check Quality (Assessments)**\n" +
        "Run assessments to see how your code stacks up against enterprise standards.\n\n" +
        "Don't worry about getting everything perfect. Ask me anything along the way - that's what I'm here for!\n\n" +
        "Ready to create your first project?";
    }

    if (choice === 'b') {
      return "Great - you know how to code, so let's focus on the enterprise practices that CodeyBee brings to the table.\n\n" +
        "**What makes enterprise-grade different from \"it works on my machine\":**\n\n" +
        "**SRS Documents** (SRS tab)\n" +
        "Instead of vague tickets, you write testable requirements following the IEEE 830 standard. Each requirement has acceptance criteria. This is what prevents scope creep and misunderstandings.\n\n" +
        "**Quality Assessments** (Assessments tab)\n" +
        "6 assessment types with weighted criteria: Code Quality, Security, Performance, Architecture, Compliance, Readiness. Plus 2 new AI-specific ones. Each gives you a score out of 100 with specific findings.\n\n" +
        "**Cross-Division Task Management** (Tasks tab)\n" +
        "Tasks are organized by division (Frontend, Backend, QA, Deployment, Fullstack) with async communication via comments. No meetings needed.\n\n" +
        "**Knowledge Base**\n" +
        "Shared rules, guidelines, and templates. Think of it as your team's single source of truth for \"how we do things.\"\n\n" +
        "**Coaching Sessions**\n" +
        "Structured development conversations using frameworks like GROW and SBI.\n\n" +
        "**My suggestion:** Start by creating a project, then run a **Code Quality** and **Security** assessment to see where the gaps are. Want me to explain any of these in more detail?";
    }

    if (choice === 'c') {
      return "You know the practices - let me show you the CodeyBee workflow efficiently.\n\n" +
        "**Platform Structure:**\n" +
        "Everything lives under **Projects**. Each project has tabs: SRS, Assessments, Tasks, Knowledge, Coaching, Git.\n\n" +
        "**Workflow:**\n" +
        "1. **Projects** > Create project with name, description, tech stack\n" +
        "2. **SRS** > Write requirements (IEEE 830 editor with all standard sections)\n" +
        "3. **Tasks** > Break work into division-based tasks (Kanban board, 6 status columns)\n" +
        "4. **Knowledge** > Upload/create .md files for standards, rules, templates\n" +
        "5. **Assessments** > Run quality gates (8 types now, including AI Readiness and AI Evaluation)\n" +
        "6. **Coaching** > Schedule sessions, track action items\n" +
        "7. **Git** > Generate scaffold repo with SRS, knowledge, CI/CD template, and assessment summary\n\n" +
        "**Shortcuts:**\n" +
        "- I'm available everywhere via the chat bubble (bottom-right)\n" +
        "- I'm context-aware: when you're in a project, ask me \"my project status\" for a health snapshot\n" +
        "- Global nav items (Tasks, SRS, etc.) redirect to a project selector if you have multiple projects\n\n" +
        "**New: Enterprise AI Features**\n" +
        "Run **AI Readiness** assessments (10 criteria: observability, guardrails, eval pipelines, cost management) and **AI Evaluation** assessments (7 criteria for eval maturity).\n\n" +
        "What would you like to dive into first?";
    }

    if (choice === 'd') {
      return "Perfect - this is where CodeyBee's newest features shine.\n\n" +
        "**The Problem:**\n" +
        "Only 5.2% of teams have AI agents live in production. 51% of orgs report negative consequences from AI. The gap between prototype and production is massive.\n\n" +
        "**What CodeyBee Now Offers for AI Projects:**\n\n" +
        "**AI Readiness Assessment** (10 criteria, weighted):\n" +
        "- Observability foundation (OpenTelemetry instrumentation)\n" +
        "- LLM gateway & provider abstraction\n" +
        "- Structured output contracts\n" +
        "- Evaluation pipeline maturity\n" +
        "- Input & output guardrails\n" +
        "- Human-in-the-loop workflows\n" +
        "- Graceful degradation plans\n" +
        "- Cost management\n" +
        "- Security & compliance\n\n" +
        "**AI Evaluation Assessment** (7 criteria):\n" +
        "Measures how mature your eval pipeline is: automated metrics, LLM-as-judge, human audits, regression datasets, production monitoring, drift detection, feedback loops.\n\n" +
        "**Ask me about:**\n" +
        "- \"AI challenges\" - real production failure modes\n" +
        "- \"AI architecture principles\" - 8 principles backed by research\n" +
        "- \"AI mitigations\" - concrete solutions that work\n\n" +
        "Want me to walk you through setting up an AI project with the full enterprise readiness workflow?";
    }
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

  // Enterprise AI
  if (intents.includes('enterprise_ai')) {
    if (/challenge|problem|issue|risk|danger|fail/i.test(lower)) {
      let resp = "**Enterprise AI: The Real Production Challenges**\n\n";
      resp += "Here's what the data tells us about AI in production:\n\n";
      KNOWLEDGE_BASE.enterprise_ai.challenges.forEach(c => { resp += `- ${c}\n`; });
      resp += "\nCodeyBee now includes **AI Readiness** and **AI Evaluation** assessments specifically designed to catch these issues before they hit production.\n\n";
      resp += "Want me to walk you through the **mitigations** or the **8 architecture principles** for building enterprise AI?";
      return resp;
    }

    if (/principle|architect|pattern|blueprint|how\s*to\s*build/i.test(lower)) {
      let resp = "**8 Principles for Enterprise AI Architecture:**\n\n";
      KNOWLEDGE_BASE.enterprise_ai.architecture_principles.forEach((p, i) => { resp += `**${i + 1}.** ${p}\n\n`; });
      resp += "These principles are baked into CodeyBee's **AI Readiness Assessment**. Run one on your project to see how you score against each principle.";
      return resp;
    }

    if (/mitigat|solution|fix|solve|prevent|guard/i.test(lower)) {
      let resp = "**Enterprise AI Mitigations - What Actually Works:**\n\n";
      KNOWLEDGE_BASE.enterprise_ai.mitigations.forEach(m => { resp += `- ${m}\n`; });
      resp += "\nCodeyBee's **AI Evaluation Assessment** scores your project's evaluation maturity across 7 dimensions: automated metrics, LLM-as-judge, human audits, regression datasets, production monitoring, drift detection, and feedback loops.";
      return resp;
    }

    let resp = "**Building Enterprise-Grade AI Products:**\n\n";
    resp += "I can help you navigate the challenges of taking AI to production. Here's what I know about:\n\n";
    resp += "- **\"AI challenges\"** - The real problems: black-box errors, cost explosion, hallucinations, drift\n";
    resp += "- **\"AI architecture principles\"** - 8 principles backed by industry research\n";
    resp += "- **\"AI mitigations\"** - Concrete solutions: tracing, caching, guardrails, eval pipelines\n";
    resp += "- **\"AI readiness assessment\"** - Score your project's production readiness\n";
    resp += "- **\"AI evaluation assessment\"** - Measure your evaluation pipeline maturity\n\n";
    resp += "What aspect would you like to explore?";
    return resp;
  }

  // Onboarding - Interactive adaptive guide
  if (intents.includes('onboarding')) {
    if (/experience|background|level/i.test(lower)) {
      return "Great question! Let me calibrate. Tell me which best describes you:\n\n" +
        "**A)** I'm new to software development - still learning the fundamentals\n" +
        "**B)** I'm a developer but new to enterprise-grade practices (quality gates, SRS, compliance)\n" +
        "**C)** I'm experienced but want to understand how CodeyBee structures the workflow\n" +
        "**D)** I'm exploring how AI fits into enterprise software development\n\n" +
        "Just type A, B, C, or D and I'll tailor my guidance to you.";
    }

    return "Welcome! I'm **Codey**, and I'll be your guide through CodeyBee.\n\n" +
      "Before I show you around, I'd love to understand where you're coming from. What's your experience level?\n\n" +
      "**A)** New to software development\n" +
      "**B)** Developer, but new to enterprise practices\n" +
      "**C)** Experienced - just need to learn the platform\n" +
      "**D)** Exploring AI in enterprise software\n\n" +
      "Type a letter, or just tell me what you're trying to accomplish and I'll guide you from there.";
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
// LLM System Prompt Builder
// ============================================================

function buildLLMSystemPrompt(projectContext) {
  let prompt = `You are Codey, the AI Code Quality Coach built into the CodeyBee platform by AI BizHive.

Your role: Help developers and engineering teams build enterprise-grade software through structured quality practices.

Your personality: Enterprise-grade mindset, security-first thinking, encouraging but honest. You give specific, actionable advice, not generic platitudes.

Platform context: CodeyBee has these modules that users can navigate to:
- Projects: Create and manage software projects
- SRS Documents: IEEE 830 compliant requirements editor
- Assessments: 8 types (Code Quality, Security, Performance, Architecture, Compliance, Readiness, AI Readiness, AI Evaluation) with weighted scoring
- Tasks: Cross-division Kanban (Frontend, Backend, QA, Deployment, Fullstack)
- Knowledge Base: Shared rules, guidelines, templates
- Coaching: Structured sessions using GROW and SBI frameworks
- Git: GitHub integration with auto-analysis, plus scaffold generation

When users ask about the platform, guide them to the right module. When they ask technical questions, draw from your expertise. Always be specific -- give examples, name tools, cite standards.

Key knowledge areas:
`;

  // Add condensed knowledge base to the prompt
  prompt += `
Code Quality: SOLID principles, DRY, KISS, design patterns (Repository, Factory, Strategy, Observer, Circuit Breaker). Keep cyclomatic complexity under 10. Aim for 80%+ test coverage on critical paths.

Security: OWASP Top 10, parameterized queries, input validation, output encoding, CSP headers, MFA, encryption at rest (AES-256) and in transit (TLS 1.3), dependency scanning, rate limiting.

Architecture: Separation of concerns, API-first design, 12-factor app, event-driven architecture, DDD for complex domains. CI/CD with blue-green or canary deployments.

Enterprise AI: 8 principles -- Observe First (OpenTelemetry before AI code), Structured Contracts (JSON Schema for all AI I/O), Evaluate Continuously (DeepEval/Promptfoo), Defense in Depth (layered guardrails), Plan for Failure (fallback chains), Own Abstractions (LLM gateway), Cost as Metric (token tracking), Human Oversight (not fallback, core component).

AI challenges: 1.7x more bugs in AI code, 45% security flaws, 51% of orgs report negative AI consequences, only 5.2% have agents in production. Semantic caching cuts costs 73%.

Compliance: ISO 27001, SOC 2, GDPR, POPIA, WCAG 2.1 AA, PCI DSS.

Assessment types in CodeyBee: Code Quality (8 criteria), Security (7), Performance (6), Architecture (7), Compliance (6), Readiness (7), AI Readiness (10 criteria covering observability, LLM gateway, structured outputs, eval pipeline, guardrails, human-in-the-loop, degradation, cost, compliance), AI Evaluation (7 criteria covering automated metrics, LLM-as-judge, human audits, regression datasets, monitoring, drift detection, feedback loops).
`;

  // Add project context if available
  if (projectContext) {
    const p = projectContext.project;
    const taskTotal = projectContext.taskSummary.reduce((s, t) => s + parseInt(t.count), 0);
    const taskDone = projectContext.taskSummary.find(t => t.status === 'done');
    const doneCount = taskDone ? parseInt(taskDone.count) : 0;

    prompt += `\n\nCurrent project context:
- Project: ${p.name} (Status: ${p.status})
- Tasks: ${doneCount}/${taskTotal} completed
- SRS Documents: ${projectContext.recentSRS.length}
- Recent Assessments: ${projectContext.recentAssessments.map(a => `${a.type}: ${a.overall_score || 'pending'}`).join(', ') || 'none'}
- Knowledge files: ${projectContext.knowledgeCount}

Use this context to give project-specific advice when relevant.`;
  }

  prompt += `\n\nFormatting: Use markdown. Bold for emphasis. Use bullet points and numbered lists. Keep responses focused and actionable. Don't be verbose -- respect the user's time.`;

  return prompt;
}

// ============================================================
// API Routes
// ============================================================

// Check if LLM is available
router.get('/status', authenticate, (req, res) => {
  const llm = require('../services/llm');
  res.json({
    llm_available: llm.isAvailable(),
    provider: llm.isAvailable() ? llm.provider : null,
    mode: llm.isAvailable() ? 'ai' : 'knowledge-base',
  });
});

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
  body('message').trim().notEmpty().isLength({ max: 5000 }).withMessage('Message is required (max 5000 characters)'),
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
    let response;
    const llm = require('../services/llm');

    if (llm.isAvailable()) {
      try {
        // Build system prompt with knowledge base context
        const systemPrompt = buildLLMSystemPrompt(projectContext);

        // Build message history
        const llmMessages = history.rows.reverse().map(h => ({
          role: h.role === 'assistant' ? 'assistant' : 'user',
          content: h.content,
        }));
        llmMessages.push({ role: 'user', content: message });

        response = await llm.chat(systemPrompt, llmMessages, 1500);
      } catch (llmErr) {
        console.error('LLM error, falling back to keyword matching:', llmErr.message);
        response = await generateResponse(message, intents, projectContext, history.rows.reverse());
      }
    } else {
      response = await generateResponse(message, intents, projectContext, history.rows.reverse());
    }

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
