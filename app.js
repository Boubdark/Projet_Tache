const express = require('express');
const cors = require('cors');
const {authRequired, attachUser} = require('./middleware/auth');
const cookieParser = require('cookie-parser');
const app = express();
app.use(cookieParser());
app.use(cors());
app.use(express.json());

// routes publiques
app.use('/api/auth', require('./routes/auth.routes'));

// attache le user pour les routes protégées (optionnel, mais pratique)
app.use('/api', (req, res, next) => {
    const h = req.headers.authorization || '';
    if (h.startsWith('Bearer ')) {
        try {
            // on laisse authRequired faire la vérification stricte route par route
            // ici, on n’attache rien pour rester simple
        } catch {
        }
    }
    next();
});

// routes protégées
app.use('/api/users', require('./routes/user.routes'));
app.use('/api/tasks', require('./routes/task.routes'));

// health
app.get('/health', (_, res) => res.json({ok: true}));

// 404
app.use((req, res) => res.status(404).json({message: 'Not Found'}));

module.exports = app;
