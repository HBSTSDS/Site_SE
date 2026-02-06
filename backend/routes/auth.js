const express = require('express');
const router = express.Router();

// In-memory user storage (should be replaced with DB/File persistence)
let users = [];
let userIdCounter = 1;

// POST /api/auth/register
router.post('/register', (req, res) => {
    try {
        const { username, password, name, email, role, details } = req.body;

        // Basic validation
        if (!username || !password || !name || !email) {
            return res.status(400).json({
                success: false,
                message: 'Campos obrigatórios faltando (usuário, senha, nome, email).'
            });
        }

        // Check if user already exists
        const existingUser = users.find(u => u.username === username || u.email === email);
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Usuário ou E-mail já cadastrado.'
            });
        }

        const newUser = {
            id: userIdCounter++,
            username,
            password, // NOTE: In production, hash this password!
            name,
            email,
            role: role || 'customer', // 'customer' or 'wholesale'
            details: details || {},
            createdAt: new Date()
        };

        users.push(newUser);

        // Return user without password
        const { password: _, ...userWithoutPassword } = newUser;

        res.status(201).json({
            success: true,
            message: 'Usuário cadastrado com sucesso!',
            user: userWithoutPassword
        });

    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ success: false, message: 'Erro no servidor ao registrar.' });
    }
});

// POST /api/auth/login
router.post('/login', (req, res) => {
    try {
        const { username, password } = req.body;

        const user = users.find(u =>
            (u.username === username || u.email === username) && u.password === password
        );

        if (!user) {
            // Check for admin backdoor (as per legacy code)
            if (username === 'ADM13' && password === '1234') {
                return res.json({
                    success: true,
                    user: {
                        id: 999,
                        username: 'ADM13',
                        name: 'Administrador 13',
                        email: 'admin@souvenir.com',
                        role: 'wholesale'
                    }
                });
            }

            return res.status(401).json({
                success: false,
                message: 'Usuário ou senha inválidos.'
            });
        }

        const { password: _, ...userWithoutPassword } = user;

        res.json({
            success: true,
            user: userWithoutPassword
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, message: 'Erro no servidor ao entrar.' });
    }
});

// GET /api/auth/users (Debug only - remove in production)
router.get('/users', (req, res) => {
    res.json(users);
});

module.exports = router;
