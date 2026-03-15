const GitHubService = require('./github');

// ============================================================
// Belt System Configuration
// ============================================================
const BELTS = {
  black: { min: 80, label: 'Black Belt', icon: '\uD83E\uDD4B', title: 'Master', color: '#e6edf3' },
  brown: { min: 60, label: 'Brown Belt', icon: '\uD83D\uDFE4', title: 'Expert', color: '#a0522d' },
  green: { min: 40, label: 'Green Belt', icon: '\uD83D\uDFE2', title: 'Practitioner', color: '#3fb950' },
  yellow: { min: 20, label: 'Yellow Belt', icon: '\uD83D\uDFE1', title: 'Apprentice', color: '#d29922' },
  white: { min: 0, label: 'White Belt', icon: '\u26AA', title: 'Beginner', color: '#8b949e' },
};

function getBelt(score) {
  if (score >= 80) return { key: 'black', ...BELTS.black };
  if (score >= 60) return { key: 'brown', ...BELTS.brown };
  if (score >= 40) return { key: 'green', ...BELTS.green };
  if (score >= 20) return { key: 'yellow', ...BELTS.yellow };
  return { key: 'white', ...BELTS.white };
}

// ============================================================
// 27 Quality Checks Definition
// ============================================================
const CHECKS = [
  // Foundation (5)
  {
    name: 'gitignore',
    category: 'Foundation',
    weight: 3,
    what: 'Has a .gitignore with meaningful rules',
    why: 'Prevents committing build artifacts, secrets, and IDE files',
    how: 'Create a .gitignore using gitignore.io for your stack',
  },
  {
    name: 'package_manager',
    category: 'Foundation',
    weight: 3,
    what: 'Uses a package manager with a manifest file',
    why: 'Enables reproducible dependency installation',
    how: 'Initialize with npm init, pip setup, or cargo init',
  },
  {
    name: 'env_template',
    category: 'Foundation',
    weight: 2,
    what: 'Has an .env.example or .env.template file',
    why: 'Documents required environment variables without exposing secrets',
    how: 'Create .env.example listing all required env vars with placeholder values',
  },
  {
    name: 'code_structure',
    category: 'Foundation',
    weight: 3,
    what: 'Has organized source code directories (src/, lib/, app/)',
    why: 'Clear structure helps developers navigate and understand the codebase',
    how: 'Organize code into src/, lib/, or app/ directories by concern',
  },
  {
    name: 'lock_file',
    category: 'Foundation',
    weight: 2,
    what: 'Has a dependency lock file committed',
    why: 'Ensures deterministic builds across environments',
    how: 'Commit package-lock.json, yarn.lock, Pipfile.lock, or Cargo.lock',
  },

  // Documentation (6)
  {
    name: 'readme_exists',
    category: 'Documentation',
    weight: 4,
    what: 'Has a README file',
    why: 'First thing visitors see — essential for onboarding',
    how: 'Create README.md with project description, setup, and usage',
  },
  {
    name: 'readme_quality',
    category: 'Documentation',
    weight: 6,
    what: 'README has quality content (length, sections, install, examples, usage)',
    why: 'A thorough README dramatically reduces onboarding time',
    how: 'Include: description, installation, usage with code examples, API docs',
  },
  {
    name: 'description',
    category: 'Documentation',
    weight: 2,
    what: 'Repository has a description set',
    why: 'Helps others discover and understand the project quickly',
    how: 'Set the repository description in GitHub settings',
  },
  {
    name: 'license',
    category: 'Documentation',
    weight: 3,
    what: 'Has a LICENSE file with identifiable license type',
    why: 'Clarifies how others can use, modify, and distribute the code',
    how: 'Add a LICENSE file (MIT, Apache-2.0, GPL-3.0 are common choices)',
  },
  {
    name: 'changelog',
    category: 'Documentation',
    weight: 2,
    what: 'Maintains a CHANGELOG file',
    why: 'Tracks notable changes for each version release',
    how: 'Create CHANGELOG.md following keepachangelog.com format',
  },
  {
    name: 'contributing',
    category: 'Documentation',
    weight: 2,
    what: 'Has a CONTRIBUTING guide',
    why: 'Lowers the barrier for new contributors',
    how: 'Create CONTRIBUTING.md with setup steps, coding standards, PR process',
  },

  // Code Health (5)
  {
    name: 'linter',
    category: 'Code Health',
    weight: 4,
    what: 'Has a linter config with actual rules defined',
    why: 'Enforces consistent code style and catches common errors',
    how: 'Add .eslintrc, .pylintrc, or similar with rules/extends/plugins',
  },
  {
    name: 'editorconfig',
    category: 'Code Health',
    weight: 1,
    what: 'Has an .editorconfig file',
    why: 'Ensures consistent formatting across different editors',
    how: 'Add .editorconfig with indent_style, indent_size, end_of_line',
  },
  {
    name: 'file_hygiene',
    category: 'Code Health',
    weight: 2,
    what: 'No unnecessary files in repo (build artifacts, node_modules)',
    why: 'Keeps the repo clean and reduces clone size',
    how: 'Add build/, dist/, node_modules/, __pycache__/ to .gitignore',
  },
  {
    name: 'commit_quality',
    category: 'Code Health',
    weight: 3,
    what: 'Uses conventional commit messages (feat:, fix:, docs:, etc.)',
    why: 'Enables automated changelogs and clear history',
    how: 'Use conventional commits: feat: add login, fix: resolve crash',
  },
  {
    name: 'no_large_files',
    category: 'Code Health',
    weight: 2,
    what: 'No large binary files in the repository',
    why: 'Large files bloat the repo and slow down cloning',
    how: 'Use Git LFS for large files, or host them externally',
  },

  // Testing (3)
  {
    name: 'test_suite',
    category: 'Testing',
    weight: 5,
    what: 'Has test files with actual assertions',
    why: 'Automated tests catch regressions and verify behavior',
    how: 'Add test files using Jest, pytest, or your framework of choice',
  },
  {
    name: 'tests_in_ci',
    category: 'Testing',
    weight: 4,
    what: 'CI pipeline runs tests automatically',
    why: 'Prevents broken code from being merged',
    how: 'Add a test step to your CI workflow that runs your test suite',
  },
  {
    name: 'type_checking',
    category: 'Testing',
    weight: 3,
    what: 'Uses type checking (TypeScript, Flow, mypy, type hints)',
    why: 'Catches type errors at compile time before runtime',
    how: 'Add tsconfig.json, or use mypy/pyright for Python projects',
  },

  // Security (3)
  {
    name: 'no_secrets',
    category: 'Security',
    weight: 6,
    what: 'No hardcoded secrets, API keys, or passwords in source code',
    why: 'Exposed secrets can lead to data breaches and unauthorized access',
    how: 'Use environment variables and .env files (excluded from git)',
  },
  {
    name: 'security_policy',
    category: 'Security',
    weight: 2,
    what: 'Has a SECURITY.md file for responsible disclosure',
    why: 'Gives security researchers a clear reporting channel',
    how: 'Create SECURITY.md with vulnerability reporting instructions',
  },
  {
    name: 'dependency_audit',
    category: 'Security',
    weight: 3,
    what: 'Dependencies are auditable (lock file exists for audit commands)',
    why: 'Known vulnerabilities in dependencies are a top attack vector',
    how: 'Run npm audit, pip-audit, or cargo audit regularly in CI',
  },

  // CI/CD (3)
  {
    name: 'ci_config',
    category: 'CI/CD',
    weight: 5,
    what: 'Has CI/CD configuration with identifiable stages',
    why: 'Automates build, test, and deploy for consistent delivery',
    how: 'Add .github/workflows/, .gitlab-ci.yml, or Jenkinsfile',
  },
  {
    name: 'docker',
    category: 'CI/CD',
    weight: 3,
    what: 'Has Docker configuration for containerized deployment',
    why: 'Ensures consistent environments from dev to production',
    how: 'Add Dockerfile and optionally docker-compose.yml',
  },
  {
    name: 'branch_strategy',
    category: 'CI/CD',
    weight: 2,
    what: 'Uses a branch strategy (multiple branches beyond main)',
    why: 'Supports parallel development and controlled releases',
    how: 'Use feature branches, develop/staging branches, or GitFlow',
  },

  // Community (5)
  {
    name: 'issues_enabled',
    category: 'Community',
    weight: 1,
    what: 'GitHub Issues are enabled on the repository',
    why: 'Enables bug reports, feature requests, and community engagement',
    how: 'Enable Issues in repository settings',
  },
  {
    name: 'recent_activity',
    category: 'Community',
    weight: 2,
    what: 'Repository has recent commit activity (within 90 days)',
    why: 'Shows the project is actively maintained',
    how: 'Commit regularly and keep the project updated',
  },
  {
    name: 'releases',
    category: 'Community',
    weight: 2,
    what: 'Has published releases or tags',
    why: 'Provides stable versions for users to depend on',
    how: 'Create releases on GitHub with semantic versioning',
  },
  {
    name: 'pr_templates',
    category: 'Community',
    weight: 1,
    what: 'Has PR or issue templates',
    why: 'Standardizes contributions and bug reports',
    how: 'Add .github/PULL_REQUEST_TEMPLATE.md and issue templates',
  },
  {
    name: 'topics',
    category: 'Community',
    weight: 1,
    what: 'Repository has topics/tags set',
    why: 'Improves discoverability on GitHub',
    how: 'Add relevant topics in repository settings',
  },
];

// ============================================================
// Secret Detection Patterns
// ============================================================
const SECRET_PATTERNS = [
  /AKIA[0-9A-Z]{16}/, // AWS Access Key
  /(?:aws|amazon).{0,20}(?:secret|key).{0,20}['\"][0-9a-zA-Z\/+=]{40}/i,
  /(?:api[_-]?key|apikey)\s*[:=]\s*['\"][a-zA-Z0-9_\-]{20,}/i,
  /(?:password|passwd|pwd)\s*[:=]\s*['\"][^'"]{8,}/i,
  /(?:secret|token)\s*[:=]\s*['\"][a-zA-Z0-9_\-]{20,}/i,
  /-----BEGIN (?:RSA |EC |DSA )?PRIVATE KEY-----/,
  /gh[pousr]_[A-Za-z0-9_]{36,}/, // GitHub tokens
  /eyJ[A-Za-z0-9-_]{20,}\.[A-Za-z0-9-_]{20,}/, // JWT tokens (long ones)
  /sk-[a-zA-Z0-9]{32,}/, // OpenAI/Stripe secret keys
  /(?:mysql|postgres|mongodb):\/\/[^:]+:[^@]+@/i, // DB connection strings with passwords
];

// Files/paths to skip when scanning for secrets
const SECRET_SCAN_SKIP = [
  /\.lock$/,
  /lock\.json$/,
  /\.min\.js$/,
  /\.min\.css$/,
  /\.map$/,
  /node_modules/,
  /vendor\//,
  /\.git\//,
  /dist\//,
  /build\//,
  /\.example$/,
  /\.template$/,
  /\.sample$/,
];

// Conventional commit prefixes
const CONVENTIONAL_PREFIXES = [
  'feat',
  'fix',
  'docs',
  'style',
  'refactor',
  'perf',
  'test',
  'build',
  'ci',
  'chore',
  'revert',
];

// ============================================================
// Analysis Functions
// ============================================================

function fileExists(tree, patterns) {
  if (!tree || !tree.tree) return false;
  return tree.tree.some((f) => {
    const p = f.path.toLowerCase();
    return patterns.some((pat) => {
      if (typeof pat === 'string') return p === pat.toLowerCase() || p.endsWith('/' + pat.toLowerCase());
      return pat.test(f.path);
    });
  });
}

function findFiles(tree, patterns) {
  if (!tree || !tree.tree) return [];
  return tree.tree.filter((f) => {
    const p = f.path.toLowerCase();
    return patterns.some((pat) => {
      if (typeof pat === 'string') return p === pat.toLowerCase() || p.endsWith('/' + pat.toLowerCase());
      return pat.test(f.path);
    });
  });
}

function identifyLicense(content) {
  if (!content) return null;
  const c = content.toLowerCase();
  if (c.includes('mit license') || c.includes('permission is hereby granted, free of charge')) return 'MIT';
  if (c.includes('apache license') && c.includes('version 2.0')) return 'Apache-2.0';
  if (c.includes('gnu general public license') && c.includes('version 3')) return 'GPL-3.0';
  if (c.includes('gnu general public license') && c.includes('version 2')) return 'GPL-2.0';
  if (c.includes('bsd 3-clause') || c.includes('redistribution and use in source and binary')) return 'BSD-3-Clause';
  if (c.includes('bsd 2-clause')) return 'BSD-2-Clause';
  if (c.includes('isc license')) return 'ISC';
  if (c.includes('mozilla public license')) return 'MPL-2.0';
  if (c.includes('unlicense')) return 'Unlicense';
  return 'Unknown';
}

function scoreReadme(content) {
  if (!content) return { score: 0, details: [] };
  const points = [];
  // 1. Length (at least 300 chars)
  if (content.length >= 300) points.push('adequate length');
  // 2. Has sections (headings)
  if (/^#{1,3}\s+/m.test(content) && (content.match(/^#{1,3}\s+/gm) || []).length >= 3) points.push('has sections');
  // 3. Install/setup instructions
  if (/install|setup|getting started|quickstart/i.test(content)) points.push('install instructions');
  // 4. Code examples
  if (/```[\s\S]*?```/m.test(content) || /    \S/m.test(content)) points.push('code examples');
  // 5. Usage section
  if (/usage|how to use|api|example/i.test(content)) points.push('usage documentation');
  return { score: points.length, details: points };
}

function checkConventionalCommits(commits) {
  if (!commits || !Array.isArray(commits) || commits.length === 0) return { pass: false, detail: 'No commits found' };
  const messages = commits.map((c) => (c.commit && c.commit.message) || '');
  const pattern = new RegExp('^(' + CONVENTIONAL_PREFIXES.join('|') + ')(\\(.+\\))?!?:', 'i');
  const conventional = messages.filter((m) => pattern.test(m.trim()));
  const ratio = conventional.length / messages.length;
  if (ratio >= 0.5)
    return { pass: true, detail: `${conventional.length}/${messages.length} commits use conventional format` };
  return { pass: false, detail: `Only ${conventional.length}/${messages.length} commits use conventional format` };
}

function scanForSecrets(fileContents) {
  const found = [];
  for (const [path, content] of Object.entries(fileContents)) {
    if (SECRET_SCAN_SKIP.some((pat) => pat.test(path))) continue;
    if (!content) continue;
    for (const pattern of SECRET_PATTERNS) {
      if (pattern.test(content)) {
        found.push(path);
        break;
      }
    }
  }
  return found;
}

function identifyCIStages(content) {
  if (!content) return [];
  const stages = [];
  const c = content.toLowerCase();
  if (/lint|eslint|flake8|pylint|rubocop|prettier/i.test(c)) stages.push('lint');
  if (/\btest\b|jest|pytest|mocha|rspec|cargo test/i.test(c)) stages.push('test');
  if (/\bbuild\b|compile|webpack|tsc\b|cargo build/i.test(c)) stages.push('build');
  if (/deploy|publish|release|push.*registry|aws|heroku|vercel|netlify/i.test(c)) stages.push('deploy');
  if (/security|audit|snyk|trivy|dependabot|codeql/i.test(c)) stages.push('security');
  return stages;
}

// ============================================================
// Main Analyzer
// ============================================================

async function analyzeRepo(owner, repo, githubToken) {
  const gh = new GitHubService(githubToken);

  // Fetch all data in parallel
  const [repoInfo, tree, commits, branches, tags, languages] = await Promise.all([
    gh.getRepo(owner, repo),
    gh.getTree(owner, repo),
    gh.getRecentCommits(owner, repo, 10),
    gh.getBranches(owner, repo),
    gh.request(`/repos/${owner}/${repo}/tags?per_page=10`).catch(() => []),
    gh.getLanguages(owner, repo).catch(() => ({})),
  ]);

  // Identify key files to fetch for deep analysis
  const filesToFetch = [];
  const keyFiles = [
    'README.md',
    'readme.md',
    'README',
    'README.rst',
    'LICENSE',
    'LICENSE.md',
    'LICENSE.txt',
    'LICENCE',
    'CHANGELOG.md',
    'CHANGELOG',
    'CHANGES.md',
    'HISTORY.md',
    'CONTRIBUTING.md',
    'CONTRIBUTING',
    'SECURITY.md',
    '.gitignore',
    '.editorconfig',
    '.env.example',
    '.env.template',
    '.env.sample',
    'package.json',
    'Pipfile',
    'Cargo.toml',
    'Gemfile',
    'go.mod',
    'pom.xml',
    'build.gradle',
    'composer.json',
    'requirements.txt',
    'setup.py',
    'pyproject.toml',
    'package-lock.json',
    'yarn.lock',
    'pnpm-lock.yaml',
    'Pipfile.lock',
    'Cargo.lock',
    'Gemfile.lock',
    'composer.lock',
    '.eslintrc',
    '.eslintrc.js',
    '.eslintrc.json',
    '.eslintrc.yml',
    '.eslintrc.yaml',
    'eslint.config.js',
    'eslint.config.mjs',
    '.pylintrc',
    'setup.cfg',
    '.flake8',
    'ruff.toml',
    'tsconfig.json',
    'jsconfig.json',
    'Dockerfile',
    'docker-compose.yml',
    'docker-compose.yaml',
    '.github/PULL_REQUEST_TEMPLATE.md',
    '.github/ISSUE_TEMPLATE/bug_report.md',
  ];

  // Find CI config files
  const ciPatterns = [
    /^\.github\/workflows\//,
    /^\.gitlab-ci\.yml$/,
    /^Jenkinsfile$/,
    /^\.circleci\/config\.yml$/,
    /^\.travis\.yml$/,
    /^bitbucket-pipelines\.yml$/,
    /^azure-pipelines\.yml$/,
  ];

  // Find test files
  const testPatterns = [
    /\.(test|spec)\.(js|ts|jsx|tsx|py|rb|go|rs)$/i,
    /^tests?\//i,
    /^__tests__\//i,
    /test_.*\.py$/i,
    /.*_test\.go$/i,
  ];

  // Find source files for secret scanning (limited to ~20 source files)
  const sourceExts = /\.(js|ts|jsx|tsx|py|rb|go|rs|java|php|env|yml|yaml|json|toml|cfg|ini|conf)$/i;
  const skipDirs = /^(node_modules|vendor|dist|build|\.git|__pycache__|\.next|\.nuxt)\//;

  if (tree && tree.tree) {
    // Add key files that exist
    for (const f of tree.tree) {
      if (keyFiles.some((kf) => f.path.toLowerCase() === kf.toLowerCase())) {
        if (!filesToFetch.includes(f.path)) filesToFetch.push(f.path);
      }
      // Add CI files
      if (ciPatterns.some((p) => p.test(f.path))) {
        filesToFetch.push(f.path);
      }
    }

    // Add a sample of test files (up to 5)
    const testFiles = tree.tree.filter((f) => testPatterns.some((p) => p.test(f.path)) && !skipDirs.test(f.path));
    testFiles.slice(0, 5).forEach((f) => filesToFetch.push(f.path));

    // Add source files for secret scanning (up to 15, excluding large/binary-ish)
    const sourceFiles = tree.tree.filter(
      (f) =>
        sourceExts.test(f.path) && !skipDirs.test(f.path) && f.size && f.size < 100000 && !filesToFetch.includes(f.path)
    );
    sourceFiles.slice(0, 15).forEach((f) => filesToFetch.push(f.path));
  }

  // Fetch file contents in parallel (batched)
  const fileContents = {};
  const uniqueFiles = [...new Set(filesToFetch)];
  const batchSize = 10;
  for (let i = 0; i < uniqueFiles.length; i += batchSize) {
    const batch = uniqueFiles.slice(i, i + batchSize);
    const results = await Promise.all(
      batch.map(async (path) => {
        const content = await gh.getFileContent(owner, repo, path);
        return [path, content];
      })
    );
    results.forEach(([path, content]) => {
      if (content !== null) fileContents[path] = content;
    });
  }

  // Helper to find content by key pattern
  const getContent = (patterns) => {
    for (const [path, content] of Object.entries(fileContents)) {
      if (
        patterns.some((p) => {
          if (typeof p === 'string') return path.toLowerCase() === p.toLowerCase();
          return p.test(path);
        })
      )
        return content;
    }
    return null;
  };

  // ============================================================
  // Run all 27 checks
  // ============================================================
  const results = [];

  for (const check of CHECKS) {
    let pass = false;
    let detail = '';

    switch (check.name) {
      // === Foundation ===
      case 'gitignore': {
        const content = getContent(['.gitignore']);
        if (content) {
          const rules = content.split('\n').filter((l) => l.trim() && !l.trim().startsWith('#'));
          pass = rules.length >= 3;
          detail = pass ? `${rules.length} rules defined` : `Only ${rules.length} rules (need 3+)`;
        } else {
          detail = 'No .gitignore found';
        }
        break;
      }

      case 'package_manager': {
        const manifests = [
          'package.json',
          'Pipfile',
          'Cargo.toml',
          'Gemfile',
          'go.mod',
          'pom.xml',
          'build.gradle',
          'composer.json',
          'requirements.txt',
          'setup.py',
          'pyproject.toml',
        ];
        const found = manifests.filter((m) => fileContents[m] || fileExists(tree, [m]));
        pass = found.length > 0;
        detail = pass ? `Found: ${found.join(', ')}` : 'No package manifest found';
        break;
      }

      case 'env_template': {
        pass = fileExists(tree, ['.env.example', '.env.template', '.env.sample']);
        detail = pass ? 'Environment template found' : 'No .env.example or .env.template';
        break;
      }

      case 'code_structure': {
        const structDirs = ['src/', 'lib/', 'app/', 'pkg/', 'internal/', 'cmd/', 'server/', 'client/', 'components/'];
        if (tree && tree.tree) {
          const found = structDirs.filter((d) =>
            tree.tree.some((f) => f.path.startsWith(d) || f.path.includes('/' + d))
          );
          pass = found.length > 0;
          detail = pass ? `Organized directories: ${found.join(', ')}` : 'No standard source directories found';
        } else {
          detail = 'Could not read file tree';
        }
        break;
      }

      case 'lock_file': {
        const lockFiles = [
          'package-lock.json',
          'yarn.lock',
          'pnpm-lock.yaml',
          'Pipfile.lock',
          'Cargo.lock',
          'Gemfile.lock',
          'composer.lock',
          'poetry.lock',
        ];
        const found = lockFiles.filter((f) => fileExists(tree, [f]));
        pass = found.length > 0;
        detail = pass ? `Lock file: ${found.join(', ')}` : 'No lock file found';
        break;
      }

      // === Documentation ===
      case 'readme_exists': {
        pass = fileExists(tree, ['README.md', 'readme.md', 'README', 'README.rst', 'README.txt']);
        detail = pass ? 'README found' : 'No README file';
        break;
      }

      case 'readme_quality': {
        const readmeContent = getContent(['README.md', 'readme.md', 'README', 'README.rst']);
        const result = scoreReadme(readmeContent);
        pass = result.score >= 3;
        detail = `${result.score}/5 quality points: ${result.details.length > 0 ? result.details.join(', ') : 'none'}`;
        break;
      }

      case 'description': {
        pass = !!(repoInfo && repoInfo.description && repoInfo.description.trim().length > 0);
        detail = pass ? repoInfo.description : 'No repository description set';
        break;
      }

      case 'license': {
        const licContent = getContent(['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'LICENCE']);
        if (licContent) {
          const type = identifyLicense(licContent);
          pass = true;
          detail = `License: ${type}`;
        } else if (repoInfo && repoInfo.license) {
          pass = true;
          detail = `License: ${repoInfo.license.spdx_id || repoInfo.license.name || 'detected'}`;
        } else {
          detail = 'No LICENSE file found';
        }
        break;
      }

      case 'changelog': {
        pass = fileExists(tree, ['CHANGELOG.md', 'CHANGELOG', 'CHANGES.md', 'HISTORY.md']);
        detail = pass ? 'Changelog found' : 'No CHANGELOG file';
        break;
      }

      case 'contributing': {
        pass = fileExists(tree, ['CONTRIBUTING.md', 'CONTRIBUTING', 'contributing.md']);
        detail = pass ? 'Contributing guide found' : 'No CONTRIBUTING file';
        break;
      }

      // === Code Health ===
      case 'linter': {
        const linterFiles = [
          '.eslintrc',
          '.eslintrc.js',
          '.eslintrc.json',
          '.eslintrc.yml',
          '.eslintrc.yaml',
          'eslint.config.js',
          'eslint.config.mjs',
          '.pylintrc',
          '.flake8',
          'ruff.toml',
          'setup.cfg',
        ];
        const linterContent = getContent(linterFiles);
        if (linterContent) {
          const hasRules = /rules|extends|plugins|select|ignore/i.test(linterContent);
          pass = hasRules;
          detail = hasRules
            ? 'Linter config with rules/extends found'
            : 'Linter config exists but no rules/extends defined';
        } else {
          // Check package.json for eslintConfig
          const pkgContent = getContent(['package.json']);
          if (pkgContent) {
            try {
              const pkg = JSON.parse(pkgContent);
              if (pkg.eslintConfig && (pkg.eslintConfig.rules || pkg.eslintConfig.extends)) {
                pass = true;
                detail = 'Linter config found in package.json';
              }
            } catch (e) {
              /* ignore */
            }
          }
          if (!pass) detail = 'No linter configuration found';
        }
        break;
      }

      case 'editorconfig': {
        pass = fileExists(tree, ['.editorconfig']);
        detail = pass ? '.editorconfig found' : 'No .editorconfig file';
        break;
      }

      case 'file_hygiene': {
        if (tree && tree.tree) {
          const badPatterns = [
            /^node_modules\//,
            /^dist\/.*\.js$/,
            /^build\/.*\.js$/,
            /\.pyc$/,
            /^__pycache__\//,
            /^\.DS_Store$/,
            /^Thumbs\.db$/,
          ];
          const badFiles = tree.tree.filter((f) => badPatterns.some((p) => p.test(f.path)));
          pass = badFiles.length === 0;
          detail = pass
            ? 'No unnecessary files detected'
            : `Found ${badFiles.length} unnecessary files (e.g. ${badFiles[0].path})`;
        } else {
          detail = 'Could not check file tree';
        }
        break;
      }

      case 'commit_quality': {
        const result = checkConventionalCommits(commits);
        pass = result.pass;
        detail = result.detail;
        break;
      }

      case 'no_large_files': {
        if (tree && tree.tree) {
          const largeFiles = tree.tree.filter((f) => f.size && f.size > 5 * 1024 * 1024); // 5MB
          pass = largeFiles.length === 0;
          detail = pass
            ? 'No files over 5MB'
            : `${largeFiles.length} large file(s): ${largeFiles
                .map((f) => f.path)
                .slice(0, 3)
                .join(', ')}`;
        } else {
          detail = 'Could not check file sizes';
        }
        break;
      }

      // === Testing ===
      case 'test_suite': {
        if (tree && tree.tree) {
          const testFilePatterns = [/\.(test|spec)\.(js|ts|jsx|tsx|py|rb|go|rs)$/i, /test_.*\.py$/i, /.*_test\.go$/i];
          const testDirs = [/^tests?\//, /^__tests__\//, /^spec\//];
          const testFilesInTree = tree.tree.filter(
            (f) => testFilePatterns.some((p) => p.test(f.path)) || testDirs.some((p) => p.test(f.path))
          );
          const count = testFilesInTree.length;
          // Verify assertions in fetched test files
          let hasAssertions = false;
          for (const [path, content] of Object.entries(fileContents)) {
            if (testFilePatterns.some((p) => p.test(path)) || testDirs.some((p) => p.test(path))) {
              if (/expect|assert|should|it\(|test\(|describe\(|def test_|func Test/i.test(content)) {
                hasAssertions = true;
                break;
              }
            }
          }
          pass = count >= 1 && hasAssertions;
          detail = pass
            ? `${count} test file(s) with assertions verified`
            : count > 0
              ? `${count} test file(s) found but no assertions verified`
              : 'No test files found';
        } else {
          detail = 'Could not read file tree';
        }
        break;
      }

      case 'tests_in_ci': {
        const ciFiles = Object.entries(fileContents).filter(([path]) => ciPatterns.some((p) => p.test(path)));
        if (ciFiles.length > 0) {
          const hasTest = ciFiles.some(([, content]) =>
            /\btest\b|jest|pytest|mocha|rspec|cargo test|go test|npm run test|yarn test/i.test(content)
          );
          pass = hasTest;
          detail = hasTest ? 'Tests found in CI configuration' : 'CI config exists but no test step detected';
        } else {
          detail = 'No CI configuration found';
        }
        break;
      }

      case 'type_checking': {
        const hasTS = fileExists(tree, ['tsconfig.json', 'jsconfig.json']);
        const hasPyTypes = fileExists(tree, ['mypy.ini', '.mypy.ini', 'pyrightconfig.json', 'pyproject.toml']);
        let pyTypesCheck = false;
        if (!hasTS && hasPyTypes) {
          const pyContent = getContent(['pyproject.toml', 'mypy.ini', '.mypy.ini', 'pyrightconfig.json']);
          pyTypesCheck = pyContent && /mypy|pyright|type.*check/i.test(pyContent);
        }
        pass = hasTS || pyTypesCheck;
        detail = pass
          ? hasTS
            ? 'TypeScript/JSConfig found'
            : 'Python type checking configured'
          : 'No type checking configuration found';
        break;
      }

      // === Security ===
      case 'no_secrets': {
        const secretFiles = scanForSecrets(fileContents);
        pass = secretFiles.length === 0;
        detail = pass ? 'No hardcoded secrets detected' : `Potential secrets in: ${secretFiles.join(', ')}`;
        break;
      }

      case 'security_policy': {
        pass = fileExists(tree, ['SECURITY.md', 'security.md', '.github/SECURITY.md']);
        detail = pass ? 'Security policy found' : 'No SECURITY.md file';
        break;
      }

      case 'dependency_audit': {
        // If lock file exists, audit is possible
        const lockFiles = [
          'package-lock.json',
          'yarn.lock',
          'pnpm-lock.yaml',
          'Pipfile.lock',
          'Cargo.lock',
          'Gemfile.lock',
          'composer.lock',
          'poetry.lock',
        ];
        const hasLock = lockFiles.some((f) => fileExists(tree, [f]));
        pass = hasLock;
        detail = pass ? 'Lock file present — dependency audit possible' : 'No lock file for dependency auditing';
        break;
      }

      // === CI/CD ===
      case 'ci_config': {
        const ciFiles = Object.entries(fileContents).filter(([path]) => ciPatterns.some((p) => p.test(path)));
        if (ciFiles.length > 0) {
          const allStages = new Set();
          ciFiles.forEach(([, content]) => {
            identifyCIStages(content).forEach((s) => allStages.add(s));
          });
          pass = true;
          detail = allStages.size > 0 ? `CI with stages: ${[...allStages].join(', ')}` : 'CI config found';
        } else {
          detail = 'No CI/CD configuration found';
        }
        break;
      }

      case 'docker': {
        const hasDocker = fileExists(tree, ['Dockerfile', 'dockerfile']);
        const hasCompose = fileExists(tree, [
          'docker-compose.yml',
          'docker-compose.yaml',
          'compose.yml',
          'compose.yaml',
        ]);
        pass = hasDocker || hasCompose;
        detail = pass
          ? `Found: ${[hasDocker && 'Dockerfile', hasCompose && 'docker-compose'].filter(Boolean).join(', ')}`
          : 'No Docker configuration found';
        break;
      }

      case 'branch_strategy': {
        if (branches && Array.isArray(branches)) {
          const branchNames = branches.map((b) => b.name);
          pass = branchNames.length >= 2;
          detail = pass
            ? `${branchNames.length} branches: ${branchNames.slice(0, 5).join(', ')}${branchNames.length > 5 ? '...' : ''}`
            : 'Only one branch found';
        } else {
          detail = 'Could not fetch branches';
        }
        break;
      }

      // === Community ===
      case 'issues_enabled': {
        pass = !!(repoInfo && repoInfo.has_issues);
        detail = pass ? 'Issues are enabled' : 'Issues are disabled';
        break;
      }

      case 'recent_activity': {
        if (repoInfo && repoInfo.pushed_at) {
          const daysSincePush = Math.floor(
            (Date.now() - new Date(repoInfo.pushed_at).getTime()) / (1000 * 60 * 60 * 24)
          );
          pass = daysSincePush <= 90;
          detail = pass ? `Last push: ${daysSincePush} days ago` : `Last push: ${daysSincePush} days ago (stale)`;
        } else {
          detail = 'Could not determine activity';
        }
        break;
      }

      case 'releases': {
        pass = tags && Array.isArray(tags) && tags.length > 0;
        detail = pass ? `${tags.length} tag(s)/release(s) found` : 'No releases or tags';
        break;
      }

      case 'pr_templates': {
        const hasTemplates = fileExists(tree, [
          '.github/PULL_REQUEST_TEMPLATE.md',
          '.github/pull_request_template.md',
          '.github/ISSUE_TEMPLATE',
          /^\.github\/ISSUE_TEMPLATE\//,
        ]);
        pass = hasTemplates;
        detail = pass ? 'PR/issue templates found' : 'No PR or issue templates';
        break;
      }

      case 'topics': {
        pass = !!(repoInfo && repoInfo.topics && repoInfo.topics.length > 0);
        detail = pass ? `Topics: ${repoInfo.topics.join(', ')}` : 'No topics set';
        break;
      }
    }

    results.push({
      name: check.name,
      category: check.category,
      weight: check.weight,
      pass,
      detail,
      what: check.what,
      why: check.why,
      how: check.how,
    });
  }

  // ============================================================
  // Calculate Score and Belt
  // ============================================================
  const maxScore = results.reduce((sum, r) => sum + r.weight, 0);
  const earnedScore = results.reduce((sum, r) => sum + (r.pass ? r.weight : 0), 0);
  const percentage = maxScore > 0 ? Math.round((earnedScore / maxScore) * 100) : 0;
  const belt = getBelt(percentage);

  // Category scores
  const categories = {};
  for (const r of results) {
    if (!categories[r.category]) categories[r.category] = { earned: 0, max: 0, passed: 0, total: 0 };
    categories[r.category].max += r.weight;
    categories[r.category].total += 1;
    if (r.pass) {
      categories[r.category].earned += r.weight;
      categories[r.category].passed += 1;
    }
  }
  for (const cat of Object.keys(categories)) {
    categories[cat].percentage =
      categories[cat].max > 0 ? Math.round((categories[cat].earned / categories[cat].max) * 100) : 0;
  }

  // ============================================================
  // Generate Coach Plan
  // ============================================================
  const failed = results.filter((r) => !r.pass);
  const quickWins = failed
    .filter((r) => r.weight <= 2)
    .slice(0, 5)
    .map((r) => ({
      check: r.name,
      category: r.category,
      action: r.how,
      impact: r.weight,
    }));

  const highImpact = failed
    .filter((r) => r.weight >= 4)
    .map((r) => ({
      check: r.name,
      category: r.category,
      action: r.how,
      impact: r.weight,
    }));

  // Find weakest categories
  const sortedCategories = Object.entries(categories).sort((a, b) => a[1].percentage - b[1].percentage);
  const trainingPlan = sortedCategories.slice(0, 3).map(([cat, data]) => ({
    category: cat,
    score: data.percentage,
    focus: failed.filter((r) => r.category === cat).map((r) => r.name),
  }));

  const coachPlan = { quickWins, highImpact, trainingPlan };

  return {
    owner,
    repo,
    score: percentage,
    earned: earnedScore,
    max: maxScore,
    belt,
    checks: results,
    categories,
    coachPlan,
    repoInfo: {
      name: repoInfo.full_name,
      description: repoInfo.description,
      stars: repoInfo.stargazers_count,
      forks: repoInfo.forks_count,
      language: repoInfo.language,
      languages,
    },
    analyzedAt: new Date().toISOString(),
  };
}

module.exports = {
  analyzeRepo,
  BELTS,
  getBelt,
  CHECKS,
};
