import { useState } from 'react';
import { submitForm } from './api.js';
import { useSite } from './SiteContext.jsx';

/** Label text for a form control (its <label>, or the legend of its fieldset for radio groups). */
function labelFor(el) {
  if ((el.type === 'radio' || el.type === 'checkbox') && el.closest('fieldset')) {
    const legend = el.closest('fieldset').querySelector('legend');
    if (legend) return legend.textContent;
  }
  const label = el.labels && el.labels[0];
  if (label) return label.textContent;
  return el.getAttribute('aria-label') || el.placeholder || el.name;
}

/** Every named field in a form as [{ name, label, value }], in page order. */
export function collectFields(form) {
  const fields = [];
  Array.from(form.elements).forEach((el) => {
    if (!el.name || el.disabled || el.name === 'website' || el.name === 'q') return;
    if (['submit', 'button', 'reset', 'file'].includes(el.type)) return;
    if ((el.type === 'radio' || el.type === 'checkbox') && !el.checked) return;
    const value = el.tagName === 'SELECT' && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : el.value;
    fields.push({ name: el.name, label: labelFor(el).replace(/\s+/g, ' ').replace(/\*\s*$/, '').trim(), value: el.tagName === 'SELECT' && !el.value ? '' : value });
  });
  return fields;
}

/** Hidden "website" field: people never fill it, spam bots usually do. */
export function Honeypot() {
  return (
    <div className="form-honeypot" aria-hidden="true">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

/** Submit a React-rendered form to the backend; returns [status, onSubmit]. */
export function useApiForm(type, { validate } = {}) {
  const [status, setStatus] = useState({ state: 'idle' });

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (validate) validate(form);
    if (!form.reportValidity()) return;
    setStatus({ state: 'sending' });
    try {
      const honeypot = form.elements.namedItem('website');
      await submitForm(type, collectFields(form), { website: honeypot ? honeypot.value : '' });
      form.reset();
      setStatus({ state: 'sent' });
    } catch (error) {
      setStatus({ state: 'error', message: error.message });
    }
  };

  return [status, onSubmit, () => setStatus({ state: 'idle' })];
}

/** Status line under a form. */
export function FormStatus({ status, sentText = 'Thank you! Your request has been sent. Our team will be in touch shortly.' }) {
  const { site } = useSite();
  const { contact } = site;
  const visible = status.state === 'sent' || status.state === 'error';
  return (
    <p className={`form-status${status.state === 'error' ? ' is-error' : ''}${status.state === 'sent' ? ' is-success' : ''}`} role="status" hidden={!visible}>
      {status.state === 'sent' && sentText}
      {status.state === 'error' && (
        <>
          Sorry, we couldn’t send your request ({status.message}). Please try again, or call{' '}
          <a href={contact.phoneHref}>{contact.phoneDisplay}</a>.
        </>
      )}
    </p>
  );
}
