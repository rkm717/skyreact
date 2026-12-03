import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import Lines from '../common/Lines.jsx';
import DetailDialog from '../common/DetailDialog.jsx';
import { services } from '../../data/home.js';

export default function ServicesSection() {
  const [detail, setDetail] = useState(null);

  return (
    <section className="services-section section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Our Services</p>
            <h2 id="services-title">End-to-End Managed Services, Designed Around Your Needs</h2>
          </div>
          <div className="section-introduction">
            <p>
              From everyday support to cybersecurity and long-term technology planning, SkyView brings the services your
              business depends on under one accountable team.
            </p>
            <a className="text-link dark-link" href="#service-grid">
              View All Services <Icon name="arrow" />
            </a>
          </div>
        </div>

        <div className="services-grid" id="service-grid">
          {services.map((service) => (
            <article className="service-card" id={service.id} key={service.id}>
              <img className="service-icon" src={service.icon} width="77" height="79" alt="" loading="lazy" />
              <div>
                <h3>
                  <Lines lines={service.lines} />
                </h3>
                <p>{service.text}</p>
                {service.to ? (
                  <Link className="text-link" to={service.to}>
                    Learn More <Icon name="arrow" />
                    <span className="sr-only">about {service.lines.join(' ')}</span>
                  </Link>
                ) : (
                  <button
                    className="text-link"
                    type="button"
                    onClick={() => setDetail({ title: service.lines.join(' '), text: service.text, category: 'Our Services' })}
                  >
                    Learn More <Icon name="arrow" />
                    <span className="sr-only">about {service.lines.join(' ')}</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
      <DetailDialog detail={detail} onClose={() => setDetail(null)} />
    </section>
  );
}
