const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const rateLimit = require('express-rate-limit');
const config = require('../config');
const { query, one, getSetting, setSetting } = require('../db');
const { HttpError, wrap, isEmail, slugify, articleHeadings, readTime, imageSize, MIME, toBool, stripTags } = require('../util');
const { signToken, requireAdmin } = require('../auth');
const { parseJson, postCard, formatDate } = require('../content');
const { mailSettings, sendMail } = require('../mailer');

const router = express.Router();

/* ---------- Sign in ---------- */
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, message: { error: 'Too many sign-in attempts. Try again in 15 minutes.' } });

router.post(
  '/login',
  loginLimiter,
  wrap(async (req, res) => {
    const email = String((req.body && req.body.email) || '').trim().toLowerCase();
    const password = String((req.body && req.body.password) || '');
    const user = await one('SELECT * FROM users WHERE email = ?', [email]);
    const ok = user && (await bcrypt.compare(password, user.password_hash));
    if (!ok) throw new HttpError(401, 'Email or password is incorrect.');
    res.json({ token: signToken(user), user: { id: user.id, name: user.name, email: user.email } });
  })
);

router.use(requireAdmin);

router.get('/me', (req, res) => res.json({ user: req.user }));

router.post(
  '/password',
  wrap(async (req, res) => {
    const { current, next } = req.body || {};
    const user = await one('SELECT * FROM users WHERE id = ?', [req.user.id]);
    if (!(await bcrypt.compare(String(current || ''), user.password_hash))) throw new HttpError(400, 'Your current password is incorrect.');
    if (String(next || '').length < 10) throw new HttpError(400, 'Use at least 10 characters for the new password.');
    await query('UPDATE users SET password_hash = ? WHERE id = ?', [await bcrypt.hash(String(next), 12), user.id]);
    res.json({ ok: true });
  })
);

router.put(
  '/profile',
  wrap(async (req, res) => {
    const name = String((req.body && req.body.name) || '').trim().slice(0, 120);
    const email = String((req.body && req.body.email) || '').trim().toLowerCase();
    if (!name) throw new HttpError(400, 'Please enter your name.');
    if (!isEmail(email)) throw new HttpError(400, 'Please enter a valid email address.');
    const taken = await one('SELECT id FROM users WHERE email = ? AND id <> ?', [email, req.user.id]);
    if (taken) throw new HttpError(400, 'Another admin already uses that email.');
    await query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, req.user.id]);
    res.json({ user: { id: req.user.id, name, email } });
  })
);

/* ---------- Admin users ---------- */
router.get('/users', wrap(async (req, res) => res.json({ users: await query('SELECT id, name, email, created_at FROM users ORDER BY id') })));

router.post(
  '/users',
  wrap(async (req, res) => {
    const name = String((req.body && req.body.name) || '').trim().slice(0, 120);
    const email = String((req.body && req.body.email) || '').trim().toLowerCase();
    const password = String((req.body && req.body.password) || '');
    if (!name || !isEmail(email)) throw new HttpError(400, 'Please enter a name and a valid email.');
    if (password.length < 10) throw new HttpError(400, 'Use at least 10 characters for the password.');
    if (await one('SELECT id FROM users WHERE email = ?', [email])) throw new HttpError(400, 'An admin with that email already exists.');
    const r = await query('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)', [name, email, await bcrypt.hash(password, 12)]);
    res.json({ id: r.insertId });
  })
);

router.delete(
  '/users/:id',
  wrap(async (req, res) => {
    if (Number(req.params.id) === req.user.id) throw new HttpError(400, 'You cannot delete your own account.');
    await query('DELETE FROM users WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  })
);

/* ---------- Dashboard ---------- */
router.get(
  '/dashboard',
  wrap(async (req, res) => {
    const count = async (sql) => (await one(sql)).n;
    res.json({
      pages: await count('SELECT COUNT(*) n FROM pages'),
      posts: await count('SELECT COUNT(*) n FROM posts'),
      drafts: await count("SELECT COUNT(*) n FROM posts WHERE status = 'draft'"),
      media: await count('SELECT COUNT(*) n FROM media'),
      submissions: await count('SELECT COUNT(*) n FROM submissions'),
      unread: await count('SELECT COUNT(*) n FROM submissions WHERE is_read = 0'),
      recent: await query('SELECT id, form_type, name, email, email_status, is_read, created_at FROM submissions ORDER BY id DESC LIMIT 8'),
      mailReady: await mailReady(),
    });
  })
);

async function mailReady() {
  const m = await mailSettings();
  return Boolean(m.to && m.smtp.host && m.smtp.user && m.smtp.pass);
}

/* ---------- Pages ---------- */
const pageOut = (p) => ({
  id: p.id,
  path: p.path,
  label: p.label,
  metaTitle: p.meta_title,
  metaDescription: p.meta_description || '',
  bodyClass: p.body_class,
  mainClass: p.main_class,
  css: parseJson(p.css, []),
  content: p.content,
  status: p.status,
  isSystem: Boolean(p.is_system),
  updatedAt: p.updated_at,
});

router.get(
  '/pages',
  wrap(async (req, res) => {
    const rows = await query('SELECT id, path, label, meta_title, status, is_system, updated_at FROM pages ORDER BY path = "/" DESC, path');
    res.json({ pages: rows.map((p) => ({ id: p.id, path: p.path, label: p.label, metaTitle: p.meta_title, status: p.status, isSystem: Boolean(p.is_system), updatedAt: p.updated_at })) });
  })
);

router.get(
  '/pages/:id',
  wrap(async (req, res) => {
    const page = await one('SELECT * FROM pages WHERE id = ?', [req.params.id]);
    if (!page) throw new HttpError(404, 'Page not found');
    res.json({ page: pageOut(page) });
  })
);

const RESERVED = /^\/(admin|blog\/.+|api|uploads|assets|css|static)(\/|$)/;
function pageInput(body, existing) {
  const b = body || {};
  let pagePath = existing && existing.is_system ? existing.path : `/${String(b.path || '').trim().replace(/^\/+|\/+$/g, '')}`;
  if (pagePath !== '/' && !/^(\/[a-z0-9][a-z0-9-]*)+$/.test(pagePath)) throw new HttpError(400, 'Use a web address made of lowercase letters, numbers and dashes, like /our-team.');
  if (!existing && RESERVED.test(pagePath)) throw new HttpError(400, 'That web address is reserved.');
  const css = Array.isArray(b.css) ? b.css.map(String).filter((f) => /^[a-z0-9-]+\.css$/.test(f)) : ['style.css', 'locations.css'];
  return {
    path: pagePath,
    label: String(b.label || b.metaTitle || pagePath).trim().slice(0, 191),
    meta_title: String(b.metaTitle || '').trim().slice(0, 255),
    meta_description: String(b.metaDescription || '').trim().slice(0, 2000),
    body_class: String(b.bodyClass || 'site-consistency').replace(/[^A-Za-z0-9 _-]/g, '').slice(0, 255),
    main_class: String(b.mainClass || '').replace(/[^A-Za-z0-9 _-]/g, '').slice(0, 255),
    css: JSON.stringify(css.length ? css : ['style.css']),
    content: String(b.content || ''),
    status: b.status === 'draft' ? 'draft' : 'published',
  };
}

router.post(
  '/pages',
  wrap(async (req, res) => {
    const data = pageInput(req.body);
    if (await one('SELECT id FROM pages WHERE path = ?', [data.path])) throw new HttpError(400, 'A page with that web address already exists.');
    const r = await query('INSERT INTO pages SET ?', [data]);
    res.json({ page: pageOut(await one('SELECT * FROM pages WHERE id = ?', [r.insertId])) });
  })
);

router.put(
  '/pages/:id',
  wrap(async (req, res) => {
    const existing = await one('SELECT * FROM pages WHERE id = ?', [req.params.id]);
    if (!existing) throw new HttpError(404, 'Page not found');
    const data = pageInput(req.body, existing);
    const clash = await one('SELECT id FROM pages WHERE path = ? AND id <> ?', [data.path, existing.id]);
    if (clash) throw new HttpError(400, 'A page with that web address already exists.');
    await query('UPDATE pages SET ? WHERE id = ?', [data, existing.id]);
    res.json({ page: pageOut(await one('SELECT * FROM pages WHERE id = ?', [existing.id])) });
  })
);

router.delete(
  '/pages/:id',
  wrap(async (req, res) => {
    const page = await one('SELECT * FROM pages WHERE id = ?', [req.params.id]);
    if (!page) throw new HttpError(404, 'Page not found');
    if (page.is_system) throw new HttpError(400, 'Built-in pages cannot be deleted. Set them to Draft to hide them instead.');
    await query('DELETE FROM pages WHERE id = ?', [page.id]);
    res.json({ ok: true });
  })
);

/* ---------- Blog posts ---------- */
const postOut = (p) => ({
  id: p.id,
  slug: p.slug,
  title: p.title,
  metaTitle: p.meta_title,
  metaDescription: p.meta_description || '',
  excerpt: p.excerpt || '',
  content: p.content,
  image: p.image || '',
  imageAlt: p.image_alt || '',
  imageWidth: p.image_width,
  imageHeight: p.image_height,
  cardImage: p.card_image || '',
  categories: parseJson(p.categories, []),
  related: parseJson(p.related, []),
  readTime: p.read_time,
  canonicalUrl: p.canonical_url,
  shareImage: p.share_image,
  isFeatured: Boolean(p.is_featured),
  status: p.status,
  publishedAt: String(p.published_at || '').replace(' ', 'T').slice(0, 16),
  updatedAt: p.updated_at,
});

router.get(
  '/posts',
  wrap(async (req, res) => {
    const rows = await query('SELECT id, slug, title, excerpt, image, card_image, categories, published_at, is_featured, status, updated_at FROM posts ORDER BY published_at DESC, id DESC');
    res.json({
      posts: rows.map((r) => ({ ...postCard(r), id: r.id, status: r.status, updatedAt: r.updated_at })),
      categories: [...new Set(rows.flatMap((r) => parseJson(r.categories, [])))].sort((a, b) => a.localeCompare(b)),
    });
  })
);

router.get(
  '/posts/:id',
  wrap(async (req, res) => {
    const post = await one('SELECT * FROM posts WHERE id = ?', [req.params.id]);
    if (!post) throw new HttpError(404, 'Post not found');
    res.json({ post: postOut(post) });
  })
);

async function postInput(b = {}, id = null) {
  const title = String(b.title || '').trim().slice(0, 255);
  if (!title) throw new HttpError(400, 'Please enter a title.');
  const slug = slugify(b.slug || title);
  if (!slug) throw new HttpError(400, 'Please enter a web address (slug).');
  const clash = await one('SELECT id FROM posts WHERE slug = ? AND id <> ?', [slug, id || 0]);
  if (clash) throw new HttpError(400, 'Another post already uses that web address.');
  const { html } = articleHeadings(String(b.content || ''));
  const published = String(b.publishedAt || '').match(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?/)
    ? `${b.publishedAt.slice(0, 10)} ${(b.publishedAt.slice(11, 16) || '09:00')}:00`
    : new Date().toISOString().slice(0, 19).replace('T', ' ');
  const categories = (Array.isArray(b.categories) ? b.categories : [])
    .map((c) => String(c).trim().slice(0, 80))
    .filter(Boolean);
  return {
    slug,
    title,
    meta_title: String(b.metaTitle || '').trim().slice(0, 255),
    meta_description: String(b.metaDescription || '').trim().slice(0, 2000),
    excerpt: String(b.excerpt || '').trim().slice(0, 2000) || stripTags(html).slice(0, 160).replace(/\s\S*$/, '…'),
    content: html,
    image: String(b.image || '').slice(0, 255) || null,
    image_alt: String(b.imageAlt || '').slice(0, 255),
    image_width: Number(b.imageWidth) || null,
    image_height: Number(b.imageHeight) || null,
    card_image: String(b.cardImage || '').slice(0, 255) || null,
    categories: JSON.stringify([...new Set(categories)]),
    related: JSON.stringify((Array.isArray(b.related) ? b.related : []).map(String).slice(0, 3)),
    read_time: String(b.readTime || '').trim().slice(0, 40) || readTime(html),
    canonical_url: String(b.canonicalUrl || '').trim().slice(0, 255),
    share_image: String(b.shareImage || '').trim().slice(0, 255),
    is_featured: toBool(b.isFeatured) ? 1 : 0,
    status: b.status === 'draft' ? 'draft' : 'published',
    published_at: published,
  };
}

router.post(
  '/posts',
  wrap(async (req, res) => {
    const data = await postInput(req.body);
    const r = await query('INSERT INTO posts SET ?', [data]);
    res.json({ post: postOut(await one('SELECT * FROM posts WHERE id = ?', [r.insertId])) });
  })
);

router.put(
  '/posts/:id',
  wrap(async (req, res) => {
    const existing = await one('SELECT id FROM posts WHERE id = ?', [req.params.id]);
    if (!existing) throw new HttpError(404, 'Post not found');
    const data = await postInput(req.body, existing.id);
    await query('UPDATE posts SET ? WHERE id = ?', [data, existing.id]);
    res.json({ post: postOut(await one('SELECT * FROM posts WHERE id = ?', [existing.id])) });
  })
);

router.delete(
  '/posts/:id',
  wrap(async (req, res) => {
    await query('DELETE FROM posts WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  })
);

/* ---------- Media library ---------- */
const ALLOWED = new Set(['png', 'jpeg', 'gif', 'webp']);
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 20 },
});

/** Check the bytes really are an image we accept; returns { type, width, height }. */
function inspectImage(file) {
  const info = imageSize(file.buffer);
  if (!info || !ALLOWED.has(info.type)) throw new HttpError(400, `${file.originalname}: only JPG, PNG, GIF and WebP images can be uploaded.`);
  return info;
}

const mediaOut = (m) => ({ ...m, url: `/uploads/${m.path}` });

router.get(
  '/media',
  wrap(async (req, res) => {
    const search = String(req.query.q || '').trim();
    const rows = search
      ? await query('SELECT * FROM media WHERE path LIKE ? OR alt LIKE ? OR original_name LIKE ? ORDER BY id DESC', [`%${search}%`, `%${search}%`, `%${search}%`])
      : await query('SELECT * FROM media ORDER BY id DESC');
    res.json({ media: rows.map(mediaOut) });
  })
);

router.post(
  '/media',
  upload.array('files', 20),
  wrap(async (req, res) => {
    if (!req.files || !req.files.length) throw new HttpError(400, 'Choose at least one image.');
    const infos = req.files.map(inspectImage);
    const now = new Date();
    const folder = `library/${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}`;
    fs.mkdirSync(path.join(config.uploadsDir, folder), { recursive: true });
    const created = [];
    for (let i = 0; i < req.files.length; i += 1) {
      const file = req.files[i];
      const info = infos[i];
      const ext = info.type === 'jpeg' ? 'jpg' : info.type;
      const base = slugify(path.parse(file.originalname).name).slice(0, 60) || 'image';
      const rel = `${folder}/${base}-${crypto.randomBytes(4).toString('hex')}.${ext}`;
      fs.writeFileSync(path.join(config.uploadsDir, rel), file.buffer);
      const r = await query('INSERT INTO media (path, original_name, mime, size, width, height, alt) VALUES (?, ?, ?, ?, ?, ?, ?)', [
        rel,
        file.originalname.slice(0, 255),
        MIME[info.type],
        file.size,
        info.width,
        info.height,
        String(req.body.alt || '').slice(0, 255),
      ]);
      created.push(mediaOut(await one('SELECT * FROM media WHERE id = ?', [r.insertId])));
    }
    res.json({ media: created });
  })
);

// Replace the file behind an existing image: every page using it shows the new one.
router.post(
  '/media/:id/replace',
  upload.single('file'),
  wrap(async (req, res) => {
    const item = await one('SELECT * FROM media WHERE id = ?', [req.params.id]);
    if (!item) throw new HttpError(404, 'Image not found');
    if (!req.file) throw new HttpError(400, 'Choose an image.');
    const info = inspectImage(req.file);
    const oldType = item.mime.split('/')[1];
    if (info.type !== oldType) {
      throw new HttpError(400, `Choose a ${oldType.toUpperCase()} file to replace this image (the file type must stay the same so existing links keep working).`);
    }
    fs.writeFileSync(path.join(config.uploadsDir, item.path), req.file.buffer);
    await query('UPDATE media SET size = ?, width = ?, height = ?, original_name = ? WHERE id = ?', [req.file.size, info.width, info.height, req.file.originalname.slice(0, 255), item.id]);
    res.json({ media: mediaOut(await one('SELECT * FROM media WHERE id = ?', [item.id])) });
  })
);

router.put(
  '/media/:id',
  wrap(async (req, res) => {
    await query('UPDATE media SET alt = ? WHERE id = ?', [String((req.body && req.body.alt) || '').slice(0, 255), req.params.id]);
    res.json({ media: mediaOut(await one('SELECT * FROM media WHERE id = ?', [req.params.id])) });
  })
);

/** Where is an image used? Pages, posts and settings that mention its path. */
async function mediaUsage(rel) {
  const like = `%${rel}%`;
  const pages = await query('SELECT id, label FROM pages WHERE content LIKE ?', [like]);
  const posts = await query('SELECT id, title FROM posts WHERE content LIKE ? OR image LIKE ? OR card_image LIKE ?', [like, like, like]);
  const settings = await query('SELECT `key` FROM settings WHERE CAST(value AS CHAR) LIKE ?', [like]);
  return { pages, posts, settings: settings.map((s) => s.key) };
}

router.get(
  '/media/:id/usage',
  wrap(async (req, res) => {
    const item = await one('SELECT * FROM media WHERE id = ?', [req.params.id]);
    if (!item) throw new HttpError(404, 'Image not found');
    res.json(await mediaUsage(item.path));
  })
);

router.delete(
  '/media/:id',
  wrap(async (req, res) => {
    const item = await one('SELECT * FROM media WHERE id = ?', [req.params.id]);
    if (!item) throw new HttpError(404, 'Image not found');
    const usage = await mediaUsage(item.path);
    if (!toBool(req.query.force) && (usage.pages.length || usage.posts.length || usage.settings.length)) {
      throw new HttpError(409, 'This image is still in use.', usage);
    }
    const file = path.join(config.uploadsDir, item.path);
    if (file.startsWith(config.uploadsDir + path.sep) && fs.existsSync(file)) fs.unlinkSync(file);
    await query('DELETE FROM media WHERE id = ?', [item.id]);
    res.json({ ok: true });
  })
);

/* ---------- Settings (site, navigation, locations, testimonials, consultation, home, blog) ---------- */
const SETTING_KEYS = ['site', 'navigation', 'locations', 'testimonials', 'consultation', 'home', 'blog'];

router.get(
  '/settings/:key',
  wrap(async (req, res) => {
    if (!SETTING_KEYS.includes(req.params.key)) throw new HttpError(404, 'Unknown settings section');
    res.json({ value: await getSetting(req.params.key, null) });
  })
);

router.put(
  '/settings/:key',
  wrap(async (req, res) => {
    if (!SETTING_KEYS.includes(req.params.key)) throw new HttpError(404, 'Unknown settings section');
    const value = req.body && req.body.value;
    if (value === undefined || value === null || typeof value !== 'object') throw new HttpError(400, 'Nothing to save.');
    await setSetting(req.params.key, value);
    res.json({ value });
  })
);

/* ---------- Email settings ---------- */
router.get(
  '/mail',
  wrap(async (req, res) => {
    const m = await mailSettings();
    res.json({ to: m.to, fromName: m.fromName, smtp: { host: m.smtp.host, port: m.smtp.port, secure: m.smtp.secure, user: m.smtp.user, hasPassword: Boolean(m.smtp.pass) }, ready: await mailReady() });
  })
);

router.put(
  '/mail',
  wrap(async (req, res) => {
    const b = req.body || {};
    const to = String(b.to || '')
      .split(/[,\s]+/)
      .filter(Boolean);
    if (!to.length || !to.every(isEmail)) throw new HttpError(400, 'Enter one or more valid email addresses to receive the forms, separated by commas.');
    const smtp = b.smtp || {};
    if (smtp.user && !isEmail(String(smtp.user))) throw new HttpError(400, 'The SMTP username must be an email address.');
    const saved = (await getSetting('mail', {})) || {};
    const next = {
      to: to.join(', '),
      fromName: String(b.fromName || 'SkyView Website').slice(0, 80),
      smtp: {
        host: String(smtp.host || '').trim().slice(0, 200),
        port: Number(smtp.port) || 465,
        secure: toBool(smtp.secure),
        user: String(smtp.user || '').trim().slice(0, 254),
        // Blank keeps the saved password.
        pass: smtp.pass ? String(smtp.pass).replace(/\s+/g, '') : (saved.smtp && saved.smtp.pass) || '',
      },
    };
    await setSetting('mail', next);
    res.json({ ok: true, ready: await mailReady() });
  })
);

router.post(
  '/mail/test',
  wrap(async (req, res) => {
    const date = formatDate(new Date().toISOString()).long;
    const result = await sendMail({
      subject: 'Test email from your SkyView website',
      text: `This is a test sent from Admin → Email on ${date}. Form submissions will arrive like this.`,
      html: `<p style="font:15px Arial,sans-serif">This is a test sent from <strong>Admin → Email</strong> on ${date}.</p><p style="font:15px Arial,sans-serif">Form submissions from the website will arrive at this address.</p>`,
    });
    if (result.status !== 'sent') throw new HttpError(400, result.error || 'The test email could not be sent.');
    res.json({ ok: true });
  })
);

/* ---------- Form submissions ---------- */
router.get(
  '/submissions',
  wrap(async (req, res) => {
    const type = String(req.query.type || '');
    const rows = type
      ? await query('SELECT id, form_type, name, email, phone, company, email_status, is_read, created_at FROM submissions WHERE form_type = ? ORDER BY id DESC LIMIT 500', [type])
      : await query('SELECT id, form_type, name, email, phone, company, email_status, is_read, created_at FROM submissions ORDER BY id DESC LIMIT 500');
    res.json({ submissions: rows });
  })
);

router.get(
  '/submissions/:id',
  wrap(async (req, res) => {
    const row = await one('SELECT * FROM submissions WHERE id = ?', [req.params.id]);
    if (!row) throw new HttpError(404, 'Submission not found');
    if (!row.is_read) await query('UPDATE submissions SET is_read = 1 WHERE id = ?', [row.id]);
    res.json({ submission: { ...row, data: parseJson(row.data, []), is_read: 1 } });
  })
);

router.put(
  '/submissions/:id',
  wrap(async (req, res) => {
    await query('UPDATE submissions SET is_read = ? WHERE id = ?', [toBool(req.body && req.body.isRead) ? 1 : 0, req.params.id]);
    res.json({ ok: true });
  })
);

router.delete(
  '/submissions/:id',
  wrap(async (req, res) => {
    await query('DELETE FROM submissions WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  })
);

module.exports = router;
