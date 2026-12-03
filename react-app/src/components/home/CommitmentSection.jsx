import Lines from '../common/Lines.jsx';
import { values } from '../../data/home.js';

export default function CommitmentSection() {
  return (
    <section className="commitment-section section" id="commitment" aria-labelledby="commitment-title">
      <div className="container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Why SkyView</p>
            <h2 id="commitment-title">Our Commitment to Your Business Small-team accountability.</h2>
          </div>
          <p className="commitment-introduction">
            Technology support only works when it reflects the way a business operates day-to-day. Our values are not
            statements on a wall. They shape how we deliver managed IT services every day and how we support the people
            behind the systems.
          </p>
        </div>
        <div className="values-grid">
          {values.map((value) => (
            <article className="value-card" key={value.lines.join(' ')}>
              <img src={value.icon} alt="" width={value.width} height={value.height} loading="lazy" />
              <div>
                <h3>
                  <Lines lines={value.lines} />
                </h3>
                <p>{value.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
