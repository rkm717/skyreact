import { useState } from 'react';
import { useAdmin } from '../AdminApp.jsx';
import { Field, PageHeader, formatDateTime, useLoad } from '../ui.jsx';

export default function Account() {
  const { call, notify, user, setUser } = useAdmin();
  const [users, , reload] = useLoad(call, '/users');
  const [profile, setProfile] = useState({ name: user.name, email: user.email });

  const run = (fn, success, { reset = true } = {}) => async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    try {
      await fn(new FormData(form));
      notify(success);
      if (reset) form.reset();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  return (
    <div className="admin-narrow">
      <PageHeader title="Admins & Password" />

      <form
        className="admin-card admin-form-grid"
        onSubmit={run(async () => {
          const data = await call('/profile', { method: 'PUT', body: profile });
          setUser(data.user);
        }, 'Profile saved', { reset: false })}
      >
        <h2 className="is-wide">Your profile</h2>
        <Field label="Name">
          <input className="admin-input" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} required />
        </Field>
        <Field label="Email (used to sign in)">
          <input className="admin-input" type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} required />
        </Field>
        <div className="is-wide">
          <button className="admin-btn admin-btn-primary" type="submit">
            Save profile
          </button>
        </div>
      </form>

      <form
        className="admin-card admin-form-grid"
        onSubmit={run(async (data) => {
          if (data.get('next') !== data.get('confirm')) throw new Error('The new passwords do not match.');
          await call('/password', { method: 'POST', body: { current: data.get('current'), next: data.get('next') } });
        }, 'Password changed')}
      >
        <h2 className="is-wide">Change password</h2>
        <Field label="Current password">
          <input className="admin-input" name="current" type="password" autoComplete="current-password" required />
        </Field>
        <span />
        <Field label="New password" hint="At least 10 characters.">
          <input className="admin-input" name="next" type="password" autoComplete="new-password" minLength={10} required />
        </Field>
        <Field label="Repeat new password">
          <input className="admin-input" name="confirm" type="password" autoComplete="new-password" minLength={10} required />
        </Field>
        <div className="is-wide">
          <button className="admin-btn admin-btn-primary" type="submit">
            Change password
          </button>
        </div>
      </form>

      <div className="admin-card">
        <h2>Admins</h2>
        {users && (
          <table className="admin-table">
            <tbody>
              {users.users.map((u) => (
                <tr key={u.id}>
                  <td>
                    <strong>{u.name}</strong>
                  </td>
                  <td>{u.email}</td>
                  <td className="admin-small">Added {formatDateTime(u.created_at)}</td>
                  <td className="admin-actions-cell">
                    {u.id !== user.id && (
                      <button
                        className="admin-btn admin-btn-ghost admin-btn-small"
                        type="button"
                        onClick={async () => {
                          if (!window.confirm(`Remove admin access for ${u.email}?`)) return;
                          try {
                            await call(`/users/${u.id}`, { method: 'DELETE' });
                            notify('Admin removed');
                            reload();
                          } catch (err) {
                            notify(err.message, 'error');
                          }
                        }}
                      >
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <form
          className="admin-form-grid admin-top-gap"
          onSubmit={run(async (data) => {
            await call('/users', { method: 'POST', body: { name: data.get('name'), email: data.get('email'), password: data.get('password') } });
            reload();
          }, 'Admin added')}
        >
          <h3 className="is-wide">Add an admin</h3>
          <Field label="Name">
            <input className="admin-input" name="name" required />
          </Field>
          <Field label="Email">
            <input className="admin-input" name="email" type="email" required />
          </Field>
          <Field label="Password" hint="At least 10 characters. Share it with them securely.">
            <input className="admin-input" name="password" type="password" minLength={10} autoComplete="new-password" required />
          </Field>
          <div className="is-wide">
            <button className="admin-btn" type="submit">
              Add admin
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
