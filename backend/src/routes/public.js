const express = require('express');
const rateLimit = require('express-rate-limit');
const { query, one, getSetting } = require('../db');
const { HttpError, wrap, isEmail, articleHeadings } = require('../util');
const { formatDate, parseJson, postCard, publishedCards, categoryCounts, blogSettings, CARD_COLUMNS } = require('../content');
const { sendMail, submissionEmail } = require('../mailer');

const router = express.Router();

/* ---------- Site-wide content (header, footer, shared sections) ---------- */
const SITE_KEYS = ['site', 'navigation', 'locations', 'testimonials', 'consultation', 'home'];

router.get(
  '/site',
  wrap(async (req, res) => {
    const rows = await query('SELECT `key`, value FROM settings WHERE `key` IN (?)', [SITE_KEYS]);
    const out = {};
    rows.forEach((row) => (out[row.key] = parseJson(row.value, null)));
    const blog = await blogSettings();
    out.blog = { primaryCategories: blog.primaryCategories || [], moreCategories: blog.moreCategories || [] };
    res.set('Cache-Control', 'no-cache');
    res.json(out);
  })
);

/* ---------- Pages ---------- */
router.get(
  '/pages',
  wrap(async (req, res) => {
    const path = String(req.query.path || '/').replace(/\/+$/, '') || '/';
    const page = await one("SELECT * FROM pages WHERE path = ? AND status = 'published'", [path]);
    if (!page) throw new HttpError(404, 'Page not found');
    res.set('Cache-Control', 'no-cache');
    res.json({
      path: page.path,
      title: page.meta_title,
      description: page.meta_description || '',
      bodyClass: page.body_class,
      mainClass: page.main_class,
      css: parseJson(page.css, ['style.css']),
      content: page.content,
      updatedAt: page.updated_at,
    });
  })
);

/* ---------- Blog ---------- */
router.get(
  '/blog/posts',
  wrap(async (req, res) => {
    res.set('Cache-Control', 'no-cache');
    res.json({ posts: await publishedCards() });
  })
);

router.get(
  '/blog/posts/:slug',
  wrap(async (req, res) => {
    const row = await one("SELECT * FROM posts WHERE slug = ? AND status = 'published'", [req.params.slug]);
    if (!row) throw new HttpError(404, 'Article not found');

    const settings = await blogSettings();
    const categories = parseJson(row.categories, []);
    const { html, toc } = articleHeadings(row.content);
    const date = formatDate(row.published_at);

    const navRow = (sql) => one(sql, [row.published_at, row.published_at, row.id]);
    const prev = await navRow(
      "SELECT slug, title FROM posts WHERE status = 'published' AND (published_at < ? OR (published_at = ? AND id < ?)) ORDER BY published_at DESC, id DESC LIMIT 1"
    );
    const next = await navRow(
      "SELECT slug, title FROM posts WHERE status = 'published' AND (published_at > ? OR (published_at = ? AND id > ?)) ORDER BY published_at ASC, id ASC LIMIT 1"
    );

    // Related: the posts chosen in the admin, topped up with posts sharing a category.
    const cards = await publishedCards();
    const bySlug = new Map(cards.map((c) => [c.slug, c]));
    const related = parseJson(row.related, [])
      .map((slug) => bySlug.get(slug))
      .filter(Boolean);
    for (const card of cards) {
      if (related.length >= 3) break;
      if (card.slug !== row.slug && !related.includes(card) && card.categories.some((c) => categories.includes(c))) related.push(card);
    }
    for (const card of cards) {
      if (related.length >= 3) break;
      if (card.slug !== row.slug && !related.includes(card)) related.push(card);
    }

    const primary = settings.primaryCategories || [];
    res.set('Cache-Control', 'no-cache');
    res.json({
      post: {
        slug: row.slug,
        title: row.title,
        metaTitle: row.meta_title || row.title,
        description: row.meta_description || row.excerpt || '',
        categories,
        datetime: date.iso,
        dateText: date.long,
        readTime: row.read_time,
        figure: row.image ? { src: row.image, alt: row.image_alt || '', width: row.image_width, height: row.image_height } : null,
        canonical: row.canonical_url || `${(settings.shareBaseUrl || '').replace(/\/?$/, '/')}${row.slug}/`,
        shareImage: row.share_image || '',
        toc,
        html,
        // The sidebar highlights the post's main (first) category when it is one of the listed ones.
        railCategory: primary.includes(categories[0]) ? categories[0] : null,
      },
      prev: prev || null,
      next: next || null,
      related: related.slice(0, 3),
      recent: cards.filter((c) => c.slug !== row.slug).slice(0, settings.recentCount || 5),
      categoryCloud: await categoryCounts(),
      railCategories: ['All Posts', ...primary.filter((c) => c !== 'All Posts')],
      author: settings.author || null,
      layout: { heroImage: settings.heroImage || '', cta: settings.cta || null },
      helpCopy: settings.helpCopy || [],
    });
  })
);

/* ---------- Forms ---------- */
const FORMS = {
  consultation: { title: 'New consultation request', required: ['name', 'email', 'company', 'phone'] },
  appointment: { title: 'New appointment request', required: ['name', 'email', 'phone', 'help_topic'] },
  'job-application': { title: 'New job application', required: ['email'] },
  contact: { title: 'New website enquiry', required: ['email'] },
};

const formLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 10,
  message: { error: 'Too many submissions from this connection. Please try again in a few minutes, or call us.' },
});

router.post(
  '/forms/:type',
  formLimiter,
  wrap(async (req, res) => {
    const form = FORMS[req.params.type];
    if (!form) throw new HttpError(404, 'Unknown form');
    const body = req.body || {};

    // Bots fill the hidden "website" field; accept quietly and drop it.
    if (body.website) return res.json({ ok: true });

    const raw = Array.isArray(body.fields) ? body.fields : [];
    if (!raw.length || raw.length > 120) throw new HttpError(400, 'The form is empty or too large.');
    const fields = [];
    const values = {};
    for (const f of raw) {
      const name = String((f && f.name) || '');
      if (!/^[A-Za-z0-9_-]{1,60}$/.test(name) || name === 'website') continue;
      const label = String(f.label || name).replace(/\s+/g, ' ').replace(/\*$/, '').trim().slice(0, 120) || name;
      const value = String(f.value == null ? '' : f.value).slice(0, 5000).trim();
      if (values[name] !== undefined) {
        // Checkbox groups etc.: join repeated names.
        if (value) values[name] = values[name] ? `${values[name]}, ${value}` : value;
        const existing = fields.find((x) => x.name === name);
        if (existing) existing.value = values[name];
        continue;
      }
      values[name] = value;
      fields.push({ name, label, value });
    }

    const missing = form.required.filter((name) => !values[name]);
    if (missing.length) throw new HttpError(400, 'Please complete all required fields.', { missing });
    if (!isEmail(values.email)) throw new HttpError(400, 'Please enter a valid email address.', { invalid: ['email'] });

    const name =
      values.name || [values['first-name'] || values.first_name, values['last-name'] || values.last_name].filter(Boolean).join(' ');
    const pageUrl = String(body.page || '').slice(0, 500);
    const result = await query(
      'INSERT INTO submissions (form_type, name, email, phone, company, data, page_url, ip, user_agent) VALUES (?, ?, ?, ?, ?, CAST(? AS JSON), ?, ?, ?)',
      [
        req.params.type,
        String(name || '').slice(0, 255),
        values.email,
        String(values.phone || '').slice(0, 60),
        String(values.company || '').slice(0, 255),
        JSON.stringify(fields),
        pageUrl,
        String(req.ip || '').slice(0, 64),
        String(req.get('user-agent') || '').slice(0, 500),
      ]
    );
    const id = result.insertId;

    const now = new Date();
    const { html, text } = submissionEmail(
      form.title,
      fields.map((f) => [f.label, f.value]),
      { id, page: pageUrl, date: now.toISOString().replace('T', ' ').slice(0, 16) + ' UTC' }
    );
    const mail = await sendMail({
      subject: `${form.title}${name ? ` from ${name}` : ''}`,
      html,
      text,
      replyTo: values.email,
    });
    await query('UPDATE submissions SET email_status = ?, email_error = ? WHERE id = ?', [mail.status, mail.error, id]);
    if (mail.status === 'failed') console.error(`[forms] email for submission #${id} failed: ${mail.error}`);

    res.json({ ok: true, id, emailed: mail.status === 'sent' });
  })
);

module.exports = router;
