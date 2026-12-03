import { Fragment } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../../components/common/Icon.jsx';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';
import { FormStatus, Honeypot, useApiForm } from '../../cms/forms.jsx';
import { asset, publicUrl } from '../../utils/asset.js';

const BASE = import.meta.env.BASE_URL;
const defaultCta = {
  titleLines: ['A Stronger Future', 'Starts with the Right Partner'],
  text: 'Let’s talk about how SkyView Technology can help you move forward with\nconfidence.',
  buttonLabel: 'Contact Us Today',
  buttonLink: '/appointment',
};
const categoryLink = (category) => `/blog?category=${encodeURIComponent(category)}`;

/**
 * One blog article, laid out like html/blog/blog-detail.html:
 * hero, left rail (contents + categories), article, right sidebar, related articles, CTA.
 */
export default function BlogPostPage({ data }) {
  const { post, prev, next, related, recent, categoryCloud, railCategories, helpCopy } = data;
  const author = data.author || { name: 'SkyView Technology', bio: '', photo: '' };
  const layout = data.layout || {};
  const cta = layout.cta || defaultCta;
  const navigate = useNavigate();

  // Links inside the article body are plain HTML: route internal ones through the router.
  const onBodyClick = (event) => {
    const link = event.target.closest('a[href]');
    if (!link || link.target || event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const href = link.getAttribute('href');
    if (!href.startsWith(BASE)) return;
    event.preventDefault();
    navigate(`/${href.slice(BASE.length)}`);
  };

  const shareUrl = encodeURIComponent(post.canonical);
  const shareTitle = encodeURIComponent(post.title);
  const shareLinks = [
    { icon: 'f', label: 'Facebook', href: `https://www.facebook.com/sharer.php?u=${shareUrl}` },
    { icon: 'X', label: 'X', srLabel: ' (Twitter)', href: `https://twitter.com/share?url=${shareUrl}&text=${shareTitle}` },
    { icon: 'in', label: 'LinkedIn', href: `https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}` },
    {
      icon: 'P',
      label: 'Pinterest',
      href: `https://www.pinterest.com/pin/create/link/?url=${shareUrl}&media=${encodeURIComponent(post.shareImage)}&description=${shareTitle}`,
    },
  ];

  return (
    <>
      <div className="sv-blog sv-post">
        <section className="blog-hero post-hero" aria-labelledby="post-title">
          <div className="reference-crop hero-photo" aria-hidden="true">
            <img src={layout.heroImage || asset('images/webp/blogbanner.webp')} alt="" />
          </div>
          <div className="hero-shade" />
          <div className="blog-container hero-content">
            <nav className="post-breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/blog">Blog</Link>
                </li>
                {post.categories[0] && (
                  <li>
                    <Link to={categoryLink(post.categories[0])}>{post.categories[0]}</Link>
                  </li>
                )}
              </ol>
            </nav>
            <p className="eyebrow post-categories">
              {post.categories.map((category, index) => (
                <Fragment key={category}>
                  {index > 0 && <span aria-hidden="true">, </span>}
                  <Link to={categoryLink(category)}>{category}</Link>
                </Fragment>
              ))}
            </p>
            <h1 id="post-title">{post.title}</h1>
            <p className="post-meta">
              <time dateTime={post.datetime}>{post.dateText}</time>
              <span className="post-meta-sep" aria-hidden="true">•</span>
              <span>
                By <a href="#post-author">{author.name}</a>
              </span>
              <span className="post-meta-sep" aria-hidden="true">•</span>
              <span>{post.readTime}</span>
            </p>
          </div>
        </section>

        <div className="blog-container post-layout">
          <aside className="post-rail" aria-label="Article and blog navigation">
            <Link className="rail-back" to="/blog">
              <span aria-hidden="true">←</span> All Articles
            </Link>
            {post.toc.length > 0 && (
              <nav className="rail-section rail-toc" aria-labelledby="rail-toc-title">
                <h2 className="rail-title" id="rail-toc-title">
                  On This Page
                </h2>
                <ol>
                  {post.toc.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>{item.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <nav className="rail-section" aria-labelledby="rail-categories-title">
              <h2 className="rail-title" id="rail-categories-title">
                Browse by Category
              </h2>
              <div className="category-list">
                {railCategories.map((category) => {
                  const active = category === post.railCategory;
                  return (
                    <Link
                      key={category}
                      className={`category${active ? ' is-active' : ''}`}
                      to={category === 'All Posts' ? '/blog' : categoryLink(category)}
                      aria-current={active ? 'true' : undefined}
                    >
                      {category}
                      {active && <span aria-hidden="true"> ›</span>}
                    </Link>
                  );
                })}
              </div>
            </nav>
          </aside>

          <article className="post-article" aria-labelledby="post-title">
            {post.figure && (
              <figure className="reference-crop post-figure">
                <img
                  src={post.figure.src}
                  alt={post.figure.alt}
                  width={post.figure.width}
                  height={post.figure.height}
                />
              </figure>
            )}
            {/* Article text from the original pages (site-owned content). */}
            {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
            <div className="post-body" onClick={onBodyClick} dangerouslySetInnerHTML={{ __html: post.html }} />

            <section className="post-author" id="post-author" aria-labelledby="post-author-name">
              {author.photo && <img className="post-author-photo" src={author.photo} alt={author.name} width="417" height="500" loading="lazy" />}
              <div className="post-author-copy">
                <p className="post-author-label">About the Author</p>
                <h2 className="post-author-name" id="post-author-name">
                  {author.name}
                </h2>
                <p className="post-author-bio">{author.bio}</p>
                {author.linkedin && (
                  <a className="text-link" href={author.linkedin} target="_blank" rel="noopener noreferrer">
                    View {author.name.split(' ')[0]}'s LinkedIn<span className="sr-only"> (opens in new tab)</span> <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            </section>

            <nav className="post-pagination" aria-label="Previous and next posts">
              {prev && (
                <Link className="post-nav post-nav-previous" to={`/blog/${prev.slug}`} rel="prev">
                  <span className="post-nav-label">
                    <span aria-hidden="true">←</span> Previous Post
                  </span>
                  <span className="post-nav-title">{prev.title}</span>
                </Link>
              )}
              {next && (
                <Link className="post-nav post-nav-next" to={`/blog/${next.slug}`} rel="next">
                  <span className="post-nav-label">
                    Next Post <span aria-hidden="true">→</span>
                  </span>
                  <span className="post-nav-title">{next.title}</span>
                </Link>
              )}
            </nav>
          </article>

          <aside className="post-sidebar" aria-label="Blog sidebar">
            <section className="sidebar-widget sidebar-search" aria-labelledby="sidebar-search-title">
              <h2 className="sidebar-title" id="sidebar-search-title">
                Search the Blog
              </h2>
              {/* Submitted through the router by usePageBehaviors (blogSearchForms). */}
              <form className="blog-search" action={publicUrl('blog')} method="get" role="search">
                <label className="sr-only" htmlFor="sidebar-search-input">
                  Search articles
                </label>
                <input id="sidebar-search-input" type="search" name="q" placeholder="Search articles…" autoComplete="off" required />
                <button type="submit" aria-label="Search">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                  </svg>
                </button>
              </form>
            </section>

            <section className="sidebar-widget sidebar-share" aria-labelledby="sidebar-share-title">
              <h2 className="sidebar-title" id="sidebar-share-title">
                Share This Article
              </h2>
              <ul className="share-list">
                {shareLinks.map((share) => (
                  <li key={share.label}>
                    <a className="share-link" href={share.href} target="_blank" rel="noopener noreferrer">
                      <span className="share-icon" aria-hidden="true">
                        {share.icon}
                      </span>
                      {share.label}
                      <span className="sr-only">{share.srLabel || ''} (opens in new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <section className="sidebar-widget sidebar-recent" aria-labelledby="sidebar-recent-title">
              <h2 className="sidebar-title" id="sidebar-recent-title">
                Recent Posts
              </h2>
              <ul className="recent-list">
                {recent.map((item) => (
                  <li key={item.slug}>
                    <Link className="recent-post" to={`/blog/${item.slug}`}>
                      <span className="reference-crop recent-thumb">
                        <img src={item.image} alt="" loading="lazy" />
                      </span>
                      <span className="recent-copy">
                        <span className="recent-title">{item.title}</span>
                        <time dateTime={item.datetime}>{item.shortDate}</time>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <HelpWidget copy={helpCopy} />

            <section className="sidebar-widget sidebar-categories" aria-labelledby="sidebar-categories-title">
              <h2 className="sidebar-title" id="sidebar-categories-title">
                Categories
              </h2>
              <ul className="category-cloud">
                {categoryCloud.map(({ label, count }) => (
                  <li key={label}>
                    <Link
                      className={`category-chip${post.categories.includes(label) ? ' is-current' : ''}`}
                      to={categoryLink(label)}
                    >
                      {label}{' '}
                      <span className="category-count">
                        <span className="sr-only">, </span>
                        {count}
                        <span className="sr-only"> posts</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="blog-container latest-articles related-articles" aria-labelledby="related-title">
            <div className="latest-heading">
              <div>
                <p className="eyebrow">Keep Reading</p>
                <h2 id="related-title">Related Articles</h2>
              </div>
              <Link className="view-all" to="/blog">
                View All Posts <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="article-grid">
              {related.map((card, index) => (
                <article
                  key={card.slug}
                  className={`article-card${index === related.length - 1 ? ' is-row-end' : ''}`}
                  data-category={card.category}
                  data-categories={card.categories.join('|')}
                >
                  <Link className="reference-crop article-image" to={`/blog/${card.slug}`} tabIndex="-1" aria-hidden="true">
                    <img src={card.image} alt="" loading="lazy" />
                  </Link>
                  <div className="article-copy">
                    <div className="article-meta">
                      <span>{card.category}</span>
                      <time dateTime={card.datetime}>{card.dateText}</time>
                    </div>
                    <h3>
                      <Link to={`/blog/${card.slug}`}>{card.title}</Link>
                    </h3>
                    <p>{card.excerpt}</p>
                    <Link className="text-link" to={`/blog/${card.slug}`}>
                      Read More<span className="sr-only">: {card.title}</span> <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="mountain-cta" aria-labelledby="cta-title">
          <div
            className="reference-crop mountain-photo"
            role="img"
            aria-label="A hiker overlooking a sweeping mountain range. Stronger Together."
          >
            <img src={cta.image || asset('images/webp/reference.webp')} alt="" loading="lazy" />
          </div>
          <div className="mountain-shade" />
          <div className="blog-container mountain-content">
            <h2 id="cta-title">
              {cta.titleLines.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </h2>
            <p>
              {/* A line break in the text becomes a desktop-only break, as in the original design. */}
              {cta.text.split('\n').map((part, i) => (
                <Fragment key={part}>
                  {i > 0 && <br className="desktop-break" />}
                  {i > 0 ? ' ' : ''}
                  {part}
                </Fragment>
              ))}
            </p>
            <Link className="pill-button" to={cta.buttonLink}>
              {cta.buttonLabel} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>

      <ConsultationSection />
    </>
  );
}

/** "How Can We Help?" sidebar form: stored and emailed by the backend like the main consultation form. */
function HelpWidget({ copy = [] }) {
  const [status, submit, resetStatus] = useApiForm('consultation', {
    validate: (form) =>
      ['name', 'company'].forEach((name) => {
        const field = form.elements.namedItem(name);
        field.setCustomValidity(field.value.trim() ? '' : 'Please complete this field.');
      }),
  });

  const reset = (event) => {
    event.target.setCustomValidity('');
    if (status.state !== 'sending') resetStatus();
  };

  return (
    <section className="sidebar-widget sidebar-help" aria-labelledby="sidebar-help-title">
      <h2 className="sidebar-title" id="sidebar-help-title">
        How Can We Help?
      </h2>
      {copy.map((text) => (
        <p key={text}>{text}</p>
      ))}
      <form className="sidebar-help-form" onSubmit={submit} onInput={reset}>
        <Honeypot />
        <div className="form-fields">
          <div className="form-field">
            <label htmlFor="help-name">
              Full Name<span aria-hidden="true">*</span>
            </label>
            <input id="help-name" name="name" type="text" placeholder="Jane Doe" autoComplete="name" maxLength={120} required />
          </div>
          <div className="form-field">
            <label htmlFor="help-email">
              Work Email<span aria-hidden="true">*</span>
            </label>
            <input id="help-email" name="email" type="email" placeholder="jane@company.com" autoComplete="email" maxLength={254} required />
          </div>
          <div className="form-field">
            <label htmlFor="help-company">
              Company<span aria-hidden="true">*</span>
            </label>
            <input id="help-company" name="company" type="text" placeholder="Company, Inc." autoComplete="organization" maxLength={160} required />
          </div>
          <div className="form-field">
            <label htmlFor="help-phone">
              Phone Number<span aria-hidden="true">*</span>
            </label>
            <input
              id="help-phone"
              name="phone"
              type="tel"
              placeholder="(555) 000-0000"
              autoComplete="tel"
              pattern="[0-9+\(\).\s\-]{7,30}"
              title="Enter a phone number with 7–30 digits, spaces, or phone punctuation."
              maxLength={30}
              required
            />
          </div>
        </div>
        <button className="button button-blue form-submit" type="submit" disabled={status.state === 'sending'}>
          {status.state === 'sending' ? 'Sending…' : 'Request a Call'} <Icon name="arrow" />
        </button>
        <FormStatus status={status} />
      </form>
    </section>
  );
}
