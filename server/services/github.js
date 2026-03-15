const https = require('https');

class GitHubService {
  constructor(token) {
    this.token = token;
    this.baseUrl = 'api.github.com';
  }

  async request(path) {
    return new Promise((resolve, reject) => {
      const options = {
        hostname: this.baseUrl,
        path,
        method: 'GET',
        headers: {
          Authorization: `Bearer ${this.token}`,
          'User-Agent': 'CodeyBee/1.0',
          Accept: 'application/vnd.github.v3+json',
        },
      };

      const req = https.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          try {
            const parsed = JSON.parse(data);
            if (res.statusCode >= 400) {
              reject(new Error(parsed.message || `GitHub API error: ${res.statusCode}`));
            } else {
              resolve(parsed);
            }
          } catch (e) {
            reject(new Error('Failed to parse GitHub response'));
          }
        });
      });
      req.on('error', reject);
      req.setTimeout(15000, () => {
        req.destroy();
        reject(new Error('GitHub API timeout'));
      });
      req.end();
    });
  }

  async getRepo(owner, repo) {
    return this.request(`/repos/${owner}/${repo}`);
  }

  async getLanguages(owner, repo) {
    return this.request(`/repos/${owner}/${repo}/languages`);
  }

  async getTree(owner, repo, branch = 'main') {
    try {
      return await this.request(`/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`);
    } catch (e) {
      // Try 'master' if 'main' fails
      return this.request(`/repos/${owner}/${repo}/git/trees/master?recursive=1`);
    }
  }

  async getContributors(owner, repo) {
    return this.request(`/repos/${owner}/${repo}/contributors?per_page=100`);
  }

  async getOpenIssues(owner, repo) {
    return this.request(`/repos/${owner}/${repo}/issues?state=open&per_page=100`);
  }

  async getOpenPRs(owner, repo) {
    return this.request(`/repos/${owner}/${repo}/pulls?state=open&per_page=100`);
  }

  async getBranches(owner, repo) {
    return this.request(`/repos/${owner}/${repo}/branches?per_page=100`);
  }

  async getBranchProtection(owner, repo, branch) {
    try {
      return await this.request(`/repos/${owner}/${repo}/branches/${branch}/protection`);
    } catch (e) {
      return null; // No protection configured
    }
  }

  async getFileContent(owner, repo, path) {
    try {
      const result = await this.request(`/repos/${owner}/${repo}/contents/${path}`);
      if (result.content) {
        return Buffer.from(result.content, 'base64').toString('utf-8');
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  async getRecentCommits(owner, repo, perPage = 30) {
    return this.request(`/repos/${owner}/${repo}/commits?per_page=${perPage}`);
  }

  async getSecurityAlerts(owner, repo) {
    try {
      return await this.request(`/repos/${owner}/${repo}/vulnerability-alerts`);
    } catch (e) {
      return null;
    }
  }

  // Parse owner/repo from various URL formats
  static parseRepoUrl(url) {
    // Handle: https://github.com/owner/repo, github.com/owner/repo, owner/repo
    const match = url.match(/(?:github\.com\/)?([^\/]+)\/([^\/\s.]+)/);
    if (!match) return null;
    return { owner: match[1], repo: match[2].replace(/\.git$/, '') };
  }
}

module.exports = GitHubService;
