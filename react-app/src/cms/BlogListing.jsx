import { Fragment } from 'react';
import { Link } from 'react-router-dom';

/**
 * Article cards for the blog page grid (#article-grid). Featured posts are shown in the page hero instead.
 * The design repeats a 3 + 2 pattern: in every group of five cards the last two are wide.
 */
export function BlogCards({ posts }) {
  return posts
    .filter((post) => !post.featured)
    .map((post, i) => (
      <article key={post.slug} className={`article-card${i % 5 >= 3 ? ' article-card-wide' : ''}`} data-category={post.category} data-categories={post.categories.join('|')}>
        <Link className="reference-crop article-image" to={`/blog/${post.slug}`} tabIndex="-1" aria-hidden="true">
          <img src={post.image} alt="" loading="lazy" />
        </Link>
        <div className="article-copy">
          <div className="article-meta">
            <span>{post.category}</span>
            <time dateTime={post.datetime}>{post.dateText}</time>
          </div>
          <h3>
            <Link to={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>
          <p>{post.excerpt}</p>
          <Link className="text-link" to={`/blog/${post.slug}`}>
            Read More<span className="sr-only">: {post.title}</span> <span aria-hidden="true">→</span>
          </Link>
        </div>
      </article>
    ));
}

/**
 * Category filter buttons for the blog page (.category-list). The categories chosen in
 * Admin → Blog settings come first; every other category used by a post goes under "More Categories".
 */
export function BlogCategories({ posts, primary }) {
  const used = [...new Set(posts.flatMap((post) => post.categories))].sort((a, b) => a.localeCompare(b));
  const top = primary.filter((c) => used.includes(c));
  const more = used.filter((c) => !top.includes(c));
  const button = (label, active = false) => (
    <Fragment key={label}>
      <button type="button" className={`category${active ? ' is-active' : ''}`} data-filter={label} aria-pressed={active ? 'true' : 'false'}>
        {label}
        {active && <span aria-hidden="true"> ›</span>}
      </button>{' '}
    </Fragment>
  );
  return (
    <>
      {button('All Posts', true)}
      {top.map((c) => button(c))}
      {more.length > 0 && (
        <details className="category-more">
          <summary className="category">More Categories ({more.length})</summary>{' '}
          <div className="category-more-list">{more.map((c) => button(c))}</div>
        </details>
      )}
    </>
  );
}
