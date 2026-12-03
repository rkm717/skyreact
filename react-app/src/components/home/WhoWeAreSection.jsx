import { Link } from 'react-router-dom';
import CitySlider from './CitySlider.jsx';

export default function WhoWeAreSection() {
  return (
    <div className="skyview-about">
      <section className="about-who" aria-labelledby="about-who-title">
        <div className="about-container about-two-column">
          <div className="about-who-copy">
            <p className="about-eyebrow">Who we are</p>
            <h2 id="about-who-title">
              More Than 25 Years <br />
              of Real-World IT Support
            </h2>
            <p>For over 25 years, SkyView Technology has been supporting growing businesses with steady, practical IT support.</p>
            <p>
              We started as one advisor helping business owners understand technology decisions, and today we’re a trusted IT
              partner for organizations across Charlotte, Charleston, Chicago, and beyond.
            </p>
            <p>
              Our focus is simple: deliver reliable managed IT services that protect daily operations, support long-term
              planning, and provide the structure growing businesses need.
            </p>
            <Link className="about-button about-story-button button button-blue" to="/about-us">
              Our Story
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12h15m-6-6 6 6-6 6" />
              </svg>
            </Link>
          </div>
          <CitySlider />
        </div>
      </section>
    </div>
  );
}
