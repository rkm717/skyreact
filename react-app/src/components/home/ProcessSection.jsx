import Icon from '../common/Icon.jsx';
import { processPoints } from '../../data/home.js';
import { asset } from '../../utils/asset.js';
const processPhoto = asset('images/process.webp');

export default function ProcessSection() {
  return (
    <section className="process-section section" id="process" aria-labelledby="process-title">
      <div className="container process-grid">
        <div>
          <h2 id="process-title">Process &amp; Methodology</h2>
          <p>
            Many of our clients came to us after feeling underserved or overcharged elsewhere. They stay because they
            experience steady support, honest communication, and real accountability. For over two decades, we have
            endeavored to provide cost-effective solutions, structured service level agreements, and practical guidance that
            link technology decisions to your business goals.
          </p>
          <p className="process-lead">We work across multiple regions and industries, supporting organizations that require:</p>
          <ul className="process-list">
            {processPoints.map((point) => (
              <li key={point}>
                <span>
                  <Icon name="shield" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <img
          className="process-photo"
          src={processPhoto}
          width="710"
          height="514"
          loading="lazy"
          alt="A SkyView technology specialist reviewing business reporting with a client"
        />
      </div>
    </section>
  );
}
