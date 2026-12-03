import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { contact } from '../data/site.js';
import { submitForm } from '../cms/api.js';
import { collectFields } from '../cms/forms.jsx';

/*
 * Interactive behaviour for the converted inner pages (ported from the old
 * main.js, it-help-desk.js, area-we-serve.js, blog.js, appointment.js,
 * job-application.js and testimonial-slider.js).
 *
 * The page markup is static JSX, so each behaviour attaches delegated
 * listeners to <main> once the page has rendered, and removes them again
 * when the page changes.
 */
export default function usePageBehaviors() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const root = document.getElementById('main');
    if (!root) return undefined;
    const controller = new AbortController();
    const on = (target, type, handler, options = {}) =>
      target.addEventListener(type, handler, { ...options, signal: controller.signal });

    singleOpenDetails(root, on);
    areaFaq(root, on);
    reviewTabs(root, on);
    testimonialSliders(root, on);
    blogListing(root, on);
    blogSearchForms(root, on, navigate);
    apiForms(root, on);
    scrollToHash();

    return () => controller.abort();
  }, [pathname, navigate]);
}

/* ---------- FAQ <details>: only one open per list ---------- */
function singleOpenDetails(root, on) {
  // `toggle` doesn't bubble, so listen in the capture phase.
  on(
    root,
    'toggle',
    (event) => {
      const item = event.target;
      if (!(item instanceof HTMLDetailsElement) || !item.open) return;
      if (!item.matches('.faq-list details, details.faq-item')) return;
      const group = item.closest('.faq-list') || item.parentElement;
      group.querySelectorAll('details').forEach((other) => {
        if (other !== item && other.parentElement === item.parentElement) other.open = false;
      });
    },
    { capture: true }
  );
}

/* ---------- Area We Serve accordion (buttons, not <details>) ---------- */
function areaFaq(root, on) {
  const items = [...root.querySelectorAll('.aws-faq-item')];
  if (!items.length) return;
  const setOpen = (item, open) => {
    item.classList.toggle('is-open', open);
    item.querySelector('.aws-faq-question')?.setAttribute('aria-expanded', String(open));
  };
  if (!items.some((item) => item.classList.contains('is-open'))) setOpen(items[0], true);
  on(root, 'click', (event) => {
    const button = event.target.closest('.aws-faq-question');
    if (!button) return;
    const item = button.closest('.aws-faq-item');
    const willOpen = !item.classList.contains('is-open');
    items.forEach((other) => setOpen(other, false));
    setOpen(item, willOpen);
  });
}

/* ---------- Reviews page: location tabs ---------- */
function reviewTabs(root, on) {
  const tabs = [...root.querySelectorAll('[data-review-tab]')];
  if (!tabs.length) return;
  const panels = [...root.querySelectorAll('[data-review-panel]')];
  on(root, 'click', (event) => {
    const tab = event.target.closest('[data-review-tab]');
    if (!tab) return;
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
    });
    panels.forEach((panel) => {
      const active = panel.dataset.reviewPanel === tab.dataset.reviewTab;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });
  });
}

/* ---------- [data-testimonial-slider] (compliance page) ---------- */
function testimonialSliders(root, on) {
  root.querySelectorAll('[data-testimonial-slider]').forEach((slider) => {
    const slides = [...slider.querySelectorAll('[data-testimonial-slide]')];
    const dots = [...slider.querySelectorAll('[data-testimonial-dot]')];
    let active = 0;
    const show = (index) => {
      active = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.hidden = i !== active;
        slide.classList.toggle('is-active', i === active);
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === active);
        if (i === active) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    };
    on(slider, 'click', (event) => {
      if (event.target.closest('[data-testimonial-prev]')) show(active - 1);
      else if (event.target.closest('[data-testimonial-next]')) show(active + 1);
      else {
        const dot = event.target.closest('[data-testimonial-dot]');
        if (dot) show(dots.indexOf(dot));
      }
    });
    show(0);
  });
}

/* ---------- Blog listing: category filter, search, load more ---------- */
function blogListing(root, on) {
  const blog = root.querySelector('.sv-blog');
  const grid = blog?.querySelector('#article-grid');
  if (!grid) return;
  const $ = (selector) => blog.querySelector(selector);
  const buttons = [...blog.querySelectorAll('[data-filter]')];
  const cards = [...grid.querySelectorAll('.article-card')];
  const emptyState = $('#empty-state');
  const filterStatus = $('#filter-status');
  const viewAll = $('#view-all');
  const loadMore = $('#load-more');
  const moreCategories = $('.category-more');
  const searchInput = $('#blog-search-input');
  const searchSummary = $('#search-summary');
  const searchSummaryText = $('#search-summary-text');
  const searchClear = $('#search-clear');
  const pageSize = Number(grid.dataset.pageSize) || cards.length;

  const categoriesOf = (card) => (card.dataset.categories || card.dataset.category || '').split('|');
  const searchText = new Map(
    cards.map((card) => [
      card,
      [card.querySelector('h3')?.textContent, card.querySelector('.article-copy p')?.textContent, categoriesOf(card).join(' ')]
        .join(' ')
        .toLowerCase(),
    ])
  );

  let category = 'All Posts';
  let query = '';
  let shown = pageSize;

  const matches = (card) => {
    if (category !== 'All Posts' && !categoriesOf(card).includes(category)) return false;
    if (!query) return true;
    const text = searchText.get(card);
    return query.toLowerCase().split(/\s+/).every((word) => text.includes(word));
  };

  const syncUrl = () => {
    const url = new URL(window.location.href);
    if (category === 'All Posts') url.searchParams.delete('category');
    else url.searchParams.set('category', category);
    if (query) url.searchParams.set('q', query);
    else url.searchParams.delete('q');
    window.history.replaceState(window.history.state, '', url);
  };

  const render = (announce = true) => {
    const matching = cards.filter(matches);
    const visible = matching.slice(0, shown);
    cards.forEach((card) => {
      card.hidden = !visible.includes(card);
      card.classList.remove('is-row-end');
    });
    // Two-column layouts: an odd final card spans the row.
    if (visible.length % 2 === 1) visible[visible.length - 1].classList.add('is-row-end');
    grid.classList.toggle('is-filtered', category !== 'All Posts' || !!query);
    if (emptyState) {
      emptyState.hidden = matching.length !== 0;
      emptyState.textContent = query ? 'No articles match your search.' : 'No articles in this category yet.';
    }
    if (loadMore) loadMore.hidden = visible.length >= matching.length;
    if (searchSummary && searchSummaryText) {
      searchSummary.hidden = !query;
      const scope = category === 'All Posts' ? '' : ` in ${category}`;
      searchSummaryText.textContent = `${matching.length} ${matching.length === 1 ? 'result' : 'results'} for “${query}”${scope}`;
    }
    if (filterStatus && announce) {
      filterStatus.textContent = `${visible.length} of ${matching.length} articles shown. ${query ? `Search: ${query}. ` : ''}${category}.`;
    }
  };

  const setCategory = (next) => {
    category = buttons.some((b) => b.dataset.filter === next) ? next : 'All Posts';
    shown = pageSize;
    buttons.forEach((button) => {
      const active = button.dataset.filter === category;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (moreCategories && moreCategories.querySelector('.is-active')) moreCategories.open = true;
  };

  on(blog, 'click', (event) => {
    const filter = event.target.closest('[data-filter]');
    if (filter) {
      setCategory(filter.dataset.filter);
      render();
      syncUrl();
    } else if (viewAll && event.target.closest('#view-all')) {
      query = '';
      if (searchInput) searchInput.value = '';
      setCategory('All Posts');
      shown = cards.length;
      render();
      syncUrl();
    } else if (loadMore && event.target.closest('#load-more')) {
      const firstNew = cards.filter(matches)[shown];
      shown += pageSize;
      render();
      firstNew?.querySelector('h3 a')?.focus({ preventScroll: true });
    } else if (searchClear && event.target.closest('#search-clear')) {
      query = '';
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      shown = pageSize;
      render();
      syncUrl();
    }
  });

  const searchForm = searchInput?.form;
  if (searchForm) {
    on(searchForm, 'submit', (event) => {
      event.preventDefault();
      query = searchInput.value.trim();
      shown = pageSize;
      render();
      syncUrl();
      if (query) blog.querySelector('#latest-title')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  grid.classList.add('is-paged');
  const params = new URLSearchParams(window.location.search);
  query = (params.get('q') || '').trim();
  if (searchInput) searchInput.value = query;
  setCategory(params.get('category') || 'All Posts');
  render(false);
}

/* ---------- Search boxes on other pages submit to the blog listing ---------- */
function blogSearchForms(root, on, navigate) {
  on(root, 'submit', (event) => {
    const form = event.target;
    if (form.closest('.sv-blog #article-grid') || form.querySelector('#blog-search-input')?.closest('.sv-blog')) return;
    const action = form.getAttribute('action') || '';
    if (!/(^|\/)blog\/?$/.test(action)) return;
    event.preventDefault();
    const q = new FormData(form).get('q');
    navigate(q ? `/blog?q=${encodeURIComponent(q)}` : '/blog');
  });
}

/* ---------- Forms without a backend: prepare an email instead ---------- */
function statusMessage(status, parts) {
  status.replaceChildren(
    ...parts.map((part) => {
      if (typeof part === 'string') return document.createTextNode(part);
      const link = document.createElement('a');
      link.href = part.href;
      link.textContent = part.text;
      return link;
    })
  );
  status.hidden = false;
}

const FORM_TYPES = [
  {
    selector: '#appointment-form',
    status: '#appointment-status',
    type: 'appointment',
    sent: 'Thank you! Your appointment request has been sent. We’ll be in touch shortly to confirm a time.',
  },
  {
    selector: '#job-application-form',
    status: '#job-application-status',
    type: 'job-application',
    sent: 'Thank you! Your application has been sent. Our team will review it and contact you.',
  },
  // Forms added in the page editor: <form data-form="contact"> with a <p class="form-status"> inside.
  { selector: 'form[data-form]', status: '.form-status', type: null, sent: 'Thank you! Your message has been sent.' },
];

function apiForms(root, on) {
  FORM_TYPES.forEach((config) => {
    root.querySelectorAll(config.selector).forEach((form) => {
      const type = config.type || form.dataset.form;
      let status = config.status.startsWith('#') ? root.querySelector(config.status) : form.querySelector(config.status);
      if (!status) {
        status = document.createElement('p');
        status.className = 'form-status';
        status.setAttribute('role', 'status');
        status.hidden = true;
        form.append(status);
      }
      if (!form.querySelector('input[name="website"]')) {
        const trap = document.createElement('div');
        trap.className = 'form-honeypot';
        trap.setAttribute('aria-hidden', 'true');
        trap.innerHTML = '<label>Website <input type="text" name="website" tabindex="-1" autocomplete="off"></label>';
        form.prepend(trap);
      }
      const button = form.querySelector('[type="submit"]');

      on(form, 'submit', async (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const label = button && button.innerHTML;
        if (button) {
          button.disabled = true;
          button.textContent = 'Sending…';
        }
        try {
          await submitForm(type, collectFields(form), { website: form.elements.namedItem('website')?.value || '' });
          form.reset();
          status.classList.remove('is-error');
          statusMessage(status, [config.sent]);
        } catch (error) {
          status.classList.add('is-error');
          statusMessage(status, [
            `Sorry, we couldn’t send this (${error.message}). Please try again, or call `,
            { href: contact.phoneHref, text: contact.phoneDisplay },
            '.',
          ]);
        } finally {
          if (button) {
            button.disabled = false;
            button.innerHTML = label;
          }
        }
        status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        if (status.tabIndex >= 0 || status.hasAttribute('tabindex')) status.focus();
      });
      on(form, 'input', () => {
        status.hidden = true;
      });
    });
  });
}

/* ---------- Deep links such as /cybersecurity#faq ---------- */
function scrollToHash() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (!id) return;
  requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
}
