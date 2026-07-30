const { Pool } = require('pg');

const db = new Pool({
    host: 'localhost',
    port: 5432,
    database: 'biz_platform',
    user: process.env.USER || 'xbmb' // Odatda Linux user nomi bo'ladi
});

const createTableQuery = `
CREATE TABLE IF NOT EXISTS user_contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    contact_name VARCHAR(255),
    contact_phone VARCHAR(20) NOT NULL,
    is_registered BOOLEAN DEFAULT FALSE,
    registered_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, contact_phone)
);
CREATE INDEX IF NOT EXISTS idx_user_contacts_user_id ON user_contacts(user_id);
CREATE INDEX IF NOT EXISTS idx_user_contacts_phone ON user_contacts(contact_phone);
`;

db.query(createTableQuery)
    .then(() => {
        console.log("user_contacts jadvali muvaffaqiyatli yaratildi.");
        process.exit(0);
    })
    .catch(err => {
        console.error("Xatolik yuz berdi:", err);
        process.exit(1);
    });
