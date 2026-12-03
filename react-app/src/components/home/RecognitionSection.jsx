import { recognitionLogos } from '../../data/home.js';

export default function RecognitionSection() {
  return (
    <section className="recognition-section" aria-labelledby="recognition-title">
      <div className="container">
        <div className="recognition-heading">
          <h2 id="recognition-title">Trusted. Recognized. Proven.</h2>
          <p>Industry recognition for our commitment to service, security and leadership.</p>
        </div>
        <div className="recognition-logos">
          {recognitionLogos.map((logo) => (
            <img key={logo.alt} className={logo.className} src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  );
}
