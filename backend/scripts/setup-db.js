// Create the tables (safe to run again: existing tables and data are kept).
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const config = require('../src/config');

(async () => {
  const conn = await mysql.createConnection({ ...config.db, multipleStatements: true });
  await conn.query(fs.readFileSync(path.join(__dirname, '..', 'sql', 'schema.sql'), 'utf8'));
  const [tables] = await conn.query('SHOW TABLES');
  console.log(`Database "${config.db.database}" ready: ${tables.map((t) => Object.values(t)[0]).join(', ')}`);
  await conn.end();
})().catch((error) => {
  console.error(`Could not set up the database: ${error.message}`);
  process.exit(1);
});
