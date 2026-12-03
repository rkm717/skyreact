const jwt = require('jsonwebtoken');
const config = require('./config');
const { one } = require('./db');
const { HttpError } = require('./util');

const TOKEN_TTL = '12h';

const signToken = (user) => jwt.sign({ sub: user.id, email: user.email }, config.jwtSecret, { expiresIn: TOKEN_TTL, algorithm: 'HS256' });

/** Require "Authorization: Bearer <token>" from a signed-in admin. */
async function requireAdmin(req, res, next) {
  try {
    const header = req.get('authorization') || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    if (!token) throw new HttpError(401, 'Please sign in.');
    let payload;
    try {
      payload = jwt.verify(token, config.jwtSecret, { algorithms: ['HS256'] });
    } catch (e) {
      throw new HttpError(401, 'Your session has expired. Please sign in again.');
    }
    const user = await one('SELECT id, name, email FROM users WHERE id = ?', [payload.sub]);
    if (!user) throw new HttpError(401, 'Please sign in.');
    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
}

module.exports = { signToken, requireAdmin };
