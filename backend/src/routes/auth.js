const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
// const db = require('../config/database'); // Removed SQLite dependency
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'desa-nagabosar-secret-key-2026';

// Login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: 'Username dan password harus diisi'
            });
        }

        // Hardcoded admin credentials
        if (username === 'NagaBosarAdmin' && password === 'NagaBosar21167') {
            const admin = {
                id: 1, // Assuming ID 1 for the main admin
                username: 'NagaBosarAdmin',
                name: 'Admin Naga Bosar'
            };

            const token = jwt.sign(
                { id: admin.id, username: admin.username, name: admin.name },
                JWT_SECRET,
                { expiresIn: '24h' }
            );

            return res.json({
                success: true,
                message: 'Login berhasil',
                data: {
                    token,
                    admin
                }
            });
        }

        // Fallback to DB check (optional, but requested "hanya butuh 1 user permanen", so maybe we can strictly enforce this or leave DB check for legacy/other users if any)
        // For now, I will return error if not matching hardcoded, as per "hanya butuh 1 user permanen"
        return res.status(401).json({
            success: false,
            message: 'Username atau password salah'
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server'
        });
    }
});

// Verify token
router.get('/verify', authMiddleware, (req, res) => {
    res.json({
        success: true,
        message: 'Token valid',
        data: {
            admin: req.admin
        }
    });
});

// Logout (client-side, just verify they need to delete token)
router.post('/logout', (req, res) => {
    res.json({
        success: true,
        message: 'Logout berhasil'
    });
});

module.exports = router;
