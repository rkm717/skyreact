import { Link } from 'react-router-dom';
import { useAdmin } from '../AdminApp.jsx';
import { ErrorNote, Loading, PageHeader, StatusBadge, formatDateTime, useLoad } from '../ui.jsx';

const FORM_NAMES = { consultation: 'Consultation', appointment: 'Appointment', 'job-application': 'Job application', contact: 'Contact' };
export const formName = (type) => FORM_NAMES[type] || type;

export default function Dashboard() {
  const { call, user } = useAdmin();
  const [data, error] = useLoad(call, '/dashboard');

  return (
    <div>
      <PageHeader title={`Welcome, ${user.name}`} subtitle="Everything on the website can be changed from here." />
      <ErrorNote error={error} />
      {!data && !error && <Loading />}
      {data && (
        <>
          {!data.mailReady && (
            <div className="admin-notice">
              <strong>Form emails are not set up yet.</strong> Submissions are saved here, but no email is sent until you add the
              sending account in <Link to="/admin/email">Email</Link>.
            </div>
          )}
          <div className="admin-stats">
            <Link className="admin-stat" to="/admin/pages">
              <strong>{data.pages}</strong> Pages
            </Link>
            <Link className="admin-stat" to="/admin/posts">
              <strong>{data.posts}</strong> Blog posts{data.drafts ? ` (${data.drafts} drafts)` : ''}
            </Link>
            <Link className="admin-stat" to="/admin/media">
              <strong>{data.media}</strong> Images
            </Link>
            <Link className="admin-stat" to="/admin/submissions">
              <strong>{data.unread}</strong> Unread form submissions
            </Link>
          </div>
          <div className="admin-card">
            <div className="admin-card-header">
              <h2>Latest form submissions</h2>
              <Link to="/admin/submissions">View all</Link>
            </div>
            {data.recent.length === 0 ? (
              <p className="admin-muted">No submissions yet.</p>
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
                  {data.recent.map((s) => (
                    <tr key={s.id} className={s.is_read ? '' : 'is-unread'}>
                      <td>
                        <Link to={`/admin/submissions/${s.id}`}>{formName(s.form_type)}</Link>
                      </td>
                      <td>{s.name || s.email}</td>
                      <td>
                        <StatusBadge status={s.email_status} />
                      </td>
                      <td>{formatDateTime(s.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <div className="admin-card">
            <h2>Quick links</h2>
            <div className="admin-quick-links">
              <Link className="admin-btn" to="/admin/posts/new">
                + New blog post
              </Link>
              <Link className="admin-btn" to="/admin/pages">
                Edit a page
              </Link>
              <Link className="admin-btn" to="/admin/settings/site">
                Phone, email & social links
              </Link>
              <Link className="admin-btn" to="/admin/settings/navigation">
                Menus
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
