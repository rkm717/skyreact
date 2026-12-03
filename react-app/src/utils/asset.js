// Files in public/ (assets/, css/) are served from the app's base path.
const base = import.meta.env.BASE_URL;

/** URL of a file in public/assets, e.g. asset('images/logo.webp'). */
export const asset = (path) => `${base}assets/${path}`;

/** URL of a file anywhere in public/, e.g. publicUrl('css/style.css'). */
export const publicUrl = (path) => `${base}${path}`;
