const express = require('express');
const router = express.Router();
const ai = require('../controllers/aiController');
const { authMiddleware } = require('../middleware/auth');

// Chat — works both authenticated and anonymous
router.post('/chat', (req, res, next) => {
    const header = req.headers.authorization;
    if (header && header.startsWith('Bearer ')) {
        return authMiddleware(req, res, next);
    }
    next();
}, ai.chat);

// These need auth
router.post('/generate-letter', authMiddleware, ai.generateLetter);
router.post('/document-checklist', authMiddleware, ai.documentChecklist);
router.get('/history', authMiddleware, ai.getHistory);
router.delete('/history', authMiddleware, ai.deleteHistory);

module.exports = router;
