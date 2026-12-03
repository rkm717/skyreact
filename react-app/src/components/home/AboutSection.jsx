import { stats } from '../../data/home.js';
import { asset } from '../../utils/asset.js';
const founder = asset('images/founder.webp');

export default function AboutSection() {
  return (
    <section className="about-section section" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <div className="about-copy">
            <p className="eyebrow">Trusted SkyView</p>
            <h2 id="about-title">One IT Partner. Clear Accountability.</h2>
            <p>
              SkyView Technology is an established managed IT service provider with more than 25 years of experience
              supporting businesses in Chicago, Charleston, Charlotte, and nationwide. We combine managed IT services,
              cybersecurity, cloud services, and strategic guidance into one accountable partnership.
            </p>
            <p>
              We are guided by transparency, proactive care, and long-term relationships. Some of our clients have partnered
              with us for more than 15 years. They stay because they know we are honest, consistent, and personally invested
              in their success.
            </p>
            <p>That is the difference between a supplier and a true managed IT provider.</p>
          </div>
          <div className="founder-feature">
            <img className="founder-photo" src={founder} width="620" height="514" loading="lazy" alt="Michael Camodeca, President and CEO of SkyView Technology" />
            <aside className="founder-quote" aria-label="A message from Michael Camodeca">
              <span className="quote-mark" aria-hidden="true">“</span>
              <p>Our goal has always been simple - to be a long-term technology partner our clients can truly rely on.</p>
              <footer>
                <strong>Michael Camodeca</strong>
                <span>
                  President &amp; CEO
                  <br />
                  SkyView Technology
                </span>
              </footer>
            </aside>
          </div>
        </div>
        <div className="stats-grid">
          {stats.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <img src={stat.icon} width="61" height="61" alt="" loading="lazy" />
              <div>
                <strong className={stat.valueClass}>{stat.value}</strong>
                <p>{stat.label}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
