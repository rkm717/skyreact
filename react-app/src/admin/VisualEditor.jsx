import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { MediaPicker } from './MediaPicker.jsx';
import { previewUrl, toStoredHtml } from './ui.jsx';
import { API_URL } from '../cms/api.js';

const BASE = import.meta.env.BASE_URL;
const cssUrl = (file) => `${window.location.origin}${BASE}css/${file}`;

// Text-bearing elements that can be edited in place (when they contain no layout blocks).
const TEXT_TAGS = 'h1,h2,h3,h4,h5,h6,p,li,blockquote,figcaption,summary,dt,dd,td,th,label,a,button,span,strong,em,small,time,legend,cite,address';
const BLOCKS = 'div,section,article,aside,header,footer,nav,ul,ol,p,h1,h2,h3,h4,h5,h6,figure,img,table,form,input,select,textarea,iframe,video,details,blockquote,li';

const COMPONENT_NAMES = {
  consultation: 'Consultation form (edit in Site content → Consultation Form)',
  testimonials: 'Testimonial slider (quotes: Site content → Testimonials; click to edit this heading)',
  'city-slider': 'Location photo slider (edit in Site content → Home Slider)',
  'blog-cards': 'Blog article cards (from Blog Posts)',
  'blog-categories': 'Blog category buttons (from Blog Posts / Blog Settings)',
};

const EDITOR_CSS = `
  [contenteditable="true"] { outline: 1px dashed transparent; outline-offset: 2px; cursor: text; transition: outline-color .15s; }
  [contenteditable="true"]:hover { outline-color: rgba(52,184,236,.75); }
  [contenteditable="true"]:focus { outline: 2px solid #34b8ec; }
  main img { cursor: pointer; }
  main img:hover { outline: 3px solid rgba(52,184,236,.85); outline-offset: -3px; }
  .cms-editor-selected { outline: 3px solid #f59e0b !important; outline-offset: 2px; }
  .cms-placeholder-box { display:block; margin: 24px auto; max-width: 1180px; padding: 28px 20px; border: 2px dashed #94a3b8; border-radius: 12px;
    background: repeating-linear-gradient(45deg,#f8fafc,#f8fafc 12px,#eef2f6 12px,#eef2f6 24px); color:#334155; font: 600 15px/1.5 Arial, sans-serif; text-align:center; cursor: pointer; }
  [data-component="blog-cards"] .cms-placeholder-box, [data-component="blog-categories"] .cms-placeholder-box { grid-column: 1 / -1; margin: 0; }
  html { scroll-behavior: auto !important; }
`;

/**
 * Edits page HTML in place, styled like the live site.
 * mode "page": text blocks are editable, layout is protected; mode "article": the whole body
 * is one rich-text area (blog posts).
 * Ref API: getHtml() returns the stored HTML; exec(command, value) runs an editing command.
 */
const VisualEditor = forwardRef(function VisualEditor({ html, css = [], bodyClass = '', mainClass = '', mode = 'page', width = '100%', onDirty }, ref) {
  const frame = useRef(null);
  const [selected, setSelected] = useState(null); // { kind: 'image'|'link'|'component', el }
  const [picker, setPicker] = useState(false);
  const [, force] = useState(0);
  const onDirtyRef = useRef(onDirty);
  onDirtyRef.current = onDirty;

  const doc = () => frame.current && frame.current.contentDocument;
  const root = () => doc() && doc().querySelector(mode === 'article' ? '.post-body' : '#main');

  const select = useCallback((next) => {
    const d = doc();
    if (!d) return;
    d.querySelectorAll('.cms-editor-selected').forEach((el) => el.classList.remove('cms-editor-selected'));
    if (next && next.kind !== 'link') next.el.classList.add('cms-editor-selected');
    setSelected(next);
  }, []);

  const markDirty = () => onDirtyRef.current && onDirtyRef.current();

  // Build the document whenever the HTML given from outside changes.
  useEffect(() => {
    const iframe = frame.current;
    const links = [...css, 'responsive.css'].map((f) => `<link rel="stylesheet" href="${cssUrl(f)}">`).join('');
    const content = previewUrl(html || '');
    const body =
      mode === 'article'
        ? `<main id="main"><div class="sv-blog sv-post"><article class="post-article" style="max-width:780px;margin:32px auto;padding:0 20px"><div class="post-body" contenteditable="true">${content || '<p><br></p>'}</div></article></div></main>`
        : `<main id="main" class="${mainClass}">${content}</main>`;
    iframe.srcdoc = `<!doctype html><html><head><meta charset="utf-8">${links}<style>${EDITOR_CSS}</style></head><body class="${bodyClass}">${body}</body></html>`;
    setSelected(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [html, mode, bodyClass, mainClass, css.join('|')]);

  const onLoad = () => {
    const d = doc();
    const main = root();
    if (!d || !main) return;

    if (mode === 'page') {
      main.querySelectorAll(TEXT_TAGS).forEach((el) => {
        if (el.closest('[contenteditable="true"]') || el.closest('[data-component]')) return;
        if (el.querySelector(BLOCKS)) return;
        if (!el.textContent.trim()) return;
        el.setAttribute('contenteditable', 'true');
        el.setAttribute('spellcheck', 'true');
      });
      main.querySelectorAll('[data-component]').forEach((el) => {
        const box = d.createElement('div');
        box.className = 'cms-placeholder-box';
        box.setAttribute('data-cms-preview', '');
        box.textContent = `⧉ ${COMPONENT_NAMES[el.dataset.component] || el.dataset.component}`;
        el.prepend(box);
      });
    }

    // Keep the editor from navigating or submitting.
    d.addEventListener('click', (event) => {
      const target = event.target;
      const img = target.closest('img');
      const component = target.closest('[data-component]');
      const link = target.closest('a');
      if (link || target.closest('form') || target.closest('button')) event.preventDefault();
      if (img && main.contains(img)) return select({ kind: 'image', el: img });
      if (component && mode === 'page') return select({ kind: 'component', el: component });
      if (link && main.contains(link)) return select({ kind: 'link', el: link });
      select(null);
    });
    d.addEventListener('submit', (event) => event.preventDefault(), true);
    d.addEventListener('keydown', (event) => {
      // Enter inside a single-line element would split it into broken markup: add a line break instead.
      if (mode === 'page' && event.key === 'Enter' && event.target.closest && event.target.closest('[contenteditable="true"]')) {
        const block = event.target.closest('[contenteditable="true"]');
        if (!/^(P|LI|BLOCKQUOTE|DD|TD)$/.test(block.tagName)) {
          event.preventDefault();
          d.execCommand('insertLineBreak');
        }
      }
    });
    // Paste as plain text so styles from other documents don't come along.
    d.addEventListener('paste', (event) => {
      if (!event.clipboardData) return;
      const text = event.clipboardData.getData('text/plain');
      if (mode === 'article' && event.clipboardData.getData('text/html')) {
        event.preventDefault();
        d.execCommand('insertText', false, text);
        return;
      }
      event.preventDefault();
      d.execCommand('insertText', false, text);
    });
    new MutationObserver(markDirty).observe(main, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['src', 'alt', 'href', 'data-eyebrow', 'data-title', 'data-subtitle'] });
  };

  useImperativeHandle(ref, () => ({
    getHtml() {
      const main = root();
      if (!main) return html;
      const copy = main.cloneNode(true);
      copy.querySelectorAll('[data-cms-preview]').forEach((el) => el.remove());
      copy.querySelectorAll('.cms-editor-selected').forEach((el) => el.classList.remove('cms-editor-selected'));
      copy.querySelectorAll('[class=""]').forEach((el) => el.removeAttribute('class'));
      if (mode === 'page') {
        copy.querySelectorAll('[contenteditable]').forEach((el) => {
          el.removeAttribute('contenteditable');
          el.removeAttribute('spellcheck');
        });
      }
      return toStoredHtml(copy.innerHTML.trim());
    },
    exec(command, value) {
      const d = doc();
      if (!d) return;
      root().focus();
      d.execCommand(command, false, value);
      markDirty();
    },
    insertImage(item) {
      const d = doc();
      const body = root();
      body.focus();
      const src = `${API_URL}${item.url}`;
      d.execCommand('insertHTML', false, `<figure><img src="${src}" alt="${(item.alt || '').replace(/"/g, '&quot;')}" width="${item.width || ''}" height="${item.height || ''}" loading="lazy"></figure><p><br></p>`);
      markDirty();
    },
    currentLink() {
      const d = doc();
      const sel = d && d.getSelection();
      const node = sel && sel.anchorNode;
      const el = node && (node.nodeType === 1 ? node : node.parentElement);
      return el && el.closest('a');
    },
  }));

  const setAttr = (name, value) => {
    selected.el.setAttribute(name, value);
    markDirty();
    force((n) => n + 1);
  };

  return (
    <div className="admin-visual">
      <div className="admin-visual-frame" style={{ maxWidth: width }}>
        <iframe ref={frame} title="Page editor" onLoad={onLoad} sandbox="allow-same-origin" />
      </div>
      {selected && (
        <aside className="admin-visual-panel">
          {selected.kind === 'image' && (
            <>
              <h3>Image</h3>
              <img className="admin-visual-preview" src={selected.el.getAttribute('src')} alt="" />
              <button className="admin-btn admin-btn-primary admin-btn-block" type="button" onClick={() => setPicker(true)}>
                Replace image…
              </button>
              <label className="admin-field">
                <span>Description (alt text)</span>
                <input className="admin-input" value={selected.el.getAttribute('alt') || ''} onChange={(e) => setAttr('alt', e.target.value)} />
                <small className="admin-hint">Describes the image for screen readers and search engines. Leave empty for decorative images.</small>
              </label>
              {selected.el.closest('a') && <LinkFields link={selected.el.closest('a')} onChange={markDirty} />}
            </>
          )}
          {selected.kind === 'link' && (
            <>
              <h3>Link</h3>
              <p className="admin-hint">Click the link text to change the words; set where it goes here.</p>
              <LinkFields link={selected.el} onChange={markDirty} />
            </>
          )}
          {selected.kind === 'component' && (
            <>
              <h3>Section</h3>
              <p>{COMPONENT_NAMES[selected.el.dataset.component]}</p>
              {selected.el.dataset.component === 'testimonials' && (
                <>
                  {['eyebrow', 'title', 'subtitle'].map((key) => (
                    <label className="admin-field" key={key}>
                      <span>{{ eyebrow: 'Small heading', title: 'Heading', subtitle: 'Text under the heading' }[key]}</span>
                      <input className="admin-input" value={selected.el.getAttribute(`data-${key}`) || ''} onChange={(e) => setAttr(`data-${key}`, e.target.value)} />
                    </label>
                  ))}
                  <small className="admin-hint">Leave empty to use the default heading from Site content → Testimonials.</small>
                </>
              )}
            </>
          )}
          <button className="admin-btn admin-btn-ghost admin-btn-block" type="button" onClick={() => select(null)}>
            Close
          </button>
          <MediaPicker
            open={picker}
            onClose={() => setPicker(false)}
            onPick={(item) => {
              const img = selected.el;
              img.setAttribute('src', `${API_URL}${item.url}`);
              if (item.alt) img.setAttribute('alt', item.alt);
              if (img.hasAttribute('width') && item.width) img.setAttribute('width', item.width);
              if (img.hasAttribute('height') && item.height) img.setAttribute('height', item.height);
              setPicker(false);
              markDirty();
              force((n) => n + 1);
            }}
          />
        </aside>
      )}
    </div>
  );
});

function LinkFields({ link, onChange }) {
  const [, force] = useState(0);
  const href = link.getAttribute('href') || '';
  const shown = href.startsWith(BASE) ? `/${href.slice(BASE.length)}` : href;
  return (
    <>
      <label className="admin-field">
        <span>Link goes to</span>
        <input
          className="admin-input"
          value={shown}
          onChange={(e) => {
            const v = e.target.value.trim();
            link.setAttribute('href', v.startsWith('/') && !v.startsWith('//') ? `${BASE}${v.slice(1)}` : v);
            onChange();
            force((n) => n + 1);
          }}
        />
        <small className="admin-hint">A page address like /appointment, a full https:// link, tel:+1… or mailto:…</small>
      </label>
      <label className="admin-check">
        <input
          type="checkbox"
          checked={link.getAttribute('target') === '_blank'}
          onChange={(e) => {
            if (e.target.checked) {
              link.setAttribute('target', '_blank');
              link.setAttribute('rel', 'noopener noreferrer');
            } else {
              link.removeAttribute('target');
              link.removeAttribute('rel');
            }
            onChange();
            force((n) => n + 1);
          }}
        />
        Open in a new tab
      </label>
    </>
  );
}

export default VisualEditor;
