import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAdmin } from '../AdminApp.jsx';
import { ErrorNote, Loading, PageHeader, StatusBadge, previewUrl, useLoad } from '../ui.jsx';

const BASE = import.meta.env.BASE_URL;

export default function PostsList() {
  const { call } = useAdmin();
  const [data, error] = useLoad(call, '/posts');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const posts = data
    ? data.posts.filter(
        (p) => (!category || p.categories.includes(category)) && `${p.title} ${p.slug} ${p.categories.join(' ')}`.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  return (
    <div>
      <PageHeader title="Blog Posts" subtitle={data ? `${data.posts.length} posts` : ''}>
        <Link className="admin-btn admin-btn-primary" to="/admin/posts/new">
          + New post
        </Link>
      </PageHeader>
      <div className="admin-toolbar">
        <input className="admin-input" type="search" placeholder="Search posts…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="admin-input" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {data && data.categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <ErrorNote error={error} />
      {!data && !error && <Loading />}
      {data && (
        <div className="admin-card admin-card-flush">
          <table className="admin-table">
            <thead>
              <tr>
                <th />
                <th>Title</th>
                <th>Categories</th>
                <th>Date</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id}>
                  <td className="admin-thumb-cell">{p.image && <img src={previewUrl(p.image)} alt="" loading="lazy" />}</td>
                  <td>
                    <Link to={`/admin/posts/${p.id}`}>
                      <strong>{p.title}</strong>
                    </Link>
                    {p.featured && <span className="admin-badge is-featured">Featured</span>}
                  </td>
                  <td className="admin-small">{p.categories.join(', ')}</td>
                  <td className="admin-nowrap">{p.shortDate}</td>
                  <td>
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="admin-actions-cell">
                    {p.status === 'published' && (
                      <a href={`${BASE}blog/${p.slug}`} target="_blank" rel="noopener noreferrer">
                        View ↗
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!posts.length && <p className="admin-muted admin-pad">No posts match.</p>}
        </div>
      )}
    </div>
  );
}
