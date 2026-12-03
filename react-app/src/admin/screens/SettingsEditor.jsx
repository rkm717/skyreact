import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAdmin } from '../AdminApp.jsx';
import JsonEditor from '../JsonEditor.jsx';
import { ErrorNote, Loading, PageHeader, useUnsavedWarning } from '../ui.jsx';

export const SETTINGS_SECTIONS = [
  {
    key: 'site',
    label: 'Contact & Footer',
    description: 'Phone number, email, social links, logos and the footer text used on every page.',
    labels: { phoneHref: 'Phone link (tel:)', phoneDisplay: 'Phone number (as shown)', headerCta: 'Header button', to: 'Link to' },
    hints: {
      phoneHref: 'Digits only after “tel:”, e.g. tel:+18778183247',
      'social.*.icon': 'Leave empty to show the short text below; “youtube” shows the YouTube icon.',
      'social.*.text': 'Short text shown in the circle, e.g. f, in, X',
    },
  },
  {
    key: 'navigation',
    label: 'Menus',
    description: 'The header menu (Services dropdown and main links) and the footer link lists.',
    labels: { to: 'Link to', servicesMenu: 'Services menu', mainLinks: 'Main menu links', footerServiceLinks: 'Footer: Services', footerCompanyLinks: 'Footer: Company', footerLegalLinks: 'Footer: bottom links' },
    hints: { to: 'A page address such as /about-us, or a full https:// link.' },
  },
  {
    key: 'locations',
    label: 'Locations',
    description: 'Office locations listed in the footer and pinned on its map.',
    labels: { to: 'Link to', stateCode: 'State code', x: 'Map pin X', y: 'Map pin Y' },
    hints: { x: 'Pin position on the 960 × 600 map (0 = left edge).', y: 'Pin position on the 960 × 600 map (0 = top edge).', stateCode: 'Two letters, lowercase (e.g. il) – highlights that state.' },
  },
  {
    key: 'testimonials',
    label: 'Testimonials',
    description: 'Client quotes in the testimonial slider (home page and service pages). The heading can be changed per page in the page editor.',
    labels: { items: 'Testimonials' },
  },
  {
    key: 'consultation',
    label: 'Consultation Form',
    description: 'The “Let’s Talk” section with the consultation form near the bottom of most pages.',
    labels: { titleLines: 'Title lines', button: 'Button text' },
    hints: { titleLines: 'Each line starts on a new line on wide screens.' },
  },
  {
    key: 'home',
    label: 'Home Slider',
    description: 'Photos in the “Who we are” location slider on the home page.',
    labels: { citySlides: 'Slides', alt: 'Image description (alt text)' },
  },
  {
    key: 'blog',
    label: 'Blog Settings',
    description: 'Author box, sidebar categories, “How Can We Help?” text and the call-to-action on blog articles.',
    labels: {
      primaryCategories: 'Main categories (shown first in filters)',
      moreCategories: 'Other categories (reference only)',
      helpCopy: '“How Can We Help?” text',
      recentCount: 'Number of recent posts in the sidebar',
      shareBaseUrl: 'Public blog address (for share links)',
      heroImage: 'Article header image',
      cta: 'Call-to-action at the end of articles',
      titleLines: 'Title lines',
      buttonLink: 'Button link',
    },
    hints: {
      moreCategories: 'Categories are taken from the posts automatically; this list is not used by the site.',
      shareBaseUrl: 'Share links point to this address followed by the post’s web address.',
      'cta.text': 'Press Enter to add a line break that only shows on wide screens.',
    },
  },
];

export default function SettingsEditor() {
  const { key } = useParams();
  const section = SETTINGS_SECTIONS.find((s) => s.key === key) || SETTINGS_SECTIONS[0];
  const { call, notify } = useAdmin();
  const [value, setValue] = useState(null);
  const [saved, setSaved] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const dirty = value !== null && JSON.stringify(value) !== JSON.stringify(saved);
  useUnsavedWarning(dirty);

  useEffect(() => {
    setValue(null);
    setError(null);
    call(`/settings/${section.key}`)
      .then((data) => {
        setValue(data.value || {});
        setSaved(data.value || {});
      })
      .catch(setError);
  }, [section.key, call]);

  const save = async () => {
    setBusy(true);
    try {
      const data = await call(`/settings/${section.key}`, { method: 'PUT', body: { value } });
      setSaved(data.value);
      notify(`${section.label} saved`);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-narrow">
      <PageHeader title={section.label} subtitle={section.description}>
        {dirty && (
          <button className="admin-btn admin-btn-ghost" type="button" onClick={() => setValue(saved)}>
            Discard changes
          </button>
        )}
        <button className="admin-btn admin-btn-primary" type="button" disabled={!dirty || busy} onClick={save}>
          {busy ? 'Saving…' : 'Save'}
        </button>
      </PageHeader>
      <ErrorNote error={error} />
      {!value && !error && <Loading />}
      {value && (
        <div className="admin-card">
          <JsonEditor value={value} onChange={setValue} labels={section.labels} hints={section.hints} />
        </div>
      )}
    </div>
  );
}
