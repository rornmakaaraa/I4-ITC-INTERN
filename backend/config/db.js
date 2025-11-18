const mysql = require('mysql2/promise');
require('dotenv').config();

const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'service',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test the connection and export the pool
const testConnection = async () => {
    try {
        const [rows] = await db.query('SELECT 1');
        console.log('Database connection successful');
    } catch (error) {
        console.error('Database connection failed:', error.message);
        process.exit(1); // Exit process on DB connection failure
    }
};

testConnection();

module.exports = db;