// Fill the database with the website's current content (from seed/*.json) and copy its images
// into uploads/. Existing rows are left alone unless you pass --reset, which overwrites pages,
// posts and settings with the seed copies (form submissions, uploads and admins are kept).
//
//   npm run seed            first-time fill
//   npm run seed -- --reset put the original content back
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const config = require('../src/config');
const { pool, query, one } = require('../src/db');
const { imageSize, MIME, isEmail } = require('../src/util');

const RESET = process.argv.includes('--reset');
const SEED = path.join(__dirname, '..', 'seed');
const IMAGES = path.join(__dirname, '..', '..', 'react-app', 'public', 'assets', 'images');
const read = (name) => JSON.parse(fs.readFileSync(path.join(SEED, name), 'utf8'));

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

async function seedImages() {
  let added = 0;
  for (const file of walk(IMAGES)) {
    const rel = `images/${path.relative(IMAGES, file).split(path.sep).join('/')}`;
    const buf = fs.readFileSync(file);
    const info = imageSize(buf);
    if (!info || !MIME[info.type]) continue;
    const dest = path.join(config.uploadsDir, rel);
    if (!fs.existsSync(dest) || RESET) {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      if (!fs.existsSync(dest)) fs.copyFileSync(file, dest);
    }
    const exists = await one('SELECT id FROM media WHERE path = ?', [rel]);
    if (!exists) {
      await query('INSERT INTO media (path, original_name, mime, size, width, height) VALUES (?, ?, ?, ?, ?, ?)', [
        rel, path.basename(file), MIME[info.type], buf.length, info.width, info.height,
      ]);
      added += 1;
    }
  }
  return added;
}

async function upsert(table, keyColumn, row) {
  const values = { ...row };
  ['css', 'categories', 'related'].forEach((k) => {
    if (k in values) values[k] = JSON.stringify(values[k]);
  });
  const existing = await one(`SELECT id FROM ${table} WHERE ${keyColumn} = ?`, [row[keyColumn]]);
  if (!existing) {
    await query(`INSERT INTO ${table} SET ?`, [values]);
    return 'added';
  }
  if (RESET) {
    await query(`UPDATE ${table} SET ? WHERE id = ?`, [values, existing.id]);
    return 'reset';
  }
  return 'kept';
}

(async () => {
  const tally = (list) => list.reduce((acc, r) => ({ ...acc, [r]: (acc[r] || 0) + 1 }), {});

  const settings = read('settings.json');
  const settingResults = [];
  for (const [key, value] of Object.entries(settings)) {
    const exists = await one('SELECT `key` FROM settings WHERE `key` = ?', [key]);
    if (!exists || RESET) {
      await query('INSERT INTO settings (`key`, value) VALUES (?, CAST(? AS JSON)) ON DUPLICATE KEY UPDATE value = VALUES(value)', [key, JSON.stringify(value)]);
      settingResults.push(exists ? 'reset' : 'added');
    } else settingResults.push('kept');
  }

  const pageResults = [];
  for (const page of read('pages.json')) pageResults.push(await upsert('pages', 'path', page));
  const postResults = [];
  for (const post of read('posts.json')) postResults.push(await upsert('posts', 'slug', post));
  const images = await seedImages();

  let adminNote = 'kept existing admin account(s)';
  const admins = await one('SELECT COUNT(*) n FROM users');
  if (!admins.n) {
    const { name, email, password } = config.admin;
    if (!isEmail(email) || String(password).length < 10) {
      adminNote = 'NO admin created: set ADMIN_EMAIL and ADMIN_PASSWORD (10+ characters) in .env and run again';
    } else {
      await query('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)', [name, email.toLowerCase(), await bcrypt.hash(password, 12)]);
      adminNote = `created admin ${email} (password from ADMIN_PASSWORD in .env)`;
    }
  }

  console.log('settings', tally(settingResults));
  console.log('pages   ', tally(pageResults));
  console.log('posts   ', tally(postResults));
  console.log('images  ', `${images} added to the media library`);
  console.log('admin   ', adminNote);
  await pool.end();
})().catch(async (error) => {
  console.error(`Seeding failed: ${error.message}`);
  await pool.end();
  process.exit(1);
});
