const getDb = require('../utils/db');

exports.create = async (req, res) => {
    try {
        const { title, description, category_id, follow_up_date } = req.body;
        if (!title) return res.status(400).json({ error: 'Title is required' });

        const db = await getDb();
        const result = await db.run(
            'INSERT INTO cases (user_id, title, description, category_id, follow_up_date) VALUES (?, ?, ?, ?, ?)',
            req.user.id, title, description || '', category_id || null, follow_up_date || null
        );

        res.status(201).json({ id: result.lastID, message: 'Case created' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAll = async (req, res) => {
    try {
        const db = await getDb();
        const cases = await db.all('SELECT c.*, cat.name as category_name FROM cases c LEFT JOIN categories cat ON c.category_id = cat.id WHERE c.user_id = ? ORDER BY c.created_at DESC', req.user.id);
        res.json(cases);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const db = await getDb();
        const c = await db.get('SELECT c.*, cat.name as category_name FROM cases c LEFT JOIN categories cat ON c.category_id = cat.id WHERE c.id = ? AND c.user_id = ?', req.params.id, req.user.id);
        if (!c) return res.status(404).json({ error: 'Case not found' });
        res.json(c);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.update = async (req, res) => {
    try {
        const db = await getDb();
        const { title, description, status, category_id, follow_up_date } = req.body;

        const existing = await db.get('SELECT * FROM cases WHERE id = ? AND user_id = ?', req.params.id, req.user.id);
        if (!existing) return res.status(404).json({ error: 'Case not found' });

        await db.run(
            'UPDATE cases SET title=?, description=?, status=?, category_id=?, follow_up_date=?, updated_at=CURRENT_TIMESTAMP WHERE id=?',
            title || existing.title, description || existing.description, status || existing.status, category_id || existing.category_id, follow_up_date || existing.follow_up_date, req.params.id
        );

        res.json({ message: 'Case updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.remove = async (req, res) => {
    try {
        const db = await getDb();
        const result = await db.run('DELETE FROM cases WHERE id = ? AND user_id = ?', req.params.id, req.user.id);
        if (result.changes === 0) return res.status(404).json({ error: 'Case not found' });
        res.json({ message: 'Case deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
