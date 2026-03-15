const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

class Deployer {
    constructor(pool) {
        this.pool = pool;
        this.deploysDir = path.join(__dirname, '../../deploys');
        this.publicSitesDir = path.join(__dirname, '../../public/sites');

        // Ensure directories exist
        if (!fs.existsSync(this.deploysDir)) fs.mkdirSync(this.deploysDir, { recursive: true });
        if (!fs.existsSync(this.publicSitesDir)) fs.mkdirSync(this.publicSitesDir, { recursive: true });
    }

    // Helper to run shell commands
    run(cmd, cwd = null) {
        try {
            return execSync(cmd, { cwd: cwd || this.deploysDir, timeout: 120000, encoding: 'utf-8', stdio: ['pipe', 'pipe', 'pipe'] });
        } catch (e) {
            return e.stderr || e.stdout || e.message;
        }
    }

    // Detect project type from file presence
    detectProjectType(deployPath) {
        if (fs.existsSync(path.join(deployPath, 'artisan')) && fs.existsSync(path.join(deployPath, 'composer.json'))) return 'php-laravel';
        if (fs.existsSync(path.join(deployPath, 'composer.json'))) return 'php-composer';
        if (fs.existsSync(path.join(deployPath, 'package.json'))) return 'node';
        if (fs.existsSync(path.join(deployPath, 'requirements.txt')) || fs.existsSync(path.join(deployPath, 'pyproject.toml'))) return 'python';
        if (fs.existsSync(path.join(deployPath, 'index.html'))) return 'static';
        return 'unknown';
    }

    async deploy(projectId, repoUrl, repoName, isPrivate, githubToken) {
        // Generate safe directory name
        const safeName = repoName.toLowerCase().replace(/[^a-z0-9\-.]/g, '-');
        const deployPath = path.join(this.deploysDir, safeName);
        const sitesLink = path.join(this.publicSitesDir, safeName);
        const deployUrl = `/sites/${safeName}`;  // relative URL
        const log = [];

        // Record deployment in DB
        const deployResult = await this.pool.query(
            `INSERT INTO deployments (project_id, status, deploy_path, deploy_url) VALUES ($1, 'in_progress', $2, $3) RETURNING id`,
            [projectId, deployPath, deployUrl]
        );
        const deployId = deployResult.rows[0].id;

        try {
            // Build clone URL with auth for private repos
            let cloneUrl = repoUrl;
            if (isPrivate && githubToken) {
                cloneUrl = cloneUrl.replace('https://', `https://${githubToken}@`);
            }

            // Clone or pull
            if (fs.existsSync(path.join(deployPath, '.git'))) {
                log.push('Directory exists, pulling latest...');
                log.push(this.run('git pull', deployPath));
            } else {
                if (fs.existsSync(deployPath)) {
                    log.push('Removing broken deploy directory...');
                    fs.rmSync(deployPath, { recursive: true, force: true });
                }
                log.push('Cloning repository...');
                log.push(this.run(`git clone ${cloneUrl} ${deployPath}`));

                if (!fs.existsSync(path.join(deployPath, '.git'))) {
                    throw new Error('Git clone failed');
                }
                log.push('Clone successful.');
            }

            // Detect and build
            const projectType = this.detectProjectType(deployPath);
            log.push(`Detected project type: ${projectType}`);

            let docRoot = deployPath;

            if (projectType === 'node') {
                log.push('Running npm install...');
                log.push(this.run('npm install 2>&1', deployPath));

                // Check for build script
                const pkg = JSON.parse(fs.readFileSync(path.join(deployPath, 'package.json'), 'utf-8'));
                if (pkg.scripts && pkg.scripts.build) {
                    log.push('Running build...');
                    log.push(this.run('npm run build 2>&1', deployPath));
                }

                // Find build output
                for (const dir of ['dist', 'build', 'out']) {
                    const candidate = path.join(deployPath, dir);
                    if (fs.existsSync(candidate) && (fs.existsSync(path.join(candidate, 'index.html')) || fs.readdirSync(candidate).some(f => f.endsWith('.html')))) {
                        docRoot = candidate;
                        break;
                    }
                }

                // Fix absolute asset paths for subdirectory serving
                const indexHtml = path.join(docRoot, 'index.html');
                if (fs.existsSync(indexHtml)) {
                    let html = fs.readFileSync(indexHtml, 'utf-8');
                    const original = html;
                    html = html.replace(/\b(src|href)="\/(?!\/)/gi, '$1="./');
                    if (html !== original) {
                        fs.writeFileSync(indexHtml, html);
                        log.push('Fixed asset paths for subdirectory serving');
                    }
                }
            } else if (projectType === 'php-laravel' || projectType === 'php-composer') {
                if (fs.existsSync(path.join(deployPath, 'composer.json'))) {
                    log.push('Running composer install...');
                    log.push(this.run('composer install --no-dev --optimize-autoloader 2>&1', deployPath));
                }
                if (fs.existsSync(path.join(deployPath, '.env.example')) && !fs.existsSync(path.join(deployPath, '.env'))) {
                    fs.copyFileSync(path.join(deployPath, '.env.example'), path.join(deployPath, '.env'));
                    log.push('Created .env from .env.example');
                }
            } else if (projectType === 'static') {
                log.push('Static site — no build step needed');
            }

            // Check common public dirs if docRoot is still the deploy path
            if (docRoot === deployPath) {
                for (const dir of ['dist', 'build', 'out', 'public', 'www']) {
                    const candidate = path.join(deployPath, dir);
                    if (fs.existsSync(candidate) && fs.existsSync(path.join(candidate, 'index.html'))) {
                        docRoot = candidate;
                        break;
                    }
                }
            }

            // Create symlink
            if (fs.existsSync(sitesLink)) fs.unlinkSync(sitesLink);
            fs.symlinkSync(docRoot, sitesLink);
            log.push(`Symlinked ${sitesLink} -> ${docRoot}`);
            log.push(`Site accessible at ${deployUrl}`);

            // Update deployment record
            await this.pool.query(
                `UPDATE deployments SET status = 'deployed', log = $1, completed_at = NOW() WHERE id = $2`,
                [log.join('\n'), deployId]
            );

            // Update project with deploy info
            await this.pool.query(
                `UPDATE projects SET repository_url = $1, updated_at = NOW() WHERE id = $2`,
                [repoUrl, projectId]
            );

            // Log activity
            await this.pool.query(
                `INSERT INTO activity_log (project_id, user_id, action, entity_type, entity_id, details) VALUES ($1, NULL, 'deployed', 'project', $1, $2)`,
                [projectId, JSON.stringify({ url: deployUrl, path: deployPath })]
            );

            return { status: 'deployed', url: deployUrl, path: deployPath, log };

        } catch (e) {
            log.push('ERROR: ' + e.message);
            await this.pool.query(
                `UPDATE deployments SET status = 'failed', log = $1, completed_at = NOW() WHERE id = $2`,
                [log.join('\n'), deployId]
            );
            return { status: 'failed', log, error: e.message };
        }
    }

    async pullLatest(projectId) {
        // Find the deployment for this project
        const result = await this.pool.query(
            `SELECT * FROM deployments WHERE project_id = $1 AND status = 'deployed' ORDER BY created_at DESC LIMIT 1`,
            [projectId]
        );
        if (!result.rows.length) throw new Error('No active deployment found');

        const deployment = result.rows[0];
        const deployPath = deployment.deploy_path;
        if (!fs.existsSync(deployPath)) throw new Error('Deploy directory not found');

        const log = [];
        log.push(this.run('git pull', deployPath));

        // Re-run build if node project
        const projectType = this.detectProjectType(deployPath);
        if (projectType === 'node') {
            log.push(this.run('npm install 2>&1', deployPath));
            const pkg = JSON.parse(fs.readFileSync(path.join(deployPath, 'package.json'), 'utf-8'));
            if (pkg.scripts && pkg.scripts.build) {
                log.push(this.run('npm run build 2>&1', deployPath));
            }
        }

        await this.pool.query(
            `INSERT INTO activity_log (project_id, action, entity_type, entity_id, details) VALUES ($1, 'pull_update', 'project', $1, $2)`,
            [projectId, JSON.stringify({ log })]
        );

        return { status: 'updated', log };
    }

    async rollback(projectId) {
        const result = await this.pool.query(
            `SELECT * FROM deployments WHERE project_id = $1 AND status = 'deployed' ORDER BY created_at DESC LIMIT 1`,
            [projectId]
        );
        if (!result.rows.length) throw new Error('No active deployment found');

        const deployment = result.rows[0];
        const deployPath = deployment.deploy_path;
        const log = [];

        const currentCommit = this.run('git rev-parse HEAD', deployPath).trim();
        const previousCommit = this.run('git rev-parse HEAD~1', deployPath).trim();
        if (!previousCommit) return { status: 'failed', log: ['No previous commit to roll back to'] };

        log.push(`Rolling back from ${currentCommit.substring(0, 7)} to ${previousCommit.substring(0, 7)}`);
        log.push(this.run(`git checkout ${previousCommit} -- .`, deployPath));

        // Re-run build
        const projectType = this.detectProjectType(deployPath);
        if (projectType === 'node') {
            log.push(this.run('npm install 2>&1', deployPath));
            const pkg = JSON.parse(fs.readFileSync(path.join(deployPath, 'package.json'), 'utf-8'));
            if (pkg.scripts && pkg.scripts.build) {
                log.push(this.run('npm run build 2>&1', deployPath));
            }
        }

        await this.pool.query(
            `INSERT INTO deployments (project_id, status, deploy_path, deploy_url, log, completed_at) VALUES ($1, 'rolled_back', $2, $3, $4, NOW())`,
            [projectId, deployPath, deployment.deploy_url, log.join('\n')]
        );

        log.push('Rollback complete.');
        return { status: 'rolled_back', log };
    }

    async undeploy(projectId) {
        const result = await this.pool.query(
            `SELECT * FROM deployments WHERE project_id = $1 AND status = 'deployed' ORDER BY created_at DESC LIMIT 1`,
            [projectId]
        );
        if (!result.rows.length) throw new Error('No active deployment found');

        const deployment = result.rows[0];
        const safeName = path.basename(deployment.deploy_path);
        const sitesLink = path.join(this.publicSitesDir, safeName);

        // Remove symlink
        if (fs.existsSync(sitesLink)) fs.unlinkSync(sitesLink);

        // Update DB
        await this.pool.query(`UPDATE deployments SET status = 'undeployed' WHERE id = $1`, [deployment.id]);

        await this.pool.query(
            `INSERT INTO activity_log (project_id, action, entity_type, entity_id, details) VALUES ($1, 'undeployed', 'project', $1, $2)`,
            [projectId, JSON.stringify({ name: safeName })]
        );

        return { status: 'undeployed' };
    }

    async getDeployStatus(projectId) {
        const result = await this.pool.query(
            `SELECT * FROM deployments WHERE project_id = $1 ORDER BY created_at DESC LIMIT 5`,
            [projectId]
        );
        if (!result.rows.length) return { deployed: false, status: 'not_deployed', history: [] };

        const latest = result.rows[0];
        const deployPath = latest.deploy_path;
        const filesExist = deployPath ? fs.existsSync(deployPath) : false;

        let fileCount = 0, diskSize = '', gitBranch = '', gitLastCommit = '';
        if (filesExist) {
            try {
                fileCount = parseInt(this.run(`find ${deployPath} -type f 2>/dev/null | wc -l`).trim()) || 0;
                diskSize = this.run(`du -sh ${deployPath} 2>/dev/null | cut -f1`).trim();
                gitBranch = this.run('git rev-parse --abbrev-ref HEAD 2>/dev/null', deployPath).trim();
                gitLastCommit = this.run("git log -1 --format='%h %s' 2>/dev/null", deployPath).trim();
            } catch (e) { /* ignore */ }
        }

        return {
            deployed: latest.status === 'deployed' && filesExist,
            status: latest.status,
            url: latest.deploy_url,
            path: deployPath,
            files_exist: filesExist,
            file_count: fileCount,
            disk_size: diskSize,
            git_branch: gitBranch,
            git_last_commit: gitLastCommit,
            project_type: filesExist ? this.detectProjectType(deployPath) : 'unknown',
            history: result.rows,
        };
    }
}

module.exports = Deployer;
