import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../components/common/Icon.jsx';
import { pageTitles } from '../data/navigation.js';
import { contact } from '../data/site.js';

/** Placeholder for pages linked from the header/footer that have not been converted to React yet. */
export default function ComingSoon() {
  const { pathname } = useLocation();
  const title = pageTitles[pathname] || 'Page not found';
  const known = Boolean(pageTitles[pathname]);

  useEffect(() => {
    document.title = `${title} | SkyView Technology`;
  }, [title]);

  return (
    <section className="section coming-soon">
      <div className="container">
        <p className="eyebrow">SkyView Technology</p>
        <h1>{known ? title : 'Page not found'}</h1>
        <p>
          {known
            ? 'This page is on its way. In the meantime, our team is happy to help directly.'
            : 'We couldn’t find the page you were looking for.'}
        </p>
        <div className="coming-soon-actions">
          <Link className="button button-blue" to="/">
            Back to Home <Icon name="arrow" />
          </Link>
          <a className="button button-navy" href={contact.phoneHref}>
            Call {contact.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
