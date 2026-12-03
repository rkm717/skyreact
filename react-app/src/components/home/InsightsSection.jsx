import { Link } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import { articles } from '../../data/home.js';

export default function InsightsSection() {
  return (
    <section className="insights-section section" id="insights" aria-labelledby="insights-title">
      <div className="container insights-grid">
        <div className="insights-introduction">
          <p className="eyebrow">Insights from SkyView</p>
          <h2 id="insights-title">
            Useful before the first <br />
            conversation.
          </h2>
          <p>Practical insights, expert advice and the latest trends to help you make better technology decisions.</p>
        </div>
        <div className="article-grid">
          {articles.map((article) => (
            <article className="article-card" key={article.to}>
              <img src={article.image} width="322" height="144" loading="lazy" alt={article.alt} />
              <div className="article-body">
                <p className="article-category">{article.category}</p>
                <h3>
                  <Link to={article.to}>{article.title}</Link>
                </h3>
                <div className="article-meta">
                  <time dateTime={article.date}>{article.dateLabel}</time>
                  <Link to={article.to}>
                    Read Article <Icon name="arrow" />
                    <span className="sr-only">: {article.title}</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
