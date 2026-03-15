const projectService = require('../services/projectService');

/**
 * Thin controller layer that delegates to projectService.
 * Routes call these methods; controllers handle HTTP concerns only.
 */

async function listProjects(req, res, next) {
  try {
    const projects = await projectService.listForUser(req.user.id);
    res.json(projects);
  } catch (err) {
    next(err);
  }
}

async function getProject(req, res, next) {
  try {
    const project = await projectService.getById(req.params.id, req.user.id);
    res.json(project);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listProjects,
  getProject,
};
