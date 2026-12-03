import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAdmin } from '../AdminApp.jsx';
import { ErrorNote, Field, Loading, PageHeader, StatusBadge, formatDateTime, useLoad } from '../ui.jsx';

const BASE = import.meta.env.BASE_URL;

export default function PagesList() {
  const { call, notify } = useAdmin();
  const navigate = useNavigate();
  const [data, error] = useLoad(call, '/pages');
  const [search, setSearch] = useState('');
  const [creating, setCreating] = useState(false);

  const create = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      const { page } = await call('/pages', {
        method: 'POST',
        body: {
          label: form.get('label'),
          path: form.get('path'),
          metaTitle: `${form.get('label')} | SkyView Technology`,
          css: ['style.css', 'locations.css', 'site-consistency.css'],
          status: 'draft',
          content: `<section class="section"><div class="container"><h1>${String(form.get('label')).replace(/</g, '&lt;')}</h1><p>Start writing here.</p></div></section>\n<div data-component="consultation"></div>`,
        },
      });
      notify('Page created as a draft');
      navigate(`/admin/pages/${page.id}`);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const pages = data ? data.pages.filter((p) => `${p.label} ${p.path}`.toLowerCase().includes(search.toLowerCase())) : [];

  return (
    <div>
      <PageHeader title="Pages" subtitle="Click a page to change its text, images and search-engine details.">
        <button className="admin-btn admin-btn-primary" type="button" onClick={() => setCreating((c) => !c)}>
          + New page
        </button>
      </PageHeader>
      {creating && (
        <form className="admin-card admin-inline-form" onSubmit={create}>
          <Field label="Page name">
            <input className="admin-input" name="label" required placeholder="Our Team" />
          </Field>
          <Field label="Web address" hint="Lowercase letters, numbers and dashes.">
            <input className="admin-input" name="path" required placeholder="/our-team" pattern="/?[a-z0-9][a-z0-9\-/]*" />
          </Field>
          <button className="admin-btn admin-btn-primary" type="submit">
            Create
          </button>
        </form>
      )}
      <div className="admin-toolbar">
        <input className="admin-input" type="search" placeholder="Search pages…" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <ErrorNote error={error} />
      {!data && !error && <Loading />}
      {data && (
        <div className="admin-card admin-card-flush">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Page</th>
                <th>Address</th>
                <th>Status</th>
                <th>Last changed</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {pages.map((p) => (
                <tr key={p.id}>
                  <td>
                    <Link to={`/admin/pages/${p.id}`}>
                      <strong>{p.label}</strong>
                    </Link>
                  </td>
                  <td>
                    <code>{p.path}</code>
                  </td>
                  <td>
                    <StatusBadge status={p.status} />
                  </td>
                  <td>{formatDateTime(p.updatedAt)}</td>
                  <td className="admin-actions-cell">
                    <a href={`${BASE}${p.path.slice(1)}`} target="_blank" rel="noopener noreferrer">
                      View ↗
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
