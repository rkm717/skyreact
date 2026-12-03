const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const env = (name, fallback = '') => (process.env[name] === undefined ? fallback : process.env[name]);

const config = {
  port: Number(env('PORT', 5000)),
  db: {
    host: env('DB_HOST', 'localhost'),
    port: Number(env('DB_PORT', 3306)),
    database: env('DB_NAME', 'skyreact'),
    user: env('DB_USER', 'root'),
    password: env('DB_PASSWORD'),
  },
  jwtSecret: env('JWT_SECRET'),
  admin: { name: env('ADMIN_NAME', 'Site Admin'), email: env('ADMIN_EMAIL'), password: env('ADMIN_PASSWORD') },
  mail: {
    to: env('MAIL_TO'),
    fromName: env('MAIL_FROM_NAME', 'SkyView Website'),
    smtp: {
      host: env('SMTP_HOST'),
      port: Number(env('SMTP_PORT', 465)),
      secure: env('SMTP_SECURE', 'true') === 'true',
      user: env('SMTP_USER'),
      pass: env('SMTP_PASS'),
    },
  },
  publicUrl: env('PUBLIC_URL', 'http://localhost:5000').replace(/\/$/, ''),
  uploadsDir: path.join(__dirname, '..', 'uploads'),
};

if (!config.jwtSecret || config.jwtSecret.length < 32) {
  throw new Error('JWT_SECRET in backend/.env must be a random string of at least 32 characters.');
}

module.exports = config;
