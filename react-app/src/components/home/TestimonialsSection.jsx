import { useRef, useState } from 'react';
import Icon from '../common/Icon.jsx';
import { useSite } from '../../cms/SiteContext.jsx';

/** Client testimonial carousel (quotes from Admin → Testimonials). Pages may pass their own heading text. */
export default function TestimonialsSection(props) {
  const { testimonials: content } = useSite();
  const testimonials = content.items || [];
  const eyebrow = props.eyebrow || content.eyebrow;
  const title = props.title || content.title;
  const subtitle = props.subtitle || content.subtitle;
  const [index, setIndex] = useState(0);
  const touchX = useRef(null);
  const count = testimonials.length;
  const show = (step) => setIndex((current) => (current + step + count) % count);
  const current = testimonials[index % (count || 1)];
  if (!current) return null;

  return (
    <section className="testimonials-section section" id="reviews" aria-labelledby="testimonials-title">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id="testimonials-title">{title}</h2>
        <p className="section-subtitle">{subtitle}</p>

        <div
          className="testimonial-carousel"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          onTouchStart={(event) => (touchX.current = event.touches[0].clientX)}
          onTouchEnd={(event) => {
            if (touchX.current === null) return;
            const dx = touchX.current - event.changedTouches[0].clientX;
            if (Math.abs(dx) > 40) show(dx > 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <button className="carousel-arrow previous" type="button" aria-label="Previous testimonial" onClick={() => show(-1)}>
            <Icon name="chevron" />
          </button>
          <figure className="testimonial-card">
            <span className="quote-mark" aria-hidden="true">“</span>
            <div>
              <blockquote>{current.quote}</blockquote>
              <figcaption>
                <img src={current.photo} width="78" height="78" loading="lazy" alt={`${current.name}, SkyView Technology client`} />
                <div>
                  <strong>{current.name}</strong>
                  <span>Skyview Technology Client</span>
                </div>
              </figcaption>
            </div>
          </figure>
          <button className="carousel-arrow next" type="button" aria-label="Next testimonial" onClick={() => show(1)}>
            <Icon name="chevron" />
          </button>
          <span className="sr-only" role="status">
            Testimonial {index + 1} of {count}: {current.name}
          </span>
        </div>

        <div className="testimonial-dots" role="group" aria-label="Choose a testimonial">
          {testimonials.map((item, i) => (
            <button
              key={item.name}
              type="button"
              className={i === index ? 'is-active' : undefined}
              aria-label={`Show testimonial from ${item.name}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
