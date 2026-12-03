import { useLayoutEffect } from 'react';
import usePageStyles from '../../hooks/usePageStyles.js';

/**
 * Per-route settings that used to live in each HTML file's <head>/<body>:
 * stylesheets, <body> classes, <main> class, title and meta description.
 */
export default function PageShell({ meta, children }) {
  usePageStyles(meta.css);

  useLayoutEffect(() => {
    document.body.className = meta.bodyClass || '';
    const main = document.getElementById('main');
    if (main) main.className = meta.mainClass || '';
    if (meta.title) document.title = meta.title;
    if (meta.description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    }
  }, [meta]);

  return children;
}
