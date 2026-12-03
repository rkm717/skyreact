// IT & Cybersecurity Compliance Services | SkyView Technology
// Converted from html/compliance-services.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';

export default function ComplianceServicesPage() {
  return (
    <>
      <svg className="icon-definitions" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <symbol id="arrow" viewBox="0 0 24 24">
            <path d="M4 12h15m-6-6 6 6-6 6" />
          </symbol>
          <symbol id="chevron" viewBox="0 0 24 24">
            <path d="m15 5-7 7 7 7" />
          </symbol>
          <symbol id="phone" viewBox="0 0 24 24">
            <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2-2-5Z" />
          </symbol>
          <symbol id="pin" viewBox="0 0 24 24">
            <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </symbol>
          <symbol id="check" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="m7.5 12 3 3 6-6" />
          </symbol>
        </defs>
      </svg>{' '}
      <section className="hero-section" aria-labelledby="hero-title">
        <img
          className="hero-image"
          src={asset('images/webp/hero-office.webp')}
          width="1919"
          height="676"
          alt="SkyView office and team environment"
          fetchpriority="high"
        />
        <div className="container hero-inner">
          <div className="locations">
            <Link to="/charlotte">
              <svg className="icon" aria-hidden="true">
                <use href="#pin" />
              </svg>
              Charlotte
            </Link>
            <Link to="/charleston">
              <svg className="icon" aria-hidden="true">
                <use href="#pin" />
              </svg>
              Charleston
            </Link>
            <Link to="/chicago">
              <svg className="icon" aria-hidden="true">
                <use href="#pin" />
              </svg>
              Chicago
            </Link>
          </div>
          <h1 id="hero-title">
            <span className="hero-title-line">IT &amp; Cybersecurity</span>
            <br />
            <span className="hero-title-accent">Compliance</span>
            <br />
            <span className="hero-title-line">Services</span>
          </h1>
          <p className="hero-description">
            Compliance services that reduce risk and build trust. We help organizations satisfy regulatory requirements
            while strengthening security and governance.
          </p>
          <div className="button-group">
            <Link className="button button-primary hero-button" to="/appointment">
              Speak to an Expert
            </Link>
            <Link className="button button-outline hero-button" to="/get-a-quote">
              Get a Quote
            </Link>
          </div>
        </div>
      </section>{' '}
      <section className="overview-section" id="overview" aria-labelledby="overview-title">
        <div className="container">
          <div className="section-heading overview-heading overview-heading-long">
            <div>
              <p className="eyebrow">IT compliance services</p>
              <h2 id="overview-title">Modern Compliance, Managed With Precision</h2>
            </div>
            <p className="section-intro">
              SkyView delivers end-to-end IT Compliance Services that help organizations satisfy stringent regulatory
              requirements while strengthening security and governance. Our specialists assess risk, map controls
              against frameworks including HIPAA, PCI-DSS, SOC 2, GDPR, and ISO 27001, and develop a tailored
              remediation roadmap. We streamline policy creation, automate evidence collection, and prepare audit
              documentation to help you stay audit-ready year-round.
            </p>
          </div>
          <p>
            Beyond initial certification, we provide continuous compliance monitoring, real-time alerting, and recurring
            control reviews to keep pace with changing regulations and emerging threats. We also deliver employee
            security awareness training, data-protection best practices, and incident-response planning. Across
            healthcare, finance, e-commerce, and other data-sensitive industries, these services help avoid penalties
            and build trust with customers and stakeholders.
          </p>
          <section className="recognition-section" aria-labelledby="recognition-title">
            {' '}
            <div className="container">
              {' '}
              <div className="recognition-heading">
                {' '}
                <h2 id="recognition-title">Trusted. Recognized. Proven.</h2>{' '}
                <p>Industry recognition for our commitment to service, security and leadership.</p>{' '}
              </div>{' '}
              <div className="recognition-logos">
                {' '}
                <img
                  className="press-logo"
                  src={asset('images/los-angeles-times.webp')}
                  alt="Los Angeles Times"
                  width="310"
                  height="57"
                  loading="lazy"
                />{' '}
                <img
                  className="fox-logo"
                  src={asset('images/fox-news.webp')}
                  alt="Fox News Channel"
                  width="132"
                  height="132"
                  loading="lazy"
                />{' '}
                <img
                  className="award-logo"
                  src={asset('images/award-channel.webp')}
                  alt="Channel Futures top provider award"
                  width="106"
                  height="151"
                  loading="lazy"
                />{' '}
                <img
                  className="award-logo"
                  src={asset('images/award-msp.webp')}
                  alt="Top managed service provider award"
                  width="106"
                  height="151"
                  loading="lazy"
                />{' '}
                <img
                  className="award-logo"
                  src={asset('images/award-2025.webp')}
                  alt="2025 managed service provider award"
                  width="106"
                  height="151"
                  loading="lazy"
                />{' '}
                <img
                  className="clutch-logo"
                  src={asset('images/clutch.webp')}
                  alt="Clutch top IT services company"
                  width="149"
                  height="154"
                  loading="lazy"
                />{' '}
                <img
                  className="press-logo tribune-logo"
                  src={asset('images/chicago-tribune.webp')}
                  alt="Chicago Tribune"
                  width="274"
                  height="58"
                  loading="lazy"
                />{' '}
              </div>{' '}
            </div>{' '}
          </section>
          <div className="section-heading why-heading section-heading-spaced">
            <div>
              <p className="eyebrow">Clear business value</p>
              <h2>Compliance Support With Clear Business Value</h2>
            </div>
            <p className="section-intro">
              Organizations across healthcare, finance, manufacturing, and e-commerce rely on our team to keep them
              secure and audit-ready.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <h3>Framework-Aligned Gap Closure</h3>
              <p>
                We map existing controls to HIPAA, PCI-DSS, NIST SP 800-171, CMMC, GDPR, and ISO 27001. Prioritized
                remediation aligns tasks to risk and industry benchmarks; the live page states this can cut preparation
                time in half.
              </p>
            </article>
            <article className="feature-card">
              <h3>Continuous Audit Readiness</h3>
              <p>
                A cloud-based compliance dashboard automates evidence collection, maintains immutable logs, and delivers
                real-time compliance scores. Alerts flag control drift before it becomes an audit finding.
              </p>
            </article>
            <article className="feature-card">
              <h3>Living Policy and Control Documentation</h3>
              <p>
                Policies and SOPs—including encryption standards, access-control matrices, and incident-response
                playbooks—are reviewed and version-controlled as regulations and business processes change.
              </p>
            </article>
            <article className="feature-card">
              <h3>Hands-On Staff Training</h3>
              <p>
                Role-based security awareness programs, phishing simulations, and compliance drills reinforce best
                practices. Quarterly scorecards track participation and coaching needs.
              </p>
            </article>
            <article className="feature-card">
              <h3>Strategic Partnership</h3>
              <p>
                We translate regulatory language into actionable roadmaps, reduce redundant tooling, and help
                demonstrate how compliance can build customer confidence and avoid penalties.
              </p>
            </article>
          </div>
        </div>
      </section>{' '}
      <section
        className="recognition-section service-validation-section surface-alt-to-pale"
        aria-label="SkyView at a glance"
      >
        {' '}
        <div className="container">
          {' '}
          <div className="stats-grid service-award-stats" aria-label="SkyView at a glance">
            {' '}
            <article className="stat-card">
              <img src={asset('images/icon-years.webp')} width="61" height="61" alt="" loading="lazy" />
              <div>
                <strong>25+</strong>
                <p>Years Experience</p>
              </div>
            </article>{' '}
            <article className="stat-card">
              <img src={asset('images/customer-service.webp')} width="61" height="61" alt="" loading="lazy" />
              <div>
                <strong>15+</strong>
                <p>Years with Clients</p>
              </div>
            </article>{' '}
            <article className="stat-card">
              <img src={asset('images/icon-managed.webp')} width="61" height="61" alt="" loading="lazy" />
              <div>
                <strong>3</strong>
                <p>Markets</p>
              </div>
            </article>{' '}
            <article className="stat-card">
              <img src={asset('images/icon-security.webp')} width="61" height="61" alt="" loading="lazy" />
              <div>
                <strong className="stat-national">Nationwide</strong>
                <p>Support</p>
              </div>
            </article>{' '}
          </div>{' '}
        </div>{' '}
      </section>
      <section
        className="testimonials-section compliance-testimonials surface-alt-to-pale"
        aria-label="Client testimonials"
        aria-labelledby="service-compliance-testimonials-title"
      >
        <div className="container testimonial-slider" data-testimonial-slider="">
          <p className="eyebrow">Client Success</p>
          <h2 id="service-compliance-testimonials-title">Listen to what our clients have to say.</h2>
          <p className="section-subtitle">
            Technology promises are easy to make. Long-term relationships are harder to earn.
          </p>{' '}
          <div className="testimonial-slide is-active" data-testimonial-slide="">
            {' '}
            <div className="testimonial-layout">
              <div className="testimonial-card">
                <span className="quote-mark" aria-hidden="true">
                  “
                </span>
                <div className="testimonial-content">
                  <blockquote>
                    It is a pleasure and a relief knowing that I can rely on SkyView 100%. Availability and dedication
                    put forth for clients is immeasurable! Always a consistent level of performance from highly
                    qualified technicians, an absolute understanding of our unique network and the ability to find ways
                    to solve all requests quickly.
                  </blockquote>
                  <div className="testimonial-author">
                    <img
                      className="client-photo"
                      src={asset('images/webp/client-marion-latest.webp')}
                      width="512"
                      height="512"
                      alt="SkyView client Marion A."
                      loading="lazy"
                    />
                    <div className="testimonial-author-details">
                      <p className="client-name">Marion A.</p>
                      <p className="client-role">SkyView Technology Client</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>{' '}
          </div>{' '}
          <div className="testimonial-slide" data-testimonial-slide="" hidden>
            {' '}
            <div className="testimonial-layout">
              <div className="testimonial-card">
                <span className="quote-mark" aria-hidden="true">
                  “
                </span>
                <div className="testimonial-content">
                  <blockquote>
                    Their attentiveness, diligence and personal dedication has always been reliable. The CEO of the
                    company, with no hesitation, makes time for his clients to visit or happily discuss any issues and
                    oversees projects personally. It is always a pleasure and a relief knowing that I can rely on them
                    100% for every IT issue that may arise.
                  </blockquote>
                  <div className="testimonial-author">
                    <img
                      className="client-photo"
                      src={asset('images/webp/client-vernon-latest.webp')}
                      width="512"
                      height="512"
                      alt="SkyView client Vernon K."
                      loading="lazy"
                    />
                    <div className="testimonial-author-details">
                      <p className="client-name">Vernon K.</p>
                      <p className="client-role">SkyView Technology Client</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>{' '}
          </div>{' '}
          <div className="testimonial-slider-controls" aria-label="Testimonial controls">
            <button
              className="testimonial-slider-button carousel-arrow previous"
              type="button"
              data-testimonial-prev=""
              aria-label="Previous testimonial"
            >
              <svg className="icon" aria-hidden="true">
                <use href="#chevron" />
              </svg>
            </button>
            <div className="testimonial-slider-dots">
              <button
                className="testimonial-slider-dot is-active"
                type="button"
                data-testimonial-dot="0"
                aria-label="Show Marion A. testimonial"
                aria-current="true"
              />
              <button
                className="testimonial-slider-dot"
                type="button"
                data-testimonial-dot="1"
                aria-label="Show Vernon K. testimonial"
              />
            </div>
            <button
              className="testimonial-slider-button carousel-arrow next"
              type="button"
              data-testimonial-next=""
              aria-label="Next testimonial"
            >
              <svg className="icon" aria-hidden="true">
                <use href="#chevron" />
              </svg>
            </button>
          </div>{' '}
        </div>
      </section>{' '}
      <section className="why-section section-pale" id="why-skyview" aria-labelledby="why-title">
        <div className="container">
          <div className="why-block">
            <div className="section-heading why-heading">
              <div>
                <p className="eyebrow">Managed compliance</p>
                <h2 id="why-title">Modern Compliance, Managed With Precision</h2>
              </div>
              <p className="section-intro">
                Compliance can overwhelm internal teams already stretched thin. Missed updates or incomplete
                documentation leave gaps that risk operations and invite penalties. SkyView replaces ad-hoc efforts with
                repeatable workflows.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <h3>Why Clients Trust SkyView</h3>
                <p>
                  We embed safeguards such as multi-factor authentication, encryption policies, and immutable logging
                  into infrastructure and daily routines.
                </p>
              </article>
              <article className="feature-card">
                <h3>Proven Compliance Services</h3>
                <p>
                  We rank findings by business impact and deadline, then guide remediation and verify progress with
                  evidence and success metrics.
                </p>
              </article>
              <article className="feature-card">
                <h3>24/7 Expert Support</h3>
                <p>
                  Specialists provide on-call help for policy questions, documentation requests, and system alerts as
                  requirements and threats evolve.
                </p>
              </article>
              <article className="feature-card">
                <h3>Complete Framework Alignment</h3>
                <p>
                  Whether pursuing HIPAA, PCI, or CMMC Level 2, controls, policies, and reports are tailored to the
                  selected framework.
                </p>
              </article>
              <article className="feature-card">
                <h3>Integrated Technical Controls</h3>
                <p>
                  Zero-trust access controls, threat detection, data-loss prevention, and continuous monitoring protect
                  endpoints, servers, and cloud workloads.
                </p>
              </article>
              <article className="feature-card">
                <h3>Audit-Ready Confidence</h3>
                <p>
                  Dashboards track controls, capture audit artifacts, and generate current compliance reports to reduce
                  last-minute preparation.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>{' '}
      <section className="partners-section" aria-label="Technology partners">
        {' '}
        <div className="container partner-logos">
          {' '}
          <img
            src={asset('images/partner-quickbooks.webp')}
            width="223"
            height="70"
            alt="Intuit QuickBooks"
            loading="lazy"
          />{' '}
          <img
            src={asset('images/partner-intune.webp')}
            width="168"
            height="84"
            alt="Microsoft Intune"
            loading="lazy"
          />{' '}
          <img src={asset('images/partner-sonicwall.webp')} width="269" height="86" alt="SonicWall" loading="lazy" />{' '}
          <img src={asset('images/partner-windows.webp')} width="187" height="55" alt="Windows 11" loading="lazy" />{' '}
          <img
            src={asset('images/partner-defender.webp')}
            width="137"
            height="67"
            alt="Microsoft Defender"
            loading="lazy"
          />{' '}
          <img
            className="apple-logo"
            src={asset('images/partner-apple.webp')}
            width="48"
            height="58"
            alt="Apple"
            loading="lazy"
          />{' '}
        </div>{' '}
      </section>
      <section
        className="faq-section"
        id="faq"
        aria-labelledby="faq-title"
      >
        <div className="container faq-layout">
          <div className="faq-introduction">
            <p className="eyebrow">Frequently asked questions</p>
            <h2 id="faq-title">IT &amp; Cybersecurity Compliance FAQ</h2>
            <div className="faq-contact">
              <h3>Need help with a framework?</h3>
              <p>Talk with SkyView about your industry and compliance obligations.</p>
              <Link className="button button-small button-outline-light" to="/appointment">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="faq-list">
            {' '}
            <details className="faq-item">
              <summary>
                What Frameworks Does My Business Need To Follow?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  It depends on your industry, clients, and data. Medical practices typically need HIPAA. Contractors
                  may need NIST or CMMC. Retailers handling cards need PCI. We help you determine what applies.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How Can I Prepare for a HIPAA or PCI Audit?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Start with a risk assessment. Then implement written policies, access controls, encryption, training,
                  and logging. Our IT services guide and execute every step of this process.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                Is Compliance the Same as Cybersecurity?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  No. Cybersecurity is part of compliance, but compliance also includes documentation, policy
                  development, and reporting requirements. You need both to stay fully protected.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                What Happens if I Fail an Audit?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  You may face fines, legal consequences, or lost contracts. Our IT services include remediation
                  planning and support to help you address issues and pass re-audits quickly.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                Do You Help With Compliance Policy Writing?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Yes. We create and update written policies tailored to your framework, workflows, and risks. These
                  policies are essential for audits and day-to-day enforcement.
                </p>
              </div>
            </details>{' '}
          </div>
        </div>
      </section>{' '}
      <section className="quote-section" aria-labelledby="quote-title">
        <img
          className="mountain-image"
          src={asset('images/mountain-banner.webp')}
          width="1139"
          height="511"
          alt="Mountain summit representing confidence and long-term success"
          loading="lazy"
        />
        <div className="container quote-inner">
          <div className="quote-copy">
            <p className="eyebrow eyebrow-cyan">Compliance support</p>
            <h2 id="quote-title">Ready to Simplify Compliance? Partner with SkyView Technology</h2>
            <p>
              Managing compliance doesn't have to be overwhelming. We help you meet requirements such as HIPAA, PCI-DSS,
              CMMC, and NIST with clarity and confidence. We embed security practices, automate documentation, and
              implement framework-aligned controls to reduce risk, streamline audits, and keep your business protected
              year-round.
            </p>
            <p>Connect with us to build a secure, audit-ready IT environment that supports long-term success.</p>
            <div className="button-group">
              <Link className="button button-cyan" to="/appointment">
                Speak to an Expert{' '}
                <svg className="icon" aria-hidden="true">
                  <use href="#arrow" />
                </svg>
              </Link>
              <Link className="button button-outline-white" to="/get-a-quote">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>{' '}
      <section className="insights-section section" aria-labelledby="insights-title">
        <div className="container insights-grid">
          <div className="insights-introduction">
            <p className="eyebrow">Insights from SkyView</p>
            <h2 id="insights-title">Useful before the first conversation.</h2>
            <p>Practical insights, expert advice and the latest trends to help you make better technology decisions.</p>
          </div>
          <div className="article-grid">
            <article className="article-card">
              <img
                src={asset('images/article-romance.webp')}
                width="322"
                height="144"
                loading="lazy"
                alt="Online romance scam warning"
              />
              <div className="article-body">
                <p className="article-category">Cybersecurity</p>
                <h3>
                  <Link to="/blog/romance-scams-in-the-digital-age-how-cybercriminals-exploit-valentines-day">
                    Romance Scams in the Digital Age
                  </Link>
                </h3>
                <div className="article-meta">
                  <Link to="/blog/romance-scams-in-the-digital-age-how-cybercriminals-exploit-valentines-day">
                    Read Article{' '}
                    <svg className="icon" aria-hidden="true">
                      <use href="#arrow" />
                    </svg>
                    <span className="sr-only">: Romance Scams in the Digital Age</span>
                  </Link>
                </div>
              </div>
            </article>
            <article className="article-card">
              <img
                src={asset('images/webp/article-cyber-threats.webp')}
                width="322"
                height="144"
                loading="lazy"
                alt="Cybersecurity threat activity"
              />
              <div className="article-body">
                <p className="article-category">Cybersecurity</p>
                <h3>
                  <Link to="/blog/top-cyber-threats-to-watch-out-for-in-2026">Top Cyber Threats in 2026</Link>
                </h3>
                <div className="article-meta">
                  <Link to="/blog/top-cyber-threats-to-watch-out-for-in-2026">
                    Read Article{' '}
                    <svg className="icon" aria-hidden="true">
                      <use href="#arrow" />
                    </svg>
                    <span className="sr-only">: Top Cyber Threats in 2026</span>
                  </Link>
                </div>
              </div>
            </article>
            <article className="article-card">
              <img
                src={asset('images/webp/article-cyber-evolve.webp')}
                width="322"
                height="144"
                loading="lazy"
                alt="Cybersecurity systems evolving"
              />
              <div className="article-body">
                <p className="article-category">Cybersecurity</p>
                <h3>
                  <Link to="/blog/emerging-ransomware-tactics-what-you-should-know-in-2026">
                    Emerging Ransomware Tactics
                  </Link>
                </h3>
                <div className="article-meta">
                  <Link to="/blog/emerging-ransomware-tactics-what-you-should-know-in-2026">
                    Read Article{' '}
                    <svg className="icon" aria-hidden="true">
                      <use href="#arrow" />
                    </svg>
                    <span className="sr-only">: Emerging Ransomware Tactics</span>
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>{' '}
      <ConsultationSection />{' '}
    </>
  );
}
