const db = require('../_helpers/db');

async function logActivity(userId, actionType, req) {
    await db.ActivityLog.create({
        userId: userId,
        actionType: actionType,
        ipAddress: req.ip,
        browserInfo: req.headers['user-agent']
    });
}

module.exports = logActivity;