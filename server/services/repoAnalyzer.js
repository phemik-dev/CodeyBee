class RepoAnalyzer {
  constructor(repoData, tree, languages, packageJson, branches, branchProtection) {
    this.repo = repoData;
    this.tree = tree;
    this.files = tree && tree.tree ? tree.tree.map((f) => f.path) : [];
    this.languages = languages || {};
    this.packageJson = packageJson;
    this.branches = branches || [];
    this.branchProtection = branchProtection;
  }

  // Check if files matching a pattern exist
  hasFiles(patterns) {
    return patterns.some((pattern) => {
      if (pattern.includes('*')) {
        const regex = new RegExp(pattern.replace(/\*/g, '.*'));
        return this.files.some((f) => regex.test(f));
      }
      return this.files.some((f) => f === pattern || f.endsWith('/' + pattern));
    });
  }

  countFiles(patterns) {
    return this.files.filter((f) =>
      patterns.some((p) => {
        if (p.includes('*')) return new RegExp(p.replace(/\*/g, '.*')).test(f);
        return f === p || f.endsWith('/' + p) || f.includes(p);
      })
    ).length;
  }

  analyzeCodeQuality() {
    const results = [];

    // Code Standards
    const hasLinter = this.hasFiles([
      '.eslintrc*',
      '.eslintrc.js',
      '.eslintrc.json',
      '.eslintrc.yml',
      'eslint.config.*',
      '.pylintrc',
      '.flake8',
      '.rubocop.yml',
      'biome.json',
    ]);
    const hasFormatter = this.hasFiles([
      '.prettierrc*',
      '.prettierrc.js',
      '.editorconfig',
      'biome.json',
      '.clang-format',
    ]);
    const hasStyleGuide = this.hasFiles(['.stylelintrc*', 'stylelint.config.*']);
    let score = 0;
    const evidence = [];
    if (hasLinter) {
      score += 40;
      evidence.push('Linter config found');
    }
    if (hasFormatter) {
      score += 30;
      evidence.push('Formatter config found');
    }
    if (hasStyleGuide) {
      score += 15;
      evidence.push('Style guide config found');
    }
    if (this.hasFiles(['.editorconfig'])) {
      score += 15;
      evidence.push('EditorConfig found');
    }
    if (!hasLinter) evidence.push('No linter configuration detected');
    results.push({ name: 'Code Standards', score: Math.min(score, 100), evidence, auto: true });

    // Modularity - check file count and directory depth
    const srcFiles = this.files.filter(
      (f) => /\.(js|ts|jsx|tsx|py|rb|go|java|rs)$/.test(f) && !f.includes('node_modules') && !f.includes('vendor')
    );
    const avgDepth =
      srcFiles.length > 0 ? srcFiles.reduce((sum, f) => sum + f.split('/').length, 0) / srcFiles.length : 0;
    const modScore = avgDepth >= 3 ? 70 : avgDepth >= 2 ? 50 : 30;
    results.push({
      name: 'Modularity',
      score: srcFiles.length > 0 ? modScore : 0,
      evidence: [`${srcFiles.length} source files found`, `Average directory depth: ${avgDepth.toFixed(1)}`],
      auto: true,
    });

    // Error Handling - hard to detect from tree alone, mark for manual review
    results.push({ name: 'Error Handling', score: 0, evidence: ['Requires manual code review'], auto: false });

    // Testing Coverage
    const testFiles = this.countFiles(['test*', 'spec*', '__tests__*', '*.test.*', '*.spec.*', 'tests/*', 'spec/*']);
    const hasTestScript =
      this.packageJson &&
      this.packageJson.scripts &&
      this.packageJson.scripts.test &&
      !this.packageJson.scripts.test.includes('no test specified');
    const hasTestFramework =
      this.packageJson &&
      this.packageJson.devDependencies &&
      (this.packageJson.devDependencies.jest ||
        this.packageJson.devDependencies.mocha ||
        this.packageJson.devDependencies.vitest ||
        this.packageJson.devDependencies.pytest ||
        this.packageJson.devDependencies['@testing-library/react']);
    let testScore = 0;
    const testEvidence = [];
    if (testFiles > 0) {
      testScore += 40;
      testEvidence.push(`${testFiles} test file(s) found`);
    }
    if (hasTestScript) {
      testScore += 30;
      testEvidence.push('Test script configured in package.json');
    }
    if (hasTestFramework) {
      testScore += 30;
      testEvidence.push('Test framework installed');
    }
    if (testFiles === 0) testEvidence.push('No test files detected');
    results.push({ name: 'Testing Coverage', score: Math.min(testScore, 100), evidence: testEvidence, auto: true });

    // Documentation
    const hasReadme = this.hasFiles(['README.md', 'README.rst', 'README.txt', 'README']);
    const hasChangelog = this.hasFiles(['CHANGELOG.md', 'CHANGELOG', 'CHANGES.md', 'HISTORY.md']);
    const hasContributing = this.hasFiles(['CONTRIBUTING.md', 'CONTRIBUTING']);
    const hasDocs = this.hasFiles(['docs/*', 'documentation/*']);
    const hasApiDocs = this.hasFiles(['openapi.*', 'swagger.*', 'api-docs/*']);
    let docScore = 0;
    const docEvidence = [];
    if (hasReadme) {
      docScore += 35;
      docEvidence.push('README found');
    }
    if (hasChangelog) {
      docScore += 20;
      docEvidence.push('CHANGELOG found');
    }
    if (hasContributing) {
      docScore += 15;
      docEvidence.push('CONTRIBUTING guide found');
    }
    if (hasDocs) {
      docScore += 15;
      docEvidence.push('docs/ directory found');
    }
    if (hasApiDocs) {
      docScore += 15;
      docEvidence.push('API documentation found');
    }
    if (!hasReadme) docEvidence.push('No README found');
    results.push({ name: 'Documentation', score: Math.min(docScore, 100), evidence: docEvidence, auto: true });

    // DRY Principle - cannot detect from file tree, mark for manual
    results.push({ name: 'DRY Principle', score: 0, evidence: ['Requires manual code review'], auto: false });

    // Naming Conventions - check for consistent file naming
    const jsFiles = this.files.filter((f) => /\.(js|ts|jsx|tsx)$/.test(f) && !f.includes('node_modules'));
    const hasCamelCase = jsFiles.some((f) =>
      /[a-z][A-Z]/.test(
        f
          .split('/')
          .pop()
          .replace(/\.[^.]+$/, '')
      )
    );
    const hasKebabCase = jsFiles.some((f) => /[a-z]-[a-z]/.test(f.split('/').pop()));
    const hasPascalCase = jsFiles.some((f) => /^[A-Z]/.test(f.split('/').pop()));
    const mixedNaming = [hasCamelCase, hasKebabCase, hasPascalCase].filter(Boolean).length;
    const namingScore = mixedNaming <= 1 ? 80 : mixedNaming === 2 ? 50 : 30;
    results.push({
      name: 'Naming Conventions',
      score: jsFiles.length > 0 ? namingScore : 0,
      evidence: [
        `File naming patterns: ${[hasCamelCase && 'camelCase', hasKebabCase && 'kebab-case', hasPascalCase && 'PascalCase'].filter(Boolean).join(', ') || 'none detected'}`,
      ],
      auto: true,
    });

    // Complexity - cannot detect from tree, mark for manual
    results.push({
      name: 'Complexity',
      score: 0,
      evidence: ['Requires manual code review or static analysis'],
      auto: false,
    });

    return results;
  }

  analyzeSecurity() {
    const results = [];

    // Input Validation
    results.push({ name: 'Input Validation', score: 0, evidence: ['Requires manual code review'], auto: false });

    // Authentication
    const hasAuth =
      this.packageJson &&
      this.packageJson.dependencies &&
      (this.packageJson.dependencies.passport ||
        this.packageJson.dependencies.jsonwebtoken ||
        this.packageJson.dependencies['next-auth'] ||
        this.packageJson.dependencies['@auth/core'] ||
        this.packageJson.dependencies.bcrypt ||
        this.packageJson.dependencies.bcryptjs);
    results.push({
      name: 'Authentication',
      score: hasAuth ? 50 : 0,
      evidence: hasAuth ? ['Auth library detected in dependencies'] : ['No authentication library detected'],
      auto: !!hasAuth,
    });

    // Authorization
    results.push({ name: 'Authorization', score: 0, evidence: ['Requires manual code review'], auto: false });

    // Data Protection
    const hasEnvExample = this.hasFiles(['.env.example', '.env.sample', '.env.template']);
    const hasEncryption =
      this.packageJson &&
      this.packageJson.dependencies &&
      (this.packageJson.dependencies.crypto ||
        this.packageJson.dependencies['node-forge'] ||
        this.packageJson.dependencies.bcryptjs);
    let dataScore = 0;
    const dataEvidence = [];
    if (hasEnvExample) {
      dataScore += 40;
      dataEvidence.push('.env.example found (secrets not hardcoded)');
    }
    if (hasEncryption) {
      dataScore += 30;
      dataEvidence.push('Encryption library in dependencies');
    }
    if (this.hasFiles(['.gitignore'])) {
      dataScore += 30;
      dataEvidence.push('.gitignore exists');
    }
    if (!hasEnvExample) dataEvidence.push('No .env.example found -- secrets management unclear');
    results.push({ name: 'Data Protection', score: Math.min(dataScore, 100), evidence: dataEvidence, auto: true });

    // OWASP Top 10
    const hasHelmet = this.packageJson && this.packageJson.dependencies && this.packageJson.dependencies.helmet;
    const hasCors = this.packageJson && this.packageJson.dependencies && this.packageJson.dependencies.cors;
    const hasRateLimit =
      this.packageJson &&
      this.packageJson.dependencies &&
      (this.packageJson.dependencies['express-rate-limit'] || this.packageJson.dependencies['rate-limiter-flexible']);
    const hasValidator =
      this.packageJson &&
      this.packageJson.dependencies &&
      (this.packageJson.dependencies['express-validator'] ||
        this.packageJson.dependencies.joi ||
        this.packageJson.dependencies.zod);
    let owaspScore = 0;
    const owaspEvidence = [];
    if (hasHelmet) {
      owaspScore += 25;
      owaspEvidence.push('Helmet (security headers) installed');
    }
    if (hasCors) {
      owaspScore += 20;
      owaspEvidence.push('CORS middleware installed');
    }
    if (hasRateLimit) {
      owaspScore += 25;
      owaspEvidence.push('Rate limiting installed');
    }
    if (hasValidator) {
      owaspScore += 30;
      owaspEvidence.push('Input validation library installed');
    }
    if (owaspScore === 0) owaspEvidence.push('No security middleware detected');
    results.push({ name: 'OWASP Top 10', score: Math.min(owaspScore, 100), evidence: owaspEvidence, auto: true });

    // Dependency Security
    const hasLockfile = this.hasFiles([
      'package-lock.json',
      'yarn.lock',
      'pnpm-lock.yaml',
      'Gemfile.lock',
      'poetry.lock',
    ]);
    const hasDependabot = this.hasFiles(['.github/dependabot.yml', '.github/dependabot.yaml']);
    const hasRenovate = this.hasFiles(['renovate.json', '.renovaterc', '.renovaterc.json']);
    let depScore = 0;
    const depEvidence = [];
    if (hasLockfile) {
      depScore += 40;
      depEvidence.push('Lock file found');
    }
    if (hasDependabot || hasRenovate) {
      depScore += 60;
      depEvidence.push('Automated dependency updates configured');
    } else depEvidence.push('No automated dependency updates (Dependabot/Renovate)');
    if (!hasLockfile) depEvidence.push('No lock file found');
    results.push({ name: 'Dependency Security', score: Math.min(depScore, 100), evidence: depEvidence, auto: true });

    // Logging & Monitoring
    const hasLogging =
      this.packageJson &&
      this.packageJson.dependencies &&
      (this.packageJson.dependencies.winston ||
        this.packageJson.dependencies.pino ||
        this.packageJson.dependencies.bunyan ||
        this.packageJson.dependencies.morgan);
    const hasMonitoring =
      this.packageJson &&
      this.packageJson.dependencies &&
      (this.packageJson.dependencies['@sentry/node'] ||
        this.packageJson.dependencies.newrelic ||
        this.packageJson.dependencies['@datadog/dd-trace']);
    let logScore = 0;
    const logEvidence = [];
    if (hasLogging) {
      logScore += 50;
      logEvidence.push('Structured logging library installed');
    }
    if (hasMonitoring) {
      logScore += 50;
      logEvidence.push('Error monitoring/APM installed');
    }
    if (!hasLogging) logEvidence.push('No structured logging library detected');
    if (!hasMonitoring) logEvidence.push('No error monitoring/APM detected');
    results.push({ name: 'Logging & Monitoring', score: Math.min(logScore, 100), evidence: logEvidence, auto: true });

    return results;
  }

  analyzeArchitecture() {
    const results = [];

    // Design Patterns - manual
    results.push({ name: 'Design Patterns', score: 0, evidence: ['Requires manual code review'], auto: false });

    // Separation of Concerns
    const hasSrcDir = this.hasFiles(['src/*']);
    const hasLayeredStructure = this.hasFiles([
      'src/controllers/*',
      'src/services/*',
      'src/routes/*',
      'src/models/*',
      'src/middleware/*',
      'server/*',
      'app/*',
      'lib/*',
    ]);
    let socScore = 0;
    const socEvidence = [];
    if (hasSrcDir) {
      socScore += 30;
      socEvidence.push('src/ directory exists');
    }
    if (hasLayeredStructure) {
      socScore += 50;
      socEvidence.push('Layered directory structure detected');
    }
    const hasConfig = this.hasFiles(['src/config/*', 'config/*', 'src/constants/*']);
    if (hasConfig) {
      socScore += 20;
      socEvidence.push('Configuration directory found');
    }
    if (socScore === 0) socEvidence.push('Flat file structure -- no clear separation of concerns');
    results.push({ name: 'Separation of Concerns', score: Math.min(socScore, 100), evidence: socEvidence, auto: true });

    // API Design
    const hasOpenapi = this.hasFiles(['openapi.*', 'swagger.*', 'api-docs/*', 'docs/api/*']);
    results.push({
      name: 'API Design',
      score: hasOpenapi ? 60 : 0,
      evidence: hasOpenapi ? ['API documentation found'] : ['No API documentation (OpenAPI/Swagger) detected'],
      auto: !!hasOpenapi,
    });

    // Data Modeling - check for migration files
    const hasMigrations = this.hasFiles([
      'migrations/*',
      'db/migrate/*',
      'prisma/*',
      'drizzle/*',
      'knex/*',
      'sequelize/*',
      'typeorm/*',
    ]);
    const hasSchema = this.hasFiles(['schema.*', 'prisma/schema.prisma', '*.schema.*', 'models/*']);
    let dataScore = 0;
    const dataEvidence = [];
    if (hasMigrations) {
      dataScore += 60;
      dataEvidence.push('Database migrations found');
    }
    if (hasSchema) {
      dataScore += 40;
      dataEvidence.push('Schema definition files found');
    }
    if (!hasMigrations) dataEvidence.push('No database migration system detected');
    results.push({ name: 'Data Modeling', score: Math.min(dataScore, 100), evidence: dataEvidence, auto: true });

    // Dependency Management
    const hasPackageManager = this.hasFiles([
      'package.json',
      'Gemfile',
      'requirements.txt',
      'pyproject.toml',
      'go.mod',
      'Cargo.toml',
    ]);
    const hasLockfile = this.hasFiles(['package-lock.json', 'yarn.lock', 'pnpm-lock.yaml']);
    results.push({
      name: 'Dependency Management',
      score: hasPackageManager ? (hasLockfile ? 80 : 50) : 0,
      evidence: [
        hasPackageManager ? 'Package manifest found' : 'No package manifest',
        hasLockfile ? 'Lock file found' : 'No lock file',
      ].filter((e) => e),
      auto: true,
    });

    // Configuration
    const hasEnvConfig = this.hasFiles(['.env.example', '.env.sample', 'config/*', 'src/config/*']);
    const hasDockerCompose = this.hasFiles(['docker-compose.yml', 'docker-compose.yaml', 'compose.yml']);
    let configScore = 0;
    const configEvidence = [];
    if (hasEnvConfig) {
      configScore += 50;
      configEvidence.push('Environment configuration found');
    }
    if (hasDockerCompose) {
      configScore += 30;
      configEvidence.push('Docker Compose found');
    }
    if (this.hasFiles(['.nvmrc', '.node-version', '.tool-versions'])) {
      configScore += 20;
      configEvidence.push('Runtime version pinned');
    }
    if (configScore === 0) configEvidence.push('No environment configuration detected');
    results.push({ name: 'Configuration', score: Math.min(configScore, 100), evidence: configEvidence, auto: true });

    // Deployment Architecture
    const hasCI = this.hasFiles([
      '.github/workflows/*',
      '.gitlab-ci.yml',
      'Jenkinsfile',
      '.circleci/*',
      '.travis.yml',
      'bitbucket-pipelines.yml',
    ]);
    const hasDocker = this.hasFiles(['Dockerfile', '.dockerignore']);
    const hasIaC = this.hasFiles([
      'terraform/*',
      'pulumi/*',
      'cdk/*',
      'cloudformation/*',
      'helm/*',
      'k8s/*',
      'kubernetes/*',
    ]);
    let deployScore = 0;
    const deployEvidence = [];
    if (hasCI) {
      deployScore += 40;
      deployEvidence.push('CI/CD pipeline configured');
    }
    if (hasDocker) {
      deployScore += 30;
      deployEvidence.push('Docker configuration found');
    }
    if (hasIaC) {
      deployScore += 30;
      deployEvidence.push('Infrastructure as Code found');
    }
    if (!hasCI) deployEvidence.push('No CI/CD pipeline detected');
    if (!hasDocker) deployEvidence.push('No Docker configuration');
    results.push({
      name: 'Deployment Architecture',
      score: Math.min(deployScore, 100),
      evidence: deployEvidence,
      auto: true,
    });

    return results;
  }

  // Run full analysis and return results for all relevant assessment types
  analyzeAll() {
    return {
      repo: {
        name: this.repo.full_name,
        description: this.repo.description,
        language: this.repo.language,
        languages: this.languages,
        stars: this.repo.stargazers_count,
        forks: this.repo.forks_count,
        open_issues: this.repo.open_issues_count,
        default_branch: this.repo.default_branch,
        created_at: this.repo.created_at,
        updated_at: this.repo.pushed_at,
        size_kb: this.repo.size,
        is_private: this.repo.private,
        has_branch_protection: !!this.branchProtection,
        total_files: this.files.length,
      },
      assessments: {
        code_quality: this.analyzeCodeQuality(),
        security: this.analyzeSecurity(),
        architecture: this.analyzeArchitecture(),
      },
    };
  }
}

module.exports = RepoAnalyzer;
