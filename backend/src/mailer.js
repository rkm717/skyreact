const nodemailer = require('nodemailer');
const config = require('./config');
const { getSetting } = require('./db');
const { escapeHtml, isEmail } = require('./util');

/** Mail settings: values saved in Admin → Email win over backend/.env. */
async function mailSettings() {
  const saved = (await getSetting('mail', {})) || {};
  const smtp = saved.smtp || {};
  const pick = (a, b) => (a === undefined || a === null || a === '' ? b : a);
  return {
    to: pick(saved.to, config.mail.to),
    fromName: pick(saved.fromName, config.mail.fromName),
    smtp: {
      host: pick(smtp.host, config.mail.smtp.host),
      port: Number(pick(smtp.port, config.mail.smtp.port)),
      secure: pick(smtp.secure, config.mail.smtp.secure) === true || pick(smtp.secure, config.mail.smtp.secure) === 'true',
      user: pick(smtp.user, config.mail.smtp.user),
      pass: pick(smtp.pass, config.mail.smtp.pass),
    },
  };
}

const recipients = (to) =>
  String(to || '')
    .split(/[,\s]+/)
    .filter(Boolean)
    .filter(isEmail);

let cached = { key: '', transport: null };
function transportFor(smtp) {
  const key = JSON.stringify(smtp);
  if (cached.key !== key) {
    cached = {
      key,
      transport: nodemailer.createTransport({
        host: smtp.host,
        port: smtp.port,
        secure: smtp.secure,
        auth: { user: smtp.user, pass: smtp.pass },
        connectionTimeout: 15000,
        greetingTimeout: 10000,
        socketTimeout: 20000,
        // Only send what we build here; never read files or URLs named in a message.
        disableFileAccess: true,
        disableUrlAccess: true,
      }),
    };
  }
  return cached.transport;
}

/**
 * Send a message to the configured recipients.
 * Returns { status: 'sent' | 'failed' | 'not_configured', error }.
 */
async function sendMail({ subject, html, text, replyTo }) {
  const settings = await mailSettings();
  const to = recipients(settings.to);
  const { smtp } = settings;
  if (!to.length || !smtp.host || !smtp.user || !smtp.pass || !isEmail(smtp.user)) {
    return { status: 'not_configured', error: 'Email is not set up yet (Admin → Email).' };
  }
  try {
    await transportFor(smtp).sendMail({
      from: { name: String(settings.fromName || 'Website').replace(/[\r\n"<>]/g, '').slice(0, 80), address: smtp.user },
      to,
      replyTo: isEmail(replyTo) ? replyTo : undefined,
      subject: String(subject).replace(/[\r\n]+/g, ' ').slice(0, 200),
      text,
      html,
    });
    return { status: 'sent', error: '' };
  } catch (error) {
    return { status: 'failed', error: String(error.message || error).slice(0, 480) };
  }
}

/** Email body for a form submission: a simple two-column table. */
function submissionEmail(title, fields, meta) {
  const rows = fields
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== '')
    .map(
      ([label, value]) =>
        `<tr><th align="left" valign="top" style="padding:8px 12px;background:#f3f6f9;border:1px solid #dde3ea;font:600 14px Arial,sans-serif;color:#052740;width:200px">${escapeHtml(label)}</th>` +
        `<td style="padding:8px 12px;border:1px solid #dde3ea;font:14px Arial,sans-serif;color:#1d2b36;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
    )
    .join('');
  const html =
    `<div style="max-width:720px;margin:0 auto"><h2 style="font:700 20px Arial,sans-serif;color:#052740">${escapeHtml(title)}</h2>` +
    `<table cellspacing="0" cellpadding="0" style="border-collapse:collapse;width:100%">${rows}</table>` +
    `<p style="font:12px Arial,sans-serif;color:#6b7a88;margin-top:16px">Sent from ${escapeHtml(meta.page || 'the website')} on ${escapeHtml(meta.date)}. Saved in Admin → Form Submissions (#${meta.id}).</p></div>`;
  const text = `${title}\n\n${fields
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== '')
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n')}\n\nSent from ${meta.page || 'the website'} on ${meta.date}. Submission #${meta.id}.`;
  return { html, text };
}

module.exports = { mailSettings, sendMail, submissionEmail };
