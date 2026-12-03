import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAdmin } from '../AdminApp.jsx';
import { formName } from './Dashboard.jsx';
import { ErrorNote, Loading, PageHeader, StatusBadge, formatDateTime } from '../ui.jsx';

export default function Submissions() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { call, notify } = useAdmin();
  const [type, setType] = useState('');
  const [list, setList] = useState(null);
  const [error, setError] = useState(null);
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    call(`/submissions${type ? `?type=${type}` : ''}`)
      .then((data) => setList(data.submissions))
      .catch(setError);
  }, [type, call, id]);

  useEffect(() => {
    if (!id) return setDetail(null);
    call(`/submissions/${id}`)
      .then((data) => setDetail(data.submission))
      .catch((err) => notify(err.message, 'error'));
    return undefined;
  }, [id, call, notify]);

  const remove = async () => {
    if (!window.confirm('Delete this submission?')) return;
    await call(`/submissions/${detail.id}`, { method: 'DELETE' });
    notify('Submission deleted');
    navigate('/admin/submissions');
  };

  const markUnread = async () => {
    await call(`/submissions/${detail.id}`, { method: 'PUT', body: { isRead: false } });
    notify('Marked as unread');
    navigate('/admin/submissions');
  };

  const exportCsv = () => {
    const rows = [['ID', 'Form', 'Name', 'Email', 'Phone', 'Company', 'Received', 'Email status']];
    list.forEach((s) => rows.push([s.id, formName(s.form_type), s.name, s.email, s.phone, s.company, s.created_at, s.email_status]));
    const csv = rows.map((r) => r.map((v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'form-submissions.csv';
    a.click();
  };

  return (
    <div>
      <PageHeader title="Form Submissions" subtitle="Everything sent through the website’s forms. Each one is also emailed when email is set up.">
        {list && list.length > 0 && (
          <button className="admin-btn" type="button" onClick={exportCsv}>
            Export CSV
          </button>
        )}
      </PageHeader>
      <div className="admin-toolbar">
        <select className="admin-input" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All forms</option>
          <option value="consultation">Consultation</option>
          <option value="appointment">Appointment</option>
          <option value="job-application">Job application</option>
          <option value="contact">Contact</option>
        </select>
      </div>
      <ErrorNote error={error} />
      {!list && !error && <Loading />}
      <div className={`admin-split${detail ? ' has-detail' : ''}`}>
        {list && (
          <div className="admin-card admin-card-flush">
            {!list.length ? (
              <p className="admin-muted admin-pad">No submissions yet.</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Form</th>
                    <th>From</th>
                    <th>Email</th>
                    <th>Received</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((s) => (
                    <tr key={s.id} className={`${s.is_read ? '' : 'is-unread'}${detail && detail.id === s.id ? ' is-current' : ''}`}>
                      <td>
                        <Link to={`/admin/submissions/${s.id}`}>{formName(s.form_type)}</Link>
                      </td>
                      <td>
                        <Link to={`/admin/submissions/${s.id}`}>{s.name || '—'}</Link>
                        <div className="admin-small">{s.email}</div>
                      </td>
                      <td>
                        <StatusBadge status={s.email_status} />
                      </td>
                      <td className="admin-nowrap">{formatDateTime(s.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
        {detail && (
          <div className="admin-card admin-submission">
            <div className="admin-card-header">
              <h2>
                {formName(detail.form_type)} #{detail.id}
              </h2>
              <Link className="admin-btn admin-btn-ghost" to="/admin/submissions" aria-label="Close">
                ✕
              </Link>
            </div>
            <p className="admin-muted">
              {formatDateTime(detail.created_at)} · <StatusBadge status={detail.email_status} />
              {detail.email_error && <span className="admin-error-inline"> {detail.email_error}</span>}
            </p>
            <dl className="admin-meta admin-meta-wide">
              {detail.data.map((f) => (
                <div key={f.name} className="admin-meta-row">
                  <dt>{f.label}</dt>
                  <dd>{f.value || '—'}</dd>
                </div>
              ))}
              {detail.page_url && (
                <div className="admin-meta-row">
                  <dt>Sent from</dt>
                  <dd>{detail.page_url}</dd>
                </div>
              )}
            </dl>
            <div className="admin-row">
              {detail.email && (
                <a className="admin-btn admin-btn-primary" href={`mailto:${detail.email}`}>
                  Reply by email
                </a>
              )}
              {detail.phone && (
                <a className="admin-btn" href={`tel:${detail.phone.replace(/[^\d+]/g, '')}`}>
                  Call {detail.phone}
                </a>
              )}
              <button className="admin-btn admin-btn-ghost" type="button" onClick={markUnread}>
                Mark unread
              </button>
              <button className="admin-btn admin-btn-danger" type="button" onClick={remove}>
                Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
