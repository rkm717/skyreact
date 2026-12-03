import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAdmin } from '../AdminApp.jsx';
import VisualEditor from '../VisualEditor.jsx';
import { ErrorNote, Field, Loading, PageHeader, StatusBadge, useUnsavedWarning } from '../ui.jsx';

const BASE = import.meta.env.BASE_URL;
const WIDTHS = { desktop: '100%', tablet: '820px', phone: '390px' };
const CSS_FILES = ['style.css', 'about-us.css', 'appointment.css', 'area-we-serve.css', 'blog.css', 'blog-system.css', 'charleston.css', 'charlotte.css', 'chicago.css', 'get-a-quote.css', 'it-help-desk.css', 'job-application.css', 'locations.css', 'privacy-terms.css', 'reviews.css', 'service-detail.css', 'site-consistency.css'];

export default function PageEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { call, notify } = useAdmin();
  const editor = useRef(null);
  const [page, setPage] = useState(null);
  const [html, setHtml] = useState('');
  const [tab, setTab] = useState('visual');
  const [device, setDevice] = useState('desktop');
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  useUnsavedWarning(dirty);

  useEffect(() => {
    call(`/pages/${id}`)
      .then(({ page: p }) => {
        setPage(p);
        setHtml(p.content);
        setDirty(false);
      })
      .catch(setError);
  }, [id, call]);

  const update = (patch) => {
    setPage((p) => ({ ...p, ...patch }));
    setDirty(true);
  };

  const currentHtml = () => (tab === 'visual' && editor.current ? editor.current.getHtml() : html);

  const switchTab = (next) => {
    if (next === tab) return;
    if (tab === 'visual' && editor.current) setHtml(editor.current.getHtml());
    setTab(next);
  };

  const save = async (status = page.status) => {
    setBusy(true);
    try {
      const content = currentHtml();
      const { page: saved } = await call(`/pages/${page.id}`, { method: 'PUT', body: { ...page, content, status } });
      setPage(saved);
      setHtml(saved.content);
      setDirty(false);
      notify('Page saved – it is live on the website now');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!window.confirm(`Delete the page “${page.label}”? This cannot be undone.`)) return;
    try {
      await call(`/pages/${page.id}`, { method: 'DELETE' });
      notify('Page deleted');
      navigate('/admin/pages');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  if (error) return <ErrorNote error={error} />;
  if (!page) return <Loading />;

  return (
    <div className="admin-editor">
      <PageHeader title={page.label} subtitle={<>{page.path} · <StatusBadge status={page.status} /></>}>
        <Link className="admin-btn admin-btn-ghost" to="/admin/pages">
          ← All pages
        </Link>
        <a className="admin-btn admin-btn-ghost" href={`${BASE}${page.path.slice(1)}`} target="_blank" rel="noopener noreferrer">
          View ↗
        </a>
        <button className="admin-btn admin-btn-primary" type="button" disabled={busy} onClick={() => save()}>
          {busy ? 'Saving…' : dirty ? 'Save changes' : 'Saved'}
        </button>
      </PageHeader>

      <div className="admin-tabs" role="tablist">
        {[
          ['visual', 'Visual editor'],
          ['html', 'HTML'],
          ['details', 'Title & SEO'],
        ].map(([key, label]) => (
          <button key={key} type="button" role="tab" aria-selected={tab === key} className={`admin-tab${tab === key ? ' is-active' : ''}`} onClick={() => switchTab(key)}>
            {label}
          </button>
        ))}
        {tab === 'visual' && (
          <div className="admin-device-switch">
            {Object.keys(WIDTHS).map((d) => (
              <button key={d} type="button" className={device === d ? 'is-active' : ''} onClick={() => setDevice(d)}>
                {d[0].toUpperCase() + d.slice(1)}
              </button>
            ))}
          </div>
        )}
      </div>

      {tab === 'visual' && (
        <>
          <p className="admin-hint admin-editor-help">
            Click any text to change it. Click an image to replace it or edit its description. Click a link to change where it goes.
            Striped boxes are shared sections, edited under Site content.
          </p>
          <VisualEditor
            ref={editor}
            html={html}
            css={page.css}
            bodyClass={page.bodyClass}
            mainClass={page.mainClass}
            width={WIDTHS[device]}
            onDirty={() => setDirty(true)}
          />
        </>
      )}

      {tab === 'html' && (
        <div className="admin-card">
          <p className="admin-hint">
            Advanced: the page’s HTML. <code>%UPLOADS%</code> stands for the image folder and <code>%BASE%</code> for the website address.
            Shared sections are written as <code>&lt;div data-component="consultation"&gt;&lt;/div&gt;</code> (also: testimonials, city-slider).
            Forms with <code>data-form="contact"</code> are stored and emailed like the other forms.
          </p>
          <textarea
            className="admin-input admin-code"
            spellCheck="false"
            value={html}
            onChange={(e) => {
              setHtml(e.target.value);
              setDirty(true);
            }}
          />
        </div>
      )}

      {tab === 'details' && (
        <div className="admin-card admin-form-grid">
          <Field label="Name in the admin">
            <input className="admin-input" value={page.label} onChange={(e) => update({ label: e.target.value })} />
          </Field>
          <Field label="Web address" hint={page.isSystem ? 'Built-in pages keep their address.' : 'Lowercase letters, numbers and dashes.'}>
            <input className="admin-input" value={page.path} disabled={page.isSystem} onChange={(e) => update({ path: e.target.value })} />
          </Field>
          <Field label="Browser title (shown in search results)" wide>
            <input className="admin-input" value={page.metaTitle} onChange={(e) => update({ metaTitle: e.target.value })} />
          </Field>
          <Field label="Search description" hint={`${page.metaDescription.length} characters (aim for 120–160).`} wide>
            <textarea className="admin-input" rows={3} value={page.metaDescription} onChange={(e) => update({ metaDescription: e.target.value })} />
          </Field>
          <Field label="Status">
            <select className="admin-input" value={page.status} onChange={(e) => update({ status: e.target.value })}>
              <option value="published">Published (visible)</option>
              <option value="draft">Draft (hidden from visitors)</option>
            </select>
          </Field>
          <details className="admin-advanced is-wide">
            <summary>Advanced: styles</summary>
            <Field label="Page body class">
              <input className="admin-input" value={page.bodyClass} onChange={(e) => update({ bodyClass: e.target.value })} />
            </Field>
            <Field label="Main area class">
              <input className="admin-input" value={page.mainClass} onChange={(e) => update({ mainClass: e.target.value })} />
            </Field>
            <div className="admin-field is-wide">
              <span>Stylesheets (in order)</span>
              <div className="admin-checks">
                {CSS_FILES.map((file) => (
                  <label key={file} className="admin-check">
                    <input
                      type="checkbox"
                      checked={page.css.includes(file)}
                      onChange={(e) => update({ css: e.target.checked ? [...page.css, file] : page.css.filter((f) => f !== file) })}
                    />
                    {file}
                  </label>
                ))}
              </div>
            </div>
          </details>
          {!page.isSystem && (
            <div className="is-wide">
              <button className="admin-btn admin-btn-danger" type="button" onClick={remove}>
                Delete page
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
