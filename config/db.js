const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'smart_inventory',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Connection test
pool.getConnection()
  .then(connection => {
    console.log('✅ MySQL Database Connected Successfully');
    connection.release();
  })
  .catch(error => {
    console.error('❌ Database Connection Failed:', error.message);
  });

module.exports = pool;
