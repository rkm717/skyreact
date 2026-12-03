import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAdmin } from '../AdminApp.jsx';
import { uploadFiles } from '../MediaPicker.jsx';
import { API_URL } from '../../cms/api.js';
import { ErrorNote, Loading, PageHeader, formatBytes, formatDateTime } from '../ui.jsx';

export default function MediaLibrary() {
  const { call, notify } = useAdmin();
  const [items, setItems] = useState(null);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef(null);

  const load = () =>
    call(`/media?q=${encodeURIComponent(search)}`)
      .then((data) => setItems(data.media))
      .catch(setError);

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const upload = async (files) => {
    if (!files || !files.length) return;
    setBusy(true);
    try {
      const created = await uploadFiles(call, files);
      notify(`${created.length} image${created.length > 1 ? 's' : ''} uploaded`);
      setItems((list) => [...created, ...(list || [])]);
      if (created.length === 1) setSelected(created[0]);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-media-page">
      <PageHeader title="Media Library" subtitle="Upload images here, then pick them in any page, post or settings section.">
        <button className="admin-btn admin-btn-primary" type="button" disabled={busy} onClick={() => fileInput.current.click()}>
          {busy ? 'Uploading…' : 'Upload images'}
        </button>
        <input ref={fileInput} type="file" accept="image/png,image/jpeg,image/gif,image/webp" multiple hidden onChange={(e) => upload(e.target.files)} />
      </PageHeader>
      <div className="admin-toolbar">
        <input className="admin-input" type="search" placeholder="Search by file name or description…" value={search} onChange={(e) => setSearch(e.target.value)} />
        {items && <span className="admin-muted">{items.length} images</span>}
      </div>
      <ErrorNote error={error} />
      {!items && !error && <Loading />}
      <div className="admin-media-layout">
        <div
          className={`admin-media-grid${dragging ? ' is-dragging' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            upload(e.dataTransfer.files);
          }}
        >
          {items &&
            items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`admin-media-tile${selected && selected.id === item.id ? ' is-selected' : ''}`}
                onClick={() => setSelected(item)}
                title={item.path}
              >
                <img src={`${API_URL}${item.url}?v=${encodeURIComponent(item.updated_at || '')}`} alt={item.alt} loading="lazy" />
                <span>{item.path.split('/').pop()}</span>
              </button>
            ))}
          {items && !items.length && <p className="admin-muted">No images found. Drag images here to upload.</p>}
        </div>
        {selected && (
          <MediaDetails
            key={selected.id}
            item={selected}
            onChange={(next) => {
              setSelected(next);
              setItems((list) => list.map((m) => (m.id === next.id ? next : m)));
            }}
            onDelete={() => {
              setItems((list) => list.filter((m) => m.id !== selected.id));
              setSelected(null);
            }}
            onClose={() => setSelected(null)}
          />
        )}
      </div>
    </div>
  );
}

function MediaDetails({ item, onChange, onDelete, onClose }) {
  const { call, notify } = useAdmin();
  const [alt, setAlt] = useState(item.alt || '');
  const [usage, setUsage] = useState(null);
  const replaceInput = useRef(null);
  const url = `${API_URL}${item.url}`;

  useEffect(() => {
    call(`/media/${item.id}/usage`).then(setUsage).catch(() => {});
  }, [item.id, call]);

  const saveAlt = async () => {
    try {
      const { media } = await call(`/media/${item.id}`, { method: 'PUT', body: { alt } });
      onChange(media);
      notify('Description saved');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const replace = async (file) => {
    if (!file) return;
    const body = new FormData();
    body.append('file', file);
    try {
      const { media } = await call(`/media/${item.id}/replace`, { method: 'POST', body });
      onChange(media);
      notify('Image replaced everywhere it is used');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const remove = async () => {
    const used = usage && usage.pages.length + usage.posts.length + usage.settings.length;
    const message = used ? 'This image is still used on the website. Delete it anyway? Those places will show a broken image.' : 'Delete this image?';
    if (!window.confirm(message)) return;
    try {
      await call(`/media/${item.id}${used ? '?force=1' : ''}`, { method: 'DELETE' });
      notify('Image deleted');
      onDelete();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  return (
    <aside className="admin-card admin-media-details">
      <div className="admin-card-header">
        <h2>Image details</h2>
        <button className="admin-btn admin-btn-ghost" type="button" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>
      <a href={url} target="_blank" rel="noopener noreferrer">
        <img className="admin-visual-preview" src={`${url}?v=${encodeURIComponent(item.updated_at || '')}`} alt="" />
      </a>
      <dl className="admin-meta">
        <dt>File</dt>
        <dd>
          <code>{item.path}</code>
        </dd>
        <dt>Size</dt>
        <dd>
          {item.width && `${item.width} × ${item.height} px · `}
          {formatBytes(item.size)}
        </dd>
        <dt>Added</dt>
        <dd>{formatDateTime(item.created_at)}</dd>
      </dl>
      <label className="admin-field">
        <span>Description (alt text)</span>
        <input className="admin-input" value={alt} onChange={(e) => setAlt(e.target.value)} />
        <small className="admin-hint">Used as the default description when you insert this image.</small>
      </label>
      <div className="admin-row">
        <button className="admin-btn" type="button" disabled={alt === (item.alt || '')} onClick={saveAlt}>
          Save description
        </button>
        <button
          className="admin-btn"
          type="button"
          onClick={() => {
            navigator.clipboard.writeText(url).then(() => notify('Image address copied'));
          }}
        >
          Copy address
        </button>
      </div>
      <div className="admin-field">
        <span>Replace file</span>
        <small className="admin-hint">Upload a new {item.mime.split('/')[1].toUpperCase()} file to swap this image on every page that uses it.</small>
        <button className="admin-btn" type="button" onClick={() => replaceInput.current.click()}>
          Choose replacement…
        </button>
        <input ref={replaceInput} type="file" accept={item.mime} hidden onChange={(e) => replace(e.target.files[0])} />
      </div>
      <div className="admin-field">
        <span>Used on</span>
        {!usage && <small className="admin-muted">Checking…</small>}
        {usage && !usage.pages.length && !usage.posts.length && !usage.settings.length && <small className="admin-muted">Not used in pages, posts or settings.</small>}
        {usage && (
          <ul className="admin-usage">
            {usage.pages.map((p) => (
              <li key={`p${p.id}`}>
                <Link to={`/admin/pages/${p.id}`}>Page: {p.label}</Link>
              </li>
            ))}
            {usage.posts.map((p) => (
              <li key={`b${p.id}`}>
                <Link to={`/admin/posts/${p.id}`}>Post: {p.title}</Link>
              </li>
            ))}
            {usage.settings.map((key) => (
              <li key={key}>
                <Link to={`/admin/settings/${key}`}>Site content: {key}</Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <button className="admin-btn admin-btn-danger" type="button" onClick={remove}>
        Delete image
      </button>
    </aside>
  );
}
