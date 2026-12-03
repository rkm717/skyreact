import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAdmin } from '../AdminApp.jsx';
import VisualEditor from '../VisualEditor.jsx';
import { MediaField, MediaPicker } from '../MediaPicker.jsx';
import { ErrorNote, Field, Loading, PageHeader, StatusBadge, useUnsavedWarning } from '../ui.jsx';

const BASE = import.meta.env.BASE_URL;
const BLOG_CSS = ['style.css', 'blog.css', 'locations.css', 'site-consistency.css', 'blog-system.css'];

const blankPost = () => ({
  id: null,
  title: '',
  slug: '',
  metaTitle: '',
  metaDescription: '',
  excerpt: '',
  content: '<p>Start writing your article here.</p>',
  image: '',
  imageAlt: '',
  imageWidth: null,
  imageHeight: null,
  cardImage: '',
  categories: [],
  related: [],
  readTime: '',
  canonicalUrl: '',
  shareImage: '',
  isFeatured: false,
  status: 'draft',
  publishedAt: new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16),
});

const TOOLS = [
  ['formatBlock', '<p>', 'Paragraph', '¶'],
  ['formatBlock', '<h2>', 'Section heading (shows in “On This Page”)', 'H2'],
  ['formatBlock', '<h3>', 'Sub-heading', 'H3'],
  ['formatBlock', '<h4>', 'Small heading', 'H4'],
  ['bold', null, 'Bold', 'B'],
  ['italic', null, 'Italic', 'I'],
  ['insertUnorderedList', null, 'Bulleted list', '• List'],
  ['insertOrderedList', null, 'Numbered list', '1. List'],
  ['formatBlock', '<blockquote>', 'Quote', '❝'],
  ['link', null, 'Add or change a link', 'Link'],
  ['unlink', null, 'Remove link', 'Unlink'],
  ['image', null, 'Insert an image', 'Image'],
  ['removeFormat', null, 'Clear formatting', 'Clear'],
  ['undo', null, 'Undo', '↶'],
  ['redo', null, 'Redo', '↷'],
];

export default function PostEditor() {
  const { id } = useParams();
  const isNew = id === 'new';
  const navigate = useNavigate();
  const { call, notify } = useAdmin();
  const editor = useRef(null);
  const [post, setPost] = useState(isNew ? blankPost() : null);
  const [content, setContent] = useState(isNew ? blankPost().content : '');
  const [allPosts, setAllPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tab, setTab] = useState('write');
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [picker, setPicker] = useState(false);
  const [error, setError] = useState(null);
  useUnsavedWarning(dirty);

  useEffect(() => {
    call('/posts')
      .then((data) => {
        setAllPosts(data.posts);
        setCategories(data.categories);
      })
      .catch(() => {});
    if (isNew) return;
    call(`/posts/${id}`)
      .then(({ post: p }) => {
        setPost(p);
        setContent(p.content);
        setDirty(false);
      })
      .catch(setError);
  }, [id, isNew, call]);

  const update = (patch) => {
    setPost((p) => ({ ...p, ...patch }));
    setDirty(true);
  };

  const currentContent = () => (tab === 'write' && editor.current ? editor.current.getHtml() : content);
  const switchTab = (next) => {
    if (next === tab) return;
    if (tab === 'write' && editor.current) setContent(editor.current.getHtml());
    setTab(next);
  };

  const tool = ([command, value]) => {
    const ed = editor.current;
    if (!ed) return;
    if (command === 'image') return setPicker(true);
    if (command === 'link') {
      const current = ed.currentLink();
      const url = window.prompt('Link address (a page like /cybersecurity, or a full https:// link):', current ? current.getAttribute('href') : 'https://');
      if (!url) return;
      const href = url.startsWith('/') && !url.startsWith('//') ? `${BASE}${url.slice(1)}` : url;
      return ed.exec('createLink', href);
    }
    ed.exec(command, value);
  };

  const save = async (status = post.status) => {
    setBusy(true);
    try {
      const body = { ...post, content: currentContent(), status };
      const { post: saved } = isNew ? await call('/posts', { method: 'POST', body }) : await call(`/posts/${post.id}`, { method: 'PUT', body });
      setPost(saved);
      setContent(saved.content);
      setDirty(false);
      notify(status === 'published' ? 'Post saved and published' : 'Draft saved');
      if (isNew) navigate(`/admin/posts/${saved.id}`, { replace: true });
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!window.confirm(`Delete “${post.title}”? This cannot be undone.`)) return;
    try {
      await call(`/posts/${post.id}`, { method: 'DELETE' });
      notify('Post deleted');
      navigate('/admin/posts');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  if (error) return <ErrorNote error={error} />;
  if (!post) return <Loading />;

  const others = allPosts.filter((p) => p.id !== post.id);

  return (
    <div className="admin-editor">
      <PageHeader title={isNew ? 'New blog post' : post.title || 'Untitled'} subtitle={<StatusBadge status={post.status} />}>
        <Link className="admin-btn admin-btn-ghost" to="/admin/posts">
          ← All posts
        </Link>
        {!isNew && post.status === 'published' && (
          <a className="admin-btn admin-btn-ghost" href={`${BASE}blog/${post.slug}`} target="_blank" rel="noopener noreferrer">
            View ↗
          </a>
        )}
        <button className="admin-btn" type="button" disabled={busy} onClick={() => save('draft')}>
          {post.status === 'published' ? 'Unpublish (draft)' : 'Save draft'}
        </button>
        <button className="admin-btn admin-btn-primary" type="button" disabled={busy} onClick={() => save('published')}>
          {busy ? 'Saving…' : post.status === 'published' ? (dirty ? 'Save changes' : 'Saved') : 'Publish'}
        </button>
      </PageHeader>

      <div className="admin-post-layout">
        <div className="admin-post-main">
          <div className="admin-card">
            <Field label="Title" wide>
              <input className="admin-input admin-input-large" value={post.title} onChange={(e) => update({ title: e.target.value })} placeholder="Article title" />
            </Field>
          </div>
          <div className="admin-tabs" role="tablist">
            {[
              ['write', 'Write'],
              ['html', 'HTML'],
            ].map(([key, label]) => (
              <button key={key} type="button" role="tab" aria-selected={tab === key} className={`admin-tab${tab === key ? ' is-active' : ''}`} onClick={() => switchTab(key)}>
                {label}
              </button>
            ))}
          </div>
          {tab === 'write' && (
            <>
              <div className="admin-rte-toolbar" role="toolbar" aria-label="Formatting">
                {TOOLS.map((t) => (
                  <button key={t[2]} type="button" title={t[2]} onMouseDown={(e) => e.preventDefault()} onClick={() => tool(t)}>
                    {t[3]}
                  </button>
                ))}
              </div>
              <VisualEditor ref={editor} mode="article" html={content} css={BLOG_CSS} bodyClass="site-consistency blog-post-page" onDirty={() => setDirty(true)} />
              <MediaPicker
                open={picker}
                onClose={() => setPicker(false)}
                onPick={(item) => {
                  setPicker(false);
                  editor.current.insertImage(item);
                }}
              />
            </>
          )}
          {tab === 'html' && (
            <textarea
              className="admin-input admin-code"
              spellCheck="false"
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                setDirty(true);
              }}
            />
          )}
        </div>

        <aside className="admin-post-side">
          <div className="admin-card">
            <h2>Publishing</h2>
            <Field label="Publish date">
              <input className="admin-input" type="datetime-local" value={post.publishedAt} onChange={(e) => update({ publishedAt: e.target.value })} />
            </Field>
            <Field label="Web address" hint={`${BASE}blog/${post.slug || 'generated-from-title'}`}>
              <input className="admin-input" value={post.slug} placeholder="generated from the title" onChange={(e) => update({ slug: e.target.value })} />
            </Field>
            <label className="admin-check">
              <input type="checkbox" checked={post.isFeatured} onChange={(e) => update({ isFeatured: e.target.checked })} /> Featured (kept out of the blog grid; link it from the blog page hero)
            </label>
          </div>

          <div className="admin-card">
            <h2>Categories</h2>
            <CategoryInput value={post.categories} options={categories} onChange={(categories) => update({ categories })} />
            <p className="admin-hint">The first category is shown on cards and in the breadcrumb.</p>
          </div>

          <div className="admin-card">
            <h2>Images</h2>
            <div className="admin-field">
              <span>Article image (top of the article)</span>
              <MediaField
                value={post.image}
                onChange={(image) => update({ image })}
                onPickItem={(item) => update({ image: `%UPLOADS%/${item.path}`, imageWidth: item.width, imageHeight: item.height, imageAlt: post.imageAlt || item.alt })}
              />
            </div>
            <Field label="Article image description (alt text)">
              <input className="admin-input" value={post.imageAlt} onChange={(e) => update({ imageAlt: e.target.value })} />
            </Field>
            <div className="admin-field">
              <span>Card image (blog list, related & recent posts)</span>
              <MediaField value={post.cardImage} onChange={(cardImage) => update({ cardImage })} />
              <small className="admin-hint">Leave empty to use the article image.</small>
            </div>
          </div>

          <div className="admin-card">
            <h2>Summary & search</h2>
            <Field label="Excerpt (on cards)" hint="Leave empty to use the start of the article.">
              <textarea className="admin-input" rows={3} value={post.excerpt} onChange={(e) => update({ excerpt: e.target.value })} />
            </Field>
            <Field label="Browser title" hint="Leave empty to use the post title.">
              <input className="admin-input" value={post.metaTitle} onChange={(e) => update({ metaTitle: e.target.value })} />
            </Field>
            <Field label="Search description" hint={`${post.metaDescription.length} characters (aim for 120–160).`}>
              <textarea className="admin-input" rows={3} value={post.metaDescription} onChange={(e) => update({ metaDescription: e.target.value })} />
            </Field>
            <Field label="Reading time" hint="Leave empty to calculate it.">
              <input className="admin-input" value={post.readTime} placeholder="e.g. 4 min read" onChange={(e) => update({ readTime: e.target.value })} />
            </Field>
          </div>

          <div className="admin-card">
            <h2>Related articles</h2>
            <p className="admin-hint">Up to three. Empty slots are filled with posts from the same category.</p>
            {[0, 1, 2].map((i) => (
              <select
                key={i}
                className="admin-input admin-related"
                value={post.related[i] || ''}
                onChange={(e) => {
                  const next = [...post.related];
                  next[i] = e.target.value;
                  update({ related: next.filter(Boolean) });
                }}
              >
                <option value="">Automatic</option>
                {others.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.title}
                  </option>
                ))}
              </select>
            ))}
          </div>

          {!isNew && (
            <button className="admin-btn admin-btn-danger admin-btn-block" type="button" onClick={remove}>
              Delete post
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}

function CategoryInput({ value, options, onChange }) {
  const [text, setText] = useState('');
  const add = (name) => {
    const clean = name.trim();
    if (clean && !value.includes(clean)) onChange([...value, clean]);
    setText('');
  };
  return (
    <div className="admin-tags">
      <div className="admin-tag-list">
        {value.map((c, i) => (
          <span key={c} className="admin-tag">
            {i > 0 && (
              <button type="button" title="Make main category" onClick={() => onChange([c, ...value.filter((x) => x !== c)])}>
                ↑
              </button>
            )}
            {c}
            <button type="button" aria-label={`Remove ${c}`} onClick={() => onChange(value.filter((x) => x !== c))}>
              ✕
            </button>
          </span>
        ))}
      </div>
      <input
        className="admin-input"
        list="admin-category-options"
        value={text}
        placeholder="Add a category and press Enter"
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            add(text);
          }
        }}
        onBlur={() => text && add(text)}
      />
      <datalist id="admin-category-options">
        {options.filter((o) => !value.includes(o)).map((o) => (
          <option key={o} value={o} />
        ))}
      </datalist>
    </div>
  );
}
