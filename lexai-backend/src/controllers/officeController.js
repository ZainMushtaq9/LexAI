const getDb = require('../utils/db');

exports.getAll = async (req, res) => {
    try {
        const { city, type } = req.query;
        const db = await getDb();
        let sql = 'SELECT * FROM legal_offices WHERE 1=1';
        const params = [];
        if (city) { sql += ' AND city = ?'; params.push(city); }
        if (type) { sql += ' AND type = ?'; params.push(type); }
        const offices = await db.all(sql, ...params);
        res.json(offices);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const db = await getDb();
        const office = await db.get('SELECT * FROM legal_offices WHERE id = ?', req.params.id);
        if (!office) return res.status(404).json({ error: 'Office not found' });
        res.json(office);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getCategories = async (req, res) => {
    try {
        const db = await getDb();
        const cats = await db.all('SELECT * FROM categories');
        res.json(cats);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getCategoryById = async (req, res) => {
    try {
        const db = await getDb();
        const cat = await db.get('SELECT * FROM categories WHERE id = ?', req.params.id);
        if (!cat) return res.status(404).json({ error: 'Category not found' });
        res.json(cat);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
