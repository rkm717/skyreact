import { useEffect, useState } from 'react';
import { API_URL } from '../cms/api.js';

const BASE = import.meta.env.BASE_URL;

/** '%UPLOADS%/images/x.webp' -> full URL for previews. */
export const previewUrl = (value) => (typeof value === 'string' ? value.replace(/%UPLOADS%/g, `${API_URL}/uploads`).replace(/%BASE%/g, BASE) : value);

/** Media library item -> the value stored in content. */
export const storedMediaPath = (item) => `%UPLOADS%/${item.path}`;

/** Turn previewable HTML back into stored HTML (%UPLOADS% / %BASE% placeholders). */
export function toStoredHtml(html) {
  const uploads = `${API_URL}/uploads`;
  let out = html.split(uploads).join('%UPLOADS%');
  // Internal links written as the site's own URLs.
  out = out.replace(/(\s(?:href|action)=")([^"]*)"/g, (match, attr, url) => {
    if (url.startsWith('%') || url.startsWith('//') || !url.startsWith(BASE)) return match;
    return `${attr}%BASE%${url.slice(BASE.length)}"`;
  });
  return out;
}

export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="admin-page-header">
      <div>
        <h1>{title}</h1>
        {subtitle && <p className="admin-muted">{subtitle}</p>}
      </div>
      {children && <div className="admin-page-actions">{children}</div>}
    </div>
  );
}

export function Field({ label, hint, children, wide }) {
  return (
    <label className={`admin-field${wide ? ' is-wide' : ''}`}>
      <span>{label}</span>
      {children}
      {hint && <small className="admin-hint">{hint}</small>}
    </label>
  );
}

export function Loading({ label = 'Loading…' }) {
  return <div className="admin-loading">{label}</div>;
}

export function ErrorNote({ error }) {
  if (!error) return null;
  return <p className="admin-error">{error.message || String(error)}</p>;
}

export function Toasts({ toasts }) {
  return (
    <div className="admin-toasts" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`admin-toast is-${t.type}`}>
          {t.message}
        </div>
      ))}
    </div>
  );
}

export function StatusBadge({ status }) {
  const labels = { published: 'Published', draft: 'Draft', sent: 'Emailed', failed: 'Email failed', not_configured: 'Not emailed' };
  return <span className={`admin-badge is-${status}`}>{labels[status] || status}</span>;
}

/** Load data from the admin API: [data, error, reload]. */
export function useLoad(call, path) {
  const [state, setState] = useState({ data: null, error: null });
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, error: null }));
    call(path)
      .then((data) => alive && setState({ data, error: null }))
      .catch((error) => alive && setState({ data: null, error }));
    return () => {
      alive = false;
    };
  }, [call, path, version]);
  return [state.data, state.error, () => setVersion((v) => v + 1)];
}

/** Warn before leaving with unsaved changes. */
export function useUnsavedWarning(dirty) {
  useEffect(() => {
    if (!dirty) return undefined;
    const handler = (event) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [dirty]);
}

export const formatDateTime = (value) => {
  if (!value) return '';
  const d = new Date(String(value).replace(' ', 'T'));
  return Number.isNaN(d.getTime()) ? value : d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
};

export const formatBytes = (n) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
