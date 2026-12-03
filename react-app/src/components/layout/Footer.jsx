import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import UsaMap from './UsaMap.jsx';
import { useSite } from '../../cms/SiteContext.jsx';

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="7" width="16" height="11" rx="3" fill="currentColor" />
      <path d="m10 10 5 3-5 3Z" fill="#63a7f9" />
    </svg>
  );
}

export default function Footer() {
  const { pathname } = useLocation();
  const { site, navigation, locations } = useSite();
  const { contact, social: socialLinks, footerLogo } = site;
  const { footerServiceLinks, footerCompanyLinks, footerLegalLinks } = navigation;
  const [hovered, setHovered] = useState(null);
  // On a location page (/chicago etc.) keep that location highlighted.
  const currentLocation = locations.find((loc) => pathname === loc.to)?.id || null;
  const highlighted = hovered || currentLocation;

  const backToTop = (event) => {
    event.preventDefault();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    document.getElementById('top')?.focus({ preventScroll: true });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Link to="/" aria-label="SkyView Technology home">
              <img className="footer-logo" src={footerLogo} width="190" height="67" alt="SkyView Technology" loading="lazy" />
            </Link>
            <p>{site.footerAbout}</p>
            <a className="footer-hotline" href={contact.phoneHref}>
              {site.hotlineLabel} {contact.phoneDisplay}
            </a>
          </div>

          <nav aria-label="Footer services">
            <h2>Services</h2>
            {footerServiceLinks.map((link) => (
              <Link key={link.label} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>

          <nav aria-label="Footer company">
            <h2>Company</h2>
            {footerCompanyLinks.map((link) => (
              <Link key={link.label} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>

          <nav className="footer-locations" aria-label="Our locations">
            <h2>Locations</h2>
            <div className="locations-list">
              {locations.map((loc) => (
                <Link
                  key={loc.id}
                  to={loc.to}
                  className={`location-item-link${highlighted === loc.id ? ' is-highlighted' : ''}`}
                  onMouseEnter={() => setHovered(loc.id)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(loc.id)}
                  onBlur={() => setHovered(null)}
                >
                  <span className="location-item-indicator" aria-hidden="true" />
                  <span>{loc.name}</span>
                </Link>
              ))}
            </div>
          </nav>

          <div
            className="footer-map footer-map-container"
            role="region"
            aria-label="United States map highlighting SkyView service locations"
          >
            <UsaMap highlighted={highlighted} onHighlight={setHovered} locations={locations} />
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {site.copyright}</p>
          <nav aria-label="Legal and resources">
            {footerLegalLinks.map((link) => (
              <Link key={link.label} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="social-links" aria-label="Social media">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={`${social.label} (opens in new tab)`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.icon === 'youtube' ? <YouTubeIcon /> : social.text}
              </a>
            ))}
          </div>
        </div>
      </div>

      <a className="back-to-top" href="#top" aria-label="Back to top" onClick={backToTop}>
        <Icon name="arrow" />
      </a>
    </footer>
  );
}
