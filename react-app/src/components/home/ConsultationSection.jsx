import { Fragment } from 'react';
import Icon from '../common/Icon.jsx';
import { useSite } from '../../cms/SiteContext.jsx';
import { FormStatus, Honeypot, useApiForm } from '../../cms/forms.jsx';

// Reject whitespace-only values for the free-text fields.
const requireText = (form) =>
  ['name', 'company'].forEach((field) => {
    const input = form.elements.namedItem(field);
    input.setCustomValidity(input.value.trim() ? '' : 'Please complete this field.');
  });

/** "Let's Talk" section with the consultation form; it is stored and emailed by the backend. */
export default function ConsultationSection() {
  const { consultation: copy } = useSite();
  const [status, submit, resetStatus] = useApiForm('consultation', { validate: requireText });
  const update = (event) => {
    event.target.setCustomValidity('');
    if (status.state !== 'sending') resetStatus();
  };

  return (
    <section className="consultation-section section" id="consultation" aria-labelledby="consultation-title">
      <div className="container consultation-grid">
        <div className="consultation-copy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="consultation-title">
            {(copy.titleLines || []).map((line, i) => (
              <Fragment key={line}>
                {i > 0 && <br />}
                {line}
                {i < copy.titleLines.length - 1 ? ' ' : ''}
              </Fragment>
            ))}
          </h2>
          <p>{copy.text}</p>
        </div>
        <div className="consultation-form-card">
          <h3>{copy.formTitle}</h3>
          <p>{copy.formText}</p>
          <form id="consultation-form" onSubmit={submit} onInput={update}>
            <Honeypot />
            <div className="form-fields">
              <div className="form-field">
                <label htmlFor="full-name">
                  Full Name<span aria-hidden="true">*</span>
                </label>
                <input id="full-name" name="name" type="text" placeholder="Jane Doe" autoComplete="name" maxLength={120} required />
              </div>
              <div className="form-field">
                <label htmlFor="work-email">
                  Work Email<span aria-hidden="true">*</span>
                </label>
                <input id="work-email" name="email" type="email" placeholder="jane@company.com" autoComplete="email" maxLength={254} required />
              </div>
              <div className="form-field">
                <label htmlFor="company">
                  Company<span aria-hidden="true">*</span>
                </label>
                <input id="company" name="company" type="text" placeholder="Company, Inc." autoComplete="organization" maxLength={160} required />
              </div>
              <div className="form-field">
                <label htmlFor="phone-number">
                  Phone Number<span aria-hidden="true">*</span>
                </label>
                <input
                  id="phone-number"
                  name="phone"
                  type="tel"
                  placeholder="(555) 000-0000"
                  autoComplete="tel"
                  pattern="[0-9+\(\).\s\-]{7,30}"
                  title="Enter a phone number with 7–30 digits, spaces, or phone punctuation."
                  maxLength={30}
                  required
                />
              </div>
            </div>
            <button className="button button-blue form-submit" type="submit" disabled={status.state === 'sending'}>
              {status.state === 'sending' ? 'Sending…' : copy.button} <Icon name="arrow" />
            </button>
            <FormStatus status={status} />
          </form>
        </div>
      </div>
    </section>
  );
}
