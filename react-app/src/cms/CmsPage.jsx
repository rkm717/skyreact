import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import InnerPage from '../components/layout/InnerPage.jsx';
import ConsultationSection from '../components/home/ConsultationSection.jsx';
import TestimonialsSection from '../components/home/TestimonialsSection.jsx';
import CitySlider from '../components/home/CitySlider.jsx';
import DetailDialog from '../components/common/DetailDialog.jsx';
import ComingSoon from '../pages/ComingSoon.jsx';
import usePageBehaviors from '../hooks/usePageBehaviors.js';
import { BlogCards, BlogCategories } from './BlogListing.jsx';
import { api, resolveDeep, resolveText } from './api.js';
import { useSite } from './SiteContext.jsx';

const BASE = import.meta.env.BASE_URL;
const notFoundMeta = { bodyClass: 'site-consistency', css: ['style.css', 'locations.css'] };

// Pages already fetched in this visit: shown at once on revisits, then refreshed.
const cache = new Map();

async function loadPage(path, signal) {
  const page = await api(`/api/pages?path=${encodeURIComponent(path)}`, { signal });
  const extras = {};
  // The blog page's article grid and category filter are filled from the posts table.
  if (page.content.includes('data-component="blog-cards"') || page.content.includes('data-component="blog-categories"')) {
    extras.posts = resolveDeep((await api('/api/blog/posts', { signal })).posts);
  }
  return { page, extras };
}

/**
 * A page whose content is managed in the admin (pages table).
 * While the backend is unreachable, `Fallback` (the page bundled with the app) is shown instead.
 */
export default function CmsPage({ path, fallbackMeta, Fallback }) {
  const [state, setState] = useState(() => (cache.has(path) ? { status: 'ready', ...cache.get(path) } : { status: 'loading' }));

  useEffect(() => {
    const controller = new AbortController();
    setState(cache.has(path) ? { status: 'ready', ...cache.get(path) } : { status: 'loading' });
    loadPage(path, controller.signal)
      .then((data) => {
        cache.set(path, data);
        setState({ status: 'ready', ...data });
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        if (cache.has(path)) return;
        setState({ status: error.status === 404 ? 'missing' : 'offline' });
      });
    return () => controller.abort();
  }, [path]);

  const meta = useMemo(() => {
    if (state.status !== 'ready') return null;
    const { page } = state;
    return { title: page.title, description: page.description, bodyClass: page.bodyClass, mainClass: page.mainClass, css: page.css };
  }, [state]);

  if (state.status === 'loading') return null;
  if (state.status === 'offline' && Fallback) {
    return (
      <PageShell meta={fallbackMeta}>
        <InnerPage Component={Fallback} />
      </PageShell>
    );
  }
  if (state.status !== 'ready') {
    return (
      <PageShell meta={notFoundMeta}>
        <ComingSoon />
      </PageShell>
    );
  }
  return (
    <PageShell meta={meta}>
      <CmsContent key={`${path}:${state.page.updatedAt}`} html={state.page.content} extras={state.extras} />
    </PageShell>
  );
}

function Behaviors() {
  usePageBehaviors();
  return null;
}

/** Page HTML from the database, with the interactive React sections mounted into their placeholders. */
export function CmsContent({ html, extras = {} }) {
  const ref = useRef(null);
  const navigate = useNavigate();
  const site = useSite();
  const [slots, setSlots] = useState(null);
  const [detail, setDetail] = useState(null);
  const resolved = useMemo(() => ({ __html: resolveText(html) }), [html]);

  useLayoutEffect(() => {
    const nodes = Array.from(ref.current.querySelectorAll('[data-component]'));
    setSlots(nodes.map((node, i) => ({ node, name: node.dataset.component, data: { ...node.dataset }, key: `${node.dataset.component}-${i}` })));
  }, [resolved]);

  // Links in the HTML are plain <a> tags: send internal ones through the router.
  const onClick = (event) => {
    const detailButton = event.target.closest('[data-detail-title]');
    if (detailButton) {
      setDetail({ title: detailButton.dataset.detailTitle, text: detailButton.dataset.detailText, category: detailButton.dataset.detailCategory });
      return;
    }
    const link = event.target.closest('a[href]');
    if (!link || link.target || event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const href = link.getAttribute('href');
    if (!href.startsWith(BASE) || href.startsWith(`${BASE}assets/`)) return;
    event.preventDefault();
    navigate(`/${href.slice(BASE.length)}`);
  };

  const render = ({ name, data }) => {
    switch (name) {
      case 'consultation':
        return <ConsultationSection />;
      case 'testimonials':
        return <TestimonialsSection eyebrow={data.eyebrow} title={data.title} subtitle={data.subtitle} />;
      case 'city-slider':
        return <CitySlider />;
      case 'blog-cards':
        return <BlogCards posts={extras.posts || []} />;
      case 'blog-categories':
        return <BlogCategories posts={extras.posts || []} primary={site.blog.primaryCategories || []} />;
      default:
        return null;
    }
  };

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
      <div className="cms-content" ref={ref} onClick={onClick} dangerouslySetInnerHTML={resolved} />
      {slots && slots.map((slot) => createPortal(render(slot), slot.node, slot.key))}
      {/* Rendered after the sections above so the page scripts see the finished markup. */}
      {slots && <Behaviors />}
      {html.includes('data-detail-title') && <DetailDialog detail={detail} onClose={() => setDetail(null)} />}
    </>
  );
}
