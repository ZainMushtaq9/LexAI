require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const initDatabase = require('./src/utils/initDb');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:3000'] }));
app.use(express.json());

app.use('/api/auth', require('./src/routes/authRoutes'));
app.use('/api/ai', require('./src/routes/aiRoutes'));
app.use('/api/offices', require('./src/routes/officeRoutes'));
app.use('/api/categories', require('./src/routes/categoryRoutes'));
app.use('/api/cases', require('./src/routes/caseRoutes'));
app.use('/api/admin', require('./src/routes/adminRoutes'));

app.get('/api/health', (req, res) => res.json({ status: 'ok', app: 'LexAI', timestamp: new Date().toISOString() }));
app.get('/api', (req, res) => res.json({
    name: 'LexAI API',
    version: '1.0.0',
    endpoints: {
        auth: '/api/auth (POST /register, POST /login, GET /profile)',
        ai: '/api/ai (POST /chat, POST /generate-letter, POST /document-checklist, GET /history, DELETE /history)',
        offices: '/api/offices (GET /, GET /:id) — supports ?city= and ?type= filters',
        categories: '/api/categories (GET /, GET /:id)',
        cases: '/api/cases (POST /, GET /, GET /:id, PUT /:id, DELETE /:id)',
        admin: '/api/admin (GET /stats, GET /users, DELETE /users/:id)'
    }
}));

// Initialize DB then start server
initDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 LexAI backend running on http://localhost:${PORT}`);
        console.log(`📋 API docs at http://localhost:${PORT}/api`);
    });
}).catch(err => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
});
