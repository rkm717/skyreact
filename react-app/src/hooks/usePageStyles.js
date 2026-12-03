import { useLayoutEffect } from 'react';
import { publicUrl } from '../utils/asset.js';

/* global __BUILD_ID__ */
const VERSION = typeof __BUILD_ID__ !== 'undefined' ? __BUILD_ID__ : 'dev';
// Loaded after every page's own stylesheets: header/footer fixes and shared tweaks.
const SHARED_LAST = 'responsive.css';

/**
 * Each page uses its original stylesheets from public/css, in the original order.
 * Links shared with the previous page stay in place; the rest are added/removed.
 * While new stylesheets load, <html> gets `styles-pending` (hides <main>, see
 * index.html) so a page is never shown unstyled.
 */
export default function usePageStyles(files, { shared = true } = {}) {
  const key = `${files.join('|')}${shared ? '' : '|no-shared'}`;

  useLayoutEffect(() => {
    const root = document.documentElement;
    // The admin passes shared: false; it does not use the website's shared stylesheet.
    const wanted = shared ? [...files, SHARED_LAST] : [...files];
    const seen = {};
    // A file listed twice (style.css on two pages) needs its own <link> each time.
    const keys = wanted.map((file) => {
      seen[file] = (seen[file] || 0) + 1;
      return seen[file] > 1 ? `${file}#${seen[file]}` : file;
    });

    const current = new Map([...document.querySelectorAll('link[data-page-style]')].map((l) => [l.dataset.pageStyle, l]));
    const pending = [];
    const links = keys.map((k, i) => {
      let link = current.get(k);
      if (link) {
        current.delete(k);
        return link;
      }
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = publicUrl(`css/${wanted[i]}?v=${VERSION}`);
      link.dataset.pageStyle = k;
      pending.push(
        new Promise((resolve) => {
          link.onload = resolve;
          link.onerror = resolve;
        })
      );
      return link;
    });

    // Previous page's stylesheets that this page doesn't use.
    current.forEach((link) => link.remove());

    // Insert/move so the <link>s appear in the wanted order (untouched when already right).
    links.forEach((link, i) => {
      const prev = links[i - 1];
      if (!prev) {
        if (!link.isConnected) {
          const first = document.querySelector('link[data-page-style]');
          if (first) first.before(link);
          else document.head.appendChild(link);
        }
        return;
      }
      const inOrder = link.isConnected && prev.compareDocumentPosition(link) & Node.DOCUMENT_POSITION_FOLLOWING;
      if (!inOrder) prev.after(link);
    });

    if (!pending.length) {
      root.classList.remove('styles-pending', 'styles-booting');
      return;
    }
    root.classList.add('styles-pending');
    let cancelled = false;
    Promise.all(pending).then(() => {
      if (cancelled) return;
      root.classList.remove('styles-pending', 'styles-booting');
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
