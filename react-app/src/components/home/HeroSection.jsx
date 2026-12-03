import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <div className="skyview-about">
      <section className="about-hero" aria-labelledby="about-hero-title">
        <div className="about-hero-bg" />
        <div className="about-container">
          <div className="about-hero-copy">
            <p className="about-eyebrow">A different kind of IT company</p>
            <h1 id="about-hero-title">
              A Different Kind <br />
              of <span>IT Company</span>
            </h1>
            <p>
              SkyView Technology was started with a simple idea: business owners deserve IT support that is personal,
              honest, and easy to reach. Two decades later, that approach has not changed.
            </p>
            <Link className="button button-blue hero-cta" to="/appointment">
              Book an IT Health Check
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
