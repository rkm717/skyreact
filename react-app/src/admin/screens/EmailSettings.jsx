import { useEffect, useState } from 'react';
import { useAdmin } from '../AdminApp.jsx';
import { ErrorNote, Field, Loading, PageHeader } from '../ui.jsx';

export default function EmailSettings() {
  const { call, notify } = useAdmin();
  const [form, setForm] = useState(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState('');

  useEffect(() => {
    call('/mail')
      .then((data) => {
        setForm({ to: data.to || '', fromName: data.fromName || '', smtp: { ...data.smtp, pass: '' } });
        setReady(data.ready);
      })
      .catch(setError);
  }, [call]);

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));
  const setSmtp = (patch) => setForm((f) => ({ ...f, smtp: { ...f.smtp, ...patch } }));

  const save = async (event) => {
    event.preventDefault();
    setBusy('save');
    try {
      const data = await call('/mail', { method: 'PUT', body: form });
      setReady(data.ready);
      setSmtp({ pass: '', hasPassword: form.smtp.hasPassword || Boolean(form.smtp.pass) });
      notify('Email settings saved');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy('');
    }
  };

  const test = async () => {
    setBusy('test');
    try {
      await call('/mail/test', { method: 'POST' });
      notify(`Test email sent to ${form.to}`);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy('');
    }
  };

  if (error) return <ErrorNote error={error} />;
  if (!form) return <Loading />;

  return (
    <div className="admin-narrow">
      <PageHeader title="Email" subtitle="Where form submissions are sent, and the account that sends them." />
      <div className={`admin-notice${ready ? ' is-ok' : ''}`}>
        {ready ? 'Email is set up. Every form submission is emailed and saved.' : 'Email is not set up yet: submissions are saved in Form Submissions but not emailed.'}
      </div>
      <form className="admin-card admin-form-grid" onSubmit={save}>
        <Field label="Send form submissions to" hint="One or more addresses, separated by commas." wide>
          <input className="admin-input" value={form.to} onChange={(e) => set({ to: e.target.value })} required />
        </Field>
        <Field label="Sender name">
          <input className="admin-input" value={form.fromName} onChange={(e) => set({ fromName: e.target.value })} />
        </Field>
        <div className="is-wide">
          <h2>Sending account (SMTP)</h2>
          <p className="admin-hint">
            For Gmail: server <code>smtp.gmail.com</code>, port <code>465</code>, secure on, username = the Gmail address, password = a
            16-character <strong>App Password</strong> (Google Account → Security → 2-Step Verification → App passwords). The normal Gmail
            password will not work.
          </p>
        </div>
        <Field label="SMTP server">
          <input className="admin-input" value={form.smtp.host} onChange={(e) => setSmtp({ host: e.target.value })} placeholder="smtp.gmail.com" />
        </Field>
        <Field label="Port">
          <input className="admin-input" type="number" value={form.smtp.port} onChange={(e) => setSmtp({ port: e.target.value })} />
        </Field>
        <label className="admin-check">
          <input type="checkbox" checked={Boolean(form.smtp.secure)} onChange={(e) => setSmtp({ secure: e.target.checked })} /> Secure connection (SSL/TLS, port 465)
        </label>
        <Field label="Username (email address)">
          <input className="admin-input" type="email" value={form.smtp.user} onChange={(e) => setSmtp({ user: e.target.value })} autoComplete="off" />
        </Field>
        <Field label="Password / App Password" hint={form.smtp.hasPassword ? 'A password is saved. Leave empty to keep it.' : 'No password saved yet.'}>
          <input className="admin-input" type="password" value={form.smtp.pass} onChange={(e) => setSmtp({ pass: e.target.value })} autoComplete="new-password" />
        </Field>
        <div className="is-wide admin-row">
          <button className="admin-btn admin-btn-primary" type="submit" disabled={busy !== ''}>
            {busy === 'save' ? 'Saving…' : 'Save'}
          </button>
          <button className="admin-btn" type="button" disabled={busy !== '' || !ready} onClick={test}>
            {busy === 'test' ? 'Sending…' : 'Send a test email'}
          </button>
        </div>
      </form>
    </div>
  );
}
