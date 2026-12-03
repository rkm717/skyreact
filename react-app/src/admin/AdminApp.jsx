import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import usePageStyles from '../hooks/usePageStyles.js';
import { api, ApiError } from '../cms/api.js';
import Dashboard from './screens/Dashboard.jsx';
import PagesList from './screens/PagesList.jsx';
import PageEditor from './screens/PageEditor.jsx';
import PostsList from './screens/PostsList.jsx';
import PostEditor from './screens/PostEditor.jsx';
import MediaLibrary from './screens/MediaLibrary.jsx';
import SettingsEditor, { SETTINGS_SECTIONS } from './screens/SettingsEditor.jsx';
import Submissions from './screens/Submissions.jsx';
import EmailSettings from './screens/EmailSettings.jsx';
import Account from './screens/Account.jsx';
import { Toasts } from './ui.jsx';

const TOKEN_KEY = 'skyview-admin-token';
const AdminContext = createContext(null);
export const useAdmin = () => useContext(AdminContext);

/** Admin area at /admin: content, media, forms and email for the website. */
export default function AdminApp() {
  usePageStyles(['admin.css'], { shared: false });
  useLayoutEffect(() => {
    document.body.className = 'admin-body';
    document.title = 'Admin | SkyView Technology';
  }, []);

  const [token, setToken] = useState(() => window.localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(null);
  const [toasts, setToasts] = useState([]);

  const notify = useCallback((message, type = 'success') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((list) => [...list, { id, message, type }]);
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), type === 'error' ? 7000 : 3500);
  }, []);

  const signOut = useCallback(() => {
    window.localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }, []);

  /** Authenticated API call; a 401 signs out. */
  const call = useCallback(
    async (path, options = {}) => {
      try {
        return await api(`/api/admin${path}`, { ...options, token });
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) signOut();
        throw error;
      }
    },
    [token, signOut]
  );

  useEffect(() => {
    if (!token) return;
    call('/me')
      .then((data) => setUser(data.user))
      .catch(() => {});
  }, [token, call]);

  const signIn = (data) => {
    window.localStorage.setItem(TOKEN_KEY, data.token);
    setToken(data.token);
    setUser(data.user);
  };

  const value = useMemo(() => ({ call, user, setUser, notify, signOut }), [call, user, notify, signOut]);

  return (
    <AdminContext.Provider value={value}>
      {token ? user ? <Shell /> : <div className="admin-loading">Loading…</div> : <Login onSignedIn={signIn} />}
      <Toasts toasts={toasts} />
    </AdminContext.Provider>
  );
}

function Login({ onSignedIn }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError('');
    try {
      onSignedIn(await api('/api/admin/login', { method: 'POST', body: { email: form.get('email'), password: form.get('password') } }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="admin-login">
      <form className="admin-card admin-login-card" onSubmit={submit}>
        <div className="admin-brand admin-brand-large">
          <span className="admin-logo-mark">S</span> SkyView Admin
        </div>
        <p className="admin-muted">Sign in to manage the website.</p>
        <label className="admin-field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="username" required autoFocus />
        </label>
        <label className="admin-field">
          <span>Password</span>
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        {error && <p className="admin-error">{error}</p>}
        <button className="admin-btn admin-btn-primary admin-btn-block" type="submit" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </main>
  );
}

const NAV = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/pages', label: 'Pages' },
  { to: '/admin/posts', label: 'Blog Posts' },
  { to: '/admin/media', label: 'Media Library' },
  { heading: 'Site content' },
  ...SETTINGS_SECTIONS.map((s) => ({ to: `/admin/settings/${s.key}`, label: s.label })),
  { heading: 'Forms' },
  { to: '/admin/submissions', label: 'Form Submissions' },
  { to: '/admin/email', label: 'Email' },
  { heading: 'Account' },
  { to: '/admin/account', label: 'Admins & Password' },
];

function Shell() {
  const { user, signOut } = useAdmin();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  useEffect(() => setMenuOpen(false), [pathname]);
  const siteUrl = import.meta.env.BASE_URL;

  return (
    <div className={`admin-shell${menuOpen ? ' is-menu-open' : ''}`}>
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-logo-mark">S</span> SkyView Admin
        </div>
        <nav aria-label="Admin">
          {NAV.map((item) =>
            item.heading ? (
              <p className="admin-nav-heading" key={item.heading}>
                {item.heading}
              </p>
            ) : (
              <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `admin-nav-link${isActive ? ' is-active' : ''}`}>
                {item.label}
              </NavLink>
            )
          )}
        </nav>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <button className="admin-menu-toggle" type="button" aria-label="Menu" onClick={() => setMenuOpen((o) => !o)}>
            ☰
          </button>
          <a className="admin-btn admin-btn-ghost" href={siteUrl} target="_blank" rel="noopener noreferrer">
            View website ↗
          </a>
          <span className="admin-topbar-user">{user.name}</span>
          <button
            className="admin-btn admin-btn-ghost"
            type="button"
            onClick={() => {
              signOut();
              navigate('/admin');
            }}
          >
            Sign out
          </button>
        </header>
        <div className="admin-content">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="pages" element={<PagesList />} />
            <Route path="pages/:id" element={<PageEditor />} />
            <Route path="posts" element={<PostsList />} />
            <Route path="posts/:id" element={<PostEditor />} />
            <Route path="media" element={<MediaLibrary />} />
            <Route path="settings/:key" element={<SettingsEditor />} />
            <Route path="submissions" element={<Submissions />} />
            <Route path="submissions/:id" element={<Submissions />} />
            <Route path="email" element={<EmailSettings />} />
            <Route path="account" element={<Account />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
