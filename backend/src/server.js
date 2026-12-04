const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const config = require('./config');
const { pool } = require('./db');
const { HttpError } = require('./util');

const app = express();
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "SkyView Backend API is running!"
  });
});
app.disable('x-powered-by');
app.set('trust proxy', 'loopback');

// The website and admin are served from another origin (Apache / Vite), so allow cross-origin
// reads of API responses and uploaded images. Admin calls use a bearer token, not cookies.
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' }, contentSecurityPolicy: false }));
app.use(cors({ origin: true, maxAge: 600 }));

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true, database: 'connected' });
  } catch (error) {
    res.status(500).json({ ok: false, database: error.code || 'error' });
  }
});

app.use('/api/admin', express.json({ limit: '8mb' }), require('./routes/admin'));
app.use('/api', express.json({ limit: '200kb' }), require('./routes/public'));

app.use(
  '/uploads',
  express.static(config.uploadsDir, {
    // Revalidate each time (ETag), so a replaced image shows up straight away.
    maxAge: 0,
    index: false,
    dotfiles: 'deny',
    setHeaders: (res) => res.set('Content-Security-Policy', "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'"),
  })
);

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

// eslint-disable-next-line no-unused-vars
app.use((error, req, res, next) => {
  if (error && error.type === 'entity.too.large') return res.status(413).json({ error: 'That is too large to save.' });
  if (error && error.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ error: 'Images must be 10 MB or smaller.' });
  if (error instanceof HttpError) return res.status(error.status).json({ error: error.message, details: error.details });
  if (error && error.type === 'entity.parse.failed') return res.status(400).json({ error: 'The request could not be read.' });
  console.error(error);
  res.status(500).json({ error: 'Something went wrong on the server. Please try again.' });
});

app.listen(config.port, () => {
  console.log(`SkyView API listening on http://localhost:${config.port}`);
});
