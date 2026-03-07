const getDb = require('./db');

async function seedOffices() {
    const db = await getDb();
    const offices = [
        { name: 'Lahore High Court', type: 'High Court', city: 'Lahore', address: 'Mall Road, Lahore', phone: '042-99210100', hours: 'Mon-Fri 8AM-4PM', lat: 31.5580, lng: 74.3154 },
        { name: 'District Court Lahore', type: 'District Court', city: 'Lahore', address: 'Lower Mall, Lahore', phone: '042-99210200', hours: 'Mon-Fri 8AM-4PM', lat: 31.5497, lng: 74.3436 },
        { name: 'Punjab Bar Council', type: 'Bar Council', city: 'Lahore', address: 'Aiwan-e-Adl, Lahore', phone: '042-99210050', hours: 'Mon-Fri 9AM-5PM', lat: 31.5560, lng: 74.3100 },
        { name: 'Karachi High Court (Sindh)', type: 'High Court', city: 'Karachi', address: 'Court Road, Karachi', phone: '021-99211555', hours: 'Mon-Fri 8AM-4PM', lat: 24.8607, lng: 67.0011 },
        { name: 'District Court Karachi Central', type: 'District Court', city: 'Karachi', address: 'Nazimabad, Karachi', phone: '021-99260100', hours: 'Mon-Fri 8AM-4PM', lat: 24.9128, lng: 67.0300 },
        { name: 'Sindh Bar Council', type: 'Bar Council', city: 'Karachi', address: 'Sindh High Court Compound', phone: '021-99211600', hours: 'Mon-Fri 9AM-5PM', lat: 24.8615, lng: 67.0050 },
        { name: 'Islamabad High Court', type: 'High Court', city: 'Islamabad', address: 'Sector G-5, Islamabad', phone: '051-9202525', hours: 'Mon-Fri 8AM-4PM', lat: 33.7215, lng: 73.0479 },
        { name: 'District Court Islamabad', type: 'District Court', city: 'Islamabad', address: 'Sector G-11, Islamabad', phone: '051-9106900', hours: 'Mon-Fri 8AM-4PM', lat: 33.6938, lng: 73.0169 },
        { name: 'Supreme Court of Pakistan', type: 'Supreme Court', city: 'Islamabad', address: 'Constitution Avenue, Islamabad', phone: '051-9220581', hours: 'Mon-Fri 8:30AM-4:30PM', lat: 33.7294, lng: 73.0931 },
        { name: 'Islamabad Bar Council', type: 'Bar Council', city: 'Islamabad', address: 'F-8 Markaz, Islamabad', phone: '051-2855201', hours: 'Mon-Fri 9AM-5PM', lat: 33.7100, lng: 73.0400 }
    ];

    await db.exec('BEGIN TRANSACTION');
    try {
        const stmt = await db.prepare(`INSERT OR IGNORE INTO legal_offices (name, type, city, address, phone, hours, lat, lng) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
        for (const o of offices) await stmt.run(o.name, o.type, o.city, o.address, o.phone, o.hours, o.lat, o.lng);
        await stmt.finalize();

        const cats = [
            { name: 'Tenant Law', name_ur: 'کرایہ دار کا قانون', description: 'Rental disputes, eviction, lease agreements', icon: '🏠' },
            { name: 'Labour Law', name_ur: 'لیبر قانون', description: 'Workplace disputes, salaries, wrongful termination', icon: '👷' },
            { name: 'Consumer Rights', name_ur: 'صارفین کے حقوق', description: 'Product complaints, refunds, fraud', icon: '🛒' },
            { name: 'Family Law', name_ur: 'خاندانی قانون', description: 'Marriage, divorce, custody, inheritance', icon: '👨‍👩‍👧' },
            { name: 'Criminal Law', name_ur: 'فوجداری قانون', description: 'FIR, bail, theft, assault cases', icon: '⚖️' },
            { name: 'Property Law', name_ur: 'جائیداد کا قانون', description: 'Land disputes, registration, transfer', icon: '🏗️' },
            { name: 'Cyber Law', name_ur: 'سائبر قانون', description: 'Online fraud, harassment, data privacy', icon: '💻' },
            { name: 'Constitutional Rights', name_ur: 'آئینی حقوق', description: 'Fundamental rights, freedoms, government disputes', icon: '📜' }
        ];

        const catStmt = await db.prepare(`INSERT OR IGNORE INTO categories (name, name_ur, description, icon) VALUES (?, ?, ?, ?)`);
        for (const c of cats) await catStmt.run(c.name, c.name_ur, c.description, c.icon);
        await catStmt.finalize();
        await db.exec('COMMIT');
    } catch (e) {
        await db.exec('ROLLBACK');
        console.error(e);
    }

    console.log('✅ Seeded 10 legal offices and 8 categories.');
}

if (require.main === module) {
    seedOffices();
}
module.exports = seedOffices;
