// Ensure user is logged in
function requireLogin(req, res, next) {
    if (!req.session.userId) {
        return res.status(401).send('You must be logged in to access this resource');
    }
    next();
}

// Ensure user owns a resource (task belongs to user)
async function requireTaskOwner(req, res, next) {
    const Task = require('../models/Task');
    const task = await Task.findById(req.params.id);

    if (!task) {
        return res.status(404).send('Task not found');
    }

    if (task.user.toString() !== req.session.userId) {
        return res.status(403).send('You do not have permission to access this resource');
    }
    next();
}

module.exports = { requireLogin, requireTaskOwner };