import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scroll to the top (or to the #hash target) whenever the route changes. */
export default function useScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
}
