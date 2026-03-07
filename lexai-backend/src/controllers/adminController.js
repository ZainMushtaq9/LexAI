const getDb = require('../utils/db');

exports.getStats = async (req, res) => {
    try {
        const db = await getDb();
        const userCount = (await db.get('SELECT COUNT(*) as count FROM users')).count;
        const chatCount = (await db.get('SELECT COUNT(*) as count FROM chat_history')).count;
        const letterCount = (await db.get('SELECT COUNT(*) as count FROM letters')).count;
        const caseCount = (await db.get('SELECT COUNT(*) as count FROM cases')).count;
        res.json({ userCount, chatCount, letterCount, caseCount });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const { search } = req.query;
        const db = await getDb();
        let sql = 'SELECT id, name, email, role, created_at FROM users';
        const params = [];
        if (search) { sql += ' WHERE name LIKE ? OR email LIKE ?'; params.push(`%${search}%`, `%${search}%`); }
        sql += ' ORDER BY created_at DESC';
        const users = await db.all(sql, ...params);
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const db = await getDb();
        const result = await db.run('DELETE FROM users WHERE id = ? AND role != ?', req.params.id, 'admin');
        if (result.changes === 0) return res.status(404).json({ error: 'User not found or is admin' });
        res.json({ message: 'User deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
