import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import PageShell from '../../components/layout/PageShell.jsx';
import ComingSoon from '../ComingSoon.jsx';
import usePageBehaviors from '../../hooks/usePageBehaviors.js';
import BlogPostPage from './BlogPostPage.jsx';
import { api, resolveDeep } from '../../cms/api.js';
import { useSite } from '../../cms/SiteContext.jsx';

const pageCss = ['style.css', 'blog.css', 'locations.css', 'site-consistency.css', 'blog-system.css'];
const notFoundMeta = { bodyClass: 'site-consistency', css: ['style.css', 'locations.css'] };
const cache = new Map();

function Behaviors() {
  usePageBehaviors();
  return null;
}

/** /blog/:slug – an article from Admin → Blog Posts, or "page not found". */
export default function BlogPostRoute() {
  const { slug } = useParams();
  const { site } = useSite();
  const [state, setState] = useState(() => (cache.has(slug) ? { status: 'ready', data: cache.get(slug) } : { status: 'loading' }));

  useEffect(() => {
    const controller = new AbortController();
    setState(cache.has(slug) ? { status: 'ready', data: cache.get(slug) } : { status: 'loading' });
    api(`/api/blog/posts/${encodeURIComponent(slug)}`, { signal: controller.signal })
      .then((data) => {
        const resolved = resolveDeep(data);
        cache.set(slug, resolved);
        setState({ status: 'ready', data: resolved });
      })
      .catch((error) => {
        if (error.name === 'AbortError' || cache.has(slug)) return;
        setState({ status: error.status === 404 ? 'missing' : 'offline' });
      });
    return () => controller.abort();
  }, [slug]);

  const post = state.status === 'ready' ? state.data.post : null;
  const meta = useMemo(
    () => post && { title: post.metaTitle, description: post.description, bodyClass: 'site-consistency blog-post-page', css: pageCss },
    [post]
  );

  if (state.status === 'loading') return null;
  if (state.status !== 'ready') {
    return (
      <PageShell meta={notFoundMeta}>
        {state.status === 'missing' ? (
          <ComingSoon />
        ) : (
          <section className="section cms-message">
            <div className="container">
              <h1>This article can’t be loaded right now</h1>
              <p>
                Please try again in a moment, or call us on <a href={site.contact.phoneHref}>{site.contact.phoneDisplay}</a>.
              </p>
            </div>
          </section>
        )}
      </PageShell>
    );
  }
  return (
    <PageShell meta={meta}>
      <BlogPostPage key={slug} data={state.data} />
      <Behaviors key={`b-${slug}`} />
    </PageShell>
  );
}
