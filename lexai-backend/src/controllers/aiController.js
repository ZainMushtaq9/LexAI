const { GoogleGenerativeAI } = require('@google/generative-ai');
const getDb = require('../utils/db');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const SYSTEM_PROMPT = `You are LexAI, a legal assistant for Pakistan. You help users understand their legal rights.
Rules:
- Answer in the SAME language the user writes in (Urdu or English).
- Use simple, plain language — avoid legal jargon.
- Reference relevant Pakistani laws (e.g., Rent Restriction Act, Consumer Protection Act).
- When possible, suggest which court or office to approach.
- If a question is outside Pakistan law, politely say so.
- Never give financial or medical advice.
- Keep answers concise but helpful.`;

exports.chat = async (req, res) => {
    try {
        const { message, session_id } = req.body;
        if (!message) return res.status(400).json({ error: 'Message is required' });

        const userId = req.user ? req.user.id : null;
        const db = await getDb();

        // Anonymous limit
        if (!userId && session_id) {
            let session = await db.get('SELECT * FROM anonymous_sessions WHERE session_id = ?', session_id);
            if (!session) {
                await db.run('INSERT INTO anonymous_sessions (session_id, question_count) VALUES (?, 0)', session_id);
                session = { question_count: 0 };
            }
            if (session.question_count >= 3) {
                return res.status(403).json({ error: 'Anonymous limit reached. Please register for unlimited access.' });
            }
            await db.run('UPDATE anonymous_sessions SET question_count = question_count + 1 WHERE session_id = ?', session_id);
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        const result = await model.generateContent(`${SYSTEM_PROMPT}\n\nUser question: ${message}`);
        const reply = result.response.text();

        // Save history
        if (userId) {
            await db.run('INSERT INTO chat_history (user_id, role, message) VALUES (?, ?, ?)', userId, 'user', message);
            await db.run('INSERT INTO chat_history (user_id, role, message) VALUES (?, ?, ?)', userId, 'assistant', reply);
        } else if (session_id) {
            await db.run('INSERT INTO chat_history (session_id, role, message) VALUES (?, ?, ?)', session_id, 'user', message);
            await db.run('INSERT INTO chat_history (session_id, role, message) VALUES (?, ?, ?)', session_id, 'assistant', reply);
        }

        res.json({ reply });
    } catch (err) {
        res.status(500).json({ error: 'AI service unavailable: ' + err.message });
    }
};

exports.generateLetter = async (req, res) => {
    try {
        const { subject, details, recipient } = req.body;
        if (!subject || !details) return res.status(400).json({ error: 'Subject and details required' });

        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        const prompt = `Generate a formal legal complaint letter in English for Pakistan.
Subject: ${subject}
Details: ${details}
${recipient ? 'Recipient: ' + recipient : ''}
Format it professionally with date, subject line, body, and signature area.`;

        const result = await model.generateContent(prompt);
        const letter = result.response.text();

        if (req.user) {
            const db = await getDb();
            await db.run('INSERT INTO letters (user_id, title, content) VALUES (?, ?, ?)', req.user.id, subject, letter);
        }

        res.json({ letter });
    } catch (err) {
        res.status(500).json({ error: 'AI service unavailable: ' + err.message });
    }
};

exports.documentChecklist = async (req, res) => {
    try {
        const { case_type } = req.body;
        if (!case_type) return res.status(400).json({ error: 'Case type required' });

        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        const prompt = `For a ${case_type} case in Pakistan, list the required documents as a JSON array of strings. Only output the JSON array, nothing else.`;

        const result = await model.generateContent(prompt);
        let text = result.response.text().trim();
        text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '');

        res.json({ documents: JSON.parse(text) });
    } catch (err) {
        res.status(500).json({ error: 'AI service unavailable: ' + err.message });
    }
};

exports.getHistory = async (req, res) => {
    try {
        const db = await getDb();
        const history = await db.all('SELECT * FROM chat_history WHERE user_id = ? ORDER BY created_at DESC LIMIT 50', req.user.id);
        res.json(history);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteHistory = async (req, res) => {
    try {
        const db = await getDb();
        await db.run('DELETE FROM chat_history WHERE user_id = ?', req.user.id);
        res.json({ message: 'Chat history cleared' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
