const bcrypt = require('bcrypt');
const getDb = require('./db');

async function seedUsers() {
    const db = await getDb();
    const hash = await bcrypt.hash('Test1234!', 10);

    const users = [
        { name: 'Admin LexAI', email: 'admin@lexai.com', password: hash, role: 'admin' },
        { name: 'Student Demo', email: 'student_demo@test.com', password: hash, role: 'user' },
        { name: 'Zain Mushtaq', email: 'zainmushtaq5439@gmail.com', password: hash, role: 'admin' }
    ];

    const stmt = await db.prepare('INSERT OR IGNORE INTO users (name, email, password, role) VALUES (?, ?, ?, ?)');
    for (const u of users) {
        await stmt.run(u.name, u.email, u.password, u.role);
    }
    await stmt.finalize();
    console.log('✅ LexAI users seeded: admin@lexai.com / student_demo@test.com / zainmushtaq5439@gmail.com (password: Test1234!)');
}

if (require.main === module) {
    seedUsers();
}
module.exports = seedUsers;
