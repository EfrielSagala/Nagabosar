const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'desa-nagabosar-secret-key-2026';

const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Akses ditolak. Token tidak ditemukan.'
            });
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, JWT_SECRET);

        req.admin = decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Token tidak valid atau sudah kadaluarsa.'
        });
    }
};

// Optional auth - doesn't block if no token, but adds admin info if present
const optionalAuth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1];
            const decoded = jwt.verify(token, JWT_SECRET);
            req.admin = decoded;
        }

        next();
    } catch (error) {
        // Continue without auth
        next();
    }
};

module.exports = { authMiddleware, optionalAuth };
