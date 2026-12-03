const mysql = require('mysql2/promise');
const config = require('./config');

const pool = mysql.createPool({
  ...config.db,
  connectionLimit: 10,
  charset: 'utf8mb4',
  // DATETIME values come back as 'YYYY-MM-DD HH:MM:SS' strings (no time-zone shifts).
  dateStrings: true,
});

async function query(sql, params) {
  const [rows] = await pool.query(sql, params);
  return rows;
}

async function one(sql, params) {
  const rows = await query(sql, params);
  return rows[0] || null;
}

/** Read a settings document (JSON); returns `fallback` when missing. */
async function getSetting(key, fallback = null) {
  const row = await one('SELECT value FROM settings WHERE `key` = ?', [key]);
  return row ? row.value : fallback;
}

async function setSetting(key, value) {
  await query('INSERT INTO settings (`key`, value) VALUES (?, CAST(? AS JSON)) ON DUPLICATE KEY UPDATE value = VALUES(value)', [
    key,
    JSON.stringify(value),
  ]);
}

module.exports = { pool, query, one, getSetting, setSetting };
