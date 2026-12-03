import { useEffect, useRef, useState } from 'react';
import { useAdmin } from './AdminApp.jsx';
import { API_URL } from '../cms/api.js';
import { previewUrl, storedMediaPath } from './ui.jsx';

/** Upload images to the media library; returns the created items. */
export async function uploadFiles(call, files) {
  const body = new FormData();
  Array.from(files).forEach((file) => body.append('files', file));
  const data = await call('/media', { method: 'POST', body });
  return data.media;
}

/**
 * Modal for choosing (or uploading) an image.
 * onPick receives the media item ({ path, url, width, height, alt, ... }).
 */
export function MediaPicker({ open, onClose, onPick }) {
  const { call, notify } = useAdmin();
  const [items, setItems] = useState(null);
  const [search, setSearch] = useState('');
  const [busy, setBusy] = useState(false);
  const dialog = useRef(null);
  const fileInput = useRef(null);

  useEffect(() => {
    if (!open) return;
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
    call(`/media?q=${encodeURIComponent(search)}`)
      .then((data) => setItems(data.media))
      .catch((error) => notify(error.message, 'error'));
  }, [open, search, call, notify]);

  useEffect(() => {
    if (!open && dialog.current && dialog.current.open) dialog.current.close();
  }, [open]);

  const upload = async (files) => {
    if (!files.length) return;
    setBusy(true);
    try {
      const created = await uploadFiles(call, files);
      notify(`${created.length} image${created.length > 1 ? 's' : ''} uploaded`);
      if (created.length === 1) onPick(created[0]);
      else setItems((list) => [...created, ...(list || [])]);
    } catch (error) {
      notify(error.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  if (!open) return null;
  return (
    <dialog className="admin-modal admin-media-modal" ref={dialog} onClose={onClose} onCancel={onClose}>
      <div className="admin-modal-header">
        <h2>Choose an image</h2>
        <button className="admin-btn admin-btn-ghost" type="button" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>
      <div className="admin-toolbar">
        <input className="admin-input" type="search" placeholder="Search images…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <button className="admin-btn admin-btn-primary" type="button" disabled={busy} onClick={() => fileInput.current.click()}>
          {busy ? 'Uploading…' : 'Upload new'}
        </button>
        <input ref={fileInput} type="file" accept="image/png,image/jpeg,image/gif,image/webp" multiple hidden onChange={(e) => upload(e.target.files)} />
      </div>
      <div
        className="admin-media-grid is-picker"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          upload(e.dataTransfer.files);
        }}
      >
        {!items && <p className="admin-muted">Loading…</p>}
        {items && !items.length && <p className="admin-muted">No images found.</p>}
        {items &&
          items.map((item) => (
            <button key={item.id} type="button" className="admin-media-tile" onClick={() => onPick(item)} title={item.path}>
              <img src={`${API_URL}${item.url}`} alt={item.alt} loading="lazy" />
              <span>{item.path.split('/').pop()}</span>
            </button>
          ))}
      </div>
    </dialog>
  );
}

/** An image field: thumbnail, "Choose" and "Remove". The value is a stored path (%UPLOADS%/…). */
export function MediaField({ value, onChange, onPickItem }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="admin-media-field">
      <div className="admin-media-thumb">{value ? <img src={previewUrl(value)} alt="" /> : <span>No image</span>}</div>
      <div className="admin-media-field-actions">
        <button className="admin-btn" type="button" onClick={() => setOpen(true)}>
          {value ? 'Change' : 'Choose image'}
        </button>
        {value && (
          <button className="admin-btn admin-btn-ghost" type="button" onClick={() => onChange('')}>
            Remove
          </button>
        )}
        {value && <code className="admin-path">{String(value).replace('%UPLOADS%/', '')}</code>}
      </div>
      <MediaPicker
        open={open}
        onClose={() => setOpen(false)}
        onPick={(item) => {
          onChange(storedMediaPath(item));
          if (onPickItem) onPickItem(item);
          setOpen(false);
        }}
      />
    </div>
  );
}
