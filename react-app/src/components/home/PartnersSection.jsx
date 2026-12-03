import { partners } from '../../data/home.js';

export default function PartnersSection() {
  return (
    <section className="partners-section" aria-label="Technology partners">
      <div className="container partner-logos">
        {partners.map((partner) => (
          <img
            key={partner.alt}
            className={partner.className}
            src={partner.src}
            width={partner.width}
            height={partner.height}
            alt={partner.alt}
            loading="lazy"
          />
        ))}
      </div>
    </section>
  );
}
