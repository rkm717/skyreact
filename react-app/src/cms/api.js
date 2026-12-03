// Talking to the Node.js backend (backend/ folder).

const BASE = import.meta.env.BASE_URL;

/**
 * Where the API lives. Set VITE_API_URL at build time to point elsewhere; by default it is
 * port 5000 on the same host the site was opened from (so it also works from other devices).
 */
export const API_URL = (import.meta.env.VITE_API_URL || `${window.location.protocol}//${window.location.hostname}:5000`).replace(/\/$/, '');

/** Content from the database uses %UPLOADS% for images and %BASE% for internal links. */
export const resolveText = (text) =>
  typeof text === 'string' ? text.replace(/%UPLOADS%/g, `${API_URL}/uploads`).replace(/%BASE%/g, BASE) : text;

/** Apply resolveText to every string in a JSON value. */
export const resolveDeep = (value) => {
  if (typeof value === 'string') return resolveText(value);
  if (Array.isArray(value)) return value.map(resolveDeep);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolveDeep(v)]));
  return value;
};

export class ApiError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export async function api(path, { method = 'GET', body, token, signal } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  const isForm = typeof FormData !== 'undefined' && body instanceof FormData;
  if (body !== undefined && !isForm) headers['Content-Type'] = 'application/json';
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
      signal,
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError(0, 'Cannot reach the server. Check that the backend is running.');
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new ApiError(response.status, data.error || `Request failed (${response.status})`, data.details);
  return data;
}

/** Send a website form to the backend, which stores it and emails it. */
export const submitForm = (type, fields, extra = {}) =>
  api(`/api/forms/${type}`, { method: 'POST', body: { fields, page: window.location.href, ...extra } });
