import { createContext, useContext, useEffect, useState } from 'react';
import { api, resolveDeep } from './api.js';
import { asset } from '../utils/asset.js';
import { contact, socialLinks } from '../data/site.js';
import { servicesMenu, mainLinks, footerServiceLinks, footerCompanyLinks, footerLegalLinks } from '../data/navigation.js';
import locations from '../data/locations.js';
import { citySlides, testimonials } from '../data/home.js';

/**
 * Site-wide content (menus, contact details, footer, shared sections).
 * Rendering starts with the copy bundled in the app, then switches to the database version
 * from GET /api/site as soon as it arrives. If the backend is down the bundled copy stays.
 */
const defaults = {
  site: {
    contact,
    social: socialLinks,
    logo: asset('images/logo.webp'),
    footerLogo: asset('images/footer-logo.webp'),
    footerAbout:
      'Managed IT services engineered with meticulous care to protect local businesses across Charlotte, Charleston, and Chicago.',
    hotlineLabel: 'Priority Helpline:',
    copyright: 'Skyview Technology, Inc. All rights reserved.',
    headerCta: { label: 'Get in Touch', to: '/get-a-quote' },
  },
  navigation: { servicesMenu, mainLinks, footerServiceLinks, footerCompanyLinks, footerLegalLinks },
  locations,
  testimonials: {
    eyebrow: 'Client Success',
    title: 'Listen to what our clients have to say.',
    subtitle: 'Technology promises are easy to make. Long-term relationships are harder to earn.',
    items: testimonials,
  },
  consultation: {
    eyebrow: 'Let’s Talk',
    titleLines: ['Make IT one less thing', 'to worry about.'],
    text: 'Tell us what’s on your mind. We’ll help you understand the right next steps—without a sales script or unnecessary jargon.',
    formTitle: 'Schedule a Consultation',
    formText: 'Take the first step toward a more reliable, secure and strategic IT environment.',
    button: 'Book My Consultation',
  },
  home: { citySlides },
  blog: { primaryCategories: [], moreCategories: [] },
};

const SiteContext = createContext(defaults);

export function SiteProvider({ children }) {
  const [site, setSite] = useState(defaults);

  useEffect(() => {
    const controller = new AbortController();
    api('/api/site', { signal: controller.signal })
      .then((data) => {
        const resolved = resolveDeep(data);
        // Merge section by section so a missing section keeps its bundled default.
        setSite((current) => {
          const next = { ...current };
          Object.keys(defaults).forEach((key) => {
            if (resolved[key]) next[key] = { ...(Array.isArray(defaults[key]) ? {} : defaults[key]), ...resolved[key] };
            if (Array.isArray(defaults[key]) && Array.isArray(resolved[key])) next[key] = resolved[key];
          });
          return next;
        });
      })
      .catch(() => {
        /* Backend unreachable: keep the bundled content. */
      });
    return () => controller.abort();
  }, []);

  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);
