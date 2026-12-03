// Shapes database rows into what the website and admin need.
const { query, getSetting } = require('./db');

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** '2023-08-11 15:18:50' -> { iso: '2023-08-11T15:18:50', date: '2023-08-11', long: 'August 11, 2023', short: 'Aug 11, 2023' } */
function formatDate(value) {
  const m = String(value || '').match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}:\d{2}(?::\d{2})?))?/);
  if (!m) return { iso: '', date: '', long: '', short: '' };
  const [, y, mo, d, time] = m;
  const month = MONTHS[Number(mo) - 1];
  return {
    iso: `${y}-${mo}-${d}T${time && time.length === 5 ? `${time}:00` : time || '00:00:00'}`,
    date: `${y}-${mo}-${d}`,
    long: `${month} ${Number(d)}, ${y}`,
    short: `${month.slice(0, 3)} ${Number(d)}, ${y}`,
  };
}

const parseJson = (value, fallback) => {
  if (value == null) return fallback;
  if (typeof value !== 'string') return value;
  try {
    return JSON.parse(value);
  } catch (e) {
    return fallback;
  }
};

/** Card used by the blog listing, related articles and recent posts. */
function postCard(row) {
  const date = formatDate(row.published_at);
  const categories = parseJson(row.categories, []);
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt || '',
    image: row.card_image || row.image || '',
    categories,
    category: categories[0] || '',
    datetime: date.date,
    dateText: date.long,
    shortDate: date.short,
    featured: Boolean(row.is_featured),
  };
}

const CARD_COLUMNS = 'id, slug, title, excerpt, image, card_image, categories, published_at, is_featured';

async function publishedCards() {
  const rows = await query(`SELECT ${CARD_COLUMNS} FROM posts WHERE status = 'published' ORDER BY published_at DESC, id DESC`);
  return rows.map(postCard);
}

async function categoryCounts() {
  const rows = await query("SELECT categories FROM posts WHERE status = 'published'");
  const counts = new Map();
  rows.forEach((row) => parseJson(row.categories, []).forEach((c) => counts.set(c, (counts.get(c) || 0) + 1)));
  return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([label, count]) => ({ label, count }));
}

async function blogSettings() {
  return (await getSetting('blog', {})) || {};
}

module.exports = { formatDate, parseJson, postCard, publishedCards, categoryCounts, blogSettings, CARD_COLUMNS };
