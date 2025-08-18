const jwt = require('jsonwebtoken');
const User = require('../models/User');

function authRequired(req, res, next) {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return res.status(401).json({ message: 'Token manquant' });

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = payload; // { id, role }
        next();
    } catch {
        return res.status(401).json({ message: 'Token invalide' });
    }
}

function requireRole(...roles) {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ message: 'Accès interdit' });
        }
        next();
    };
}

async function attachUser(req, res, next) {
    if (!req.user?.id) return next();
    req.me = await User.findById(req.user.id).select('-password');
    next();
}

module.exports = { authRequired, requireRole, attachUser };
