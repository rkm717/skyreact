// CTO and Strategic IT Consulting | SkyView Technology
// Converted from html/cto-and-strategic-it-consulting.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';
import TestimonialsSection from '../../components/home/TestimonialsSection.jsx';

export default function CtoAndStrategicItConsultingPage() {
  return (
    <>
      <svg className="icon-definitions" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <symbol id="arrow" viewBox="0 0 24 24">
            <path d="M4 12h15m-6-6 6 6-6 6" />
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
          <symbol id="chevron" viewBox="0 0 24 24">
            <path d="m9 5 7 7-7 7" />
          </symbol>
        </defs>
      </svg>{' '}
      <section className="hero-section" aria-labelledby="hero-title">
        {' '}
        <img
          className="hero-image"
          src={asset('images/webp/boardroom-skyline.webp')}
          width="1376"
          height="768"
          alt="Boardroom overlooking a city skyline"
          fetchpriority="high"
        />{' '}
        <div className="container hero-inner">
          {' '}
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
          </div>{' '}
          <h1 id="hero-title">
            <span className="hero-title-line">CTO and Strategic</span>
            <br />
            <span>IT Consulting</span>
          </h1>{' '}
          <p className="hero-description">
            Elevate your business strategy with SkyView Technology's IT consulting. Our approach focuses on leveraging
            technology for business growth, efficiency, and innovation, ensuring you stay competitive in the digital
            era.
          </p>{' '}
          <div className="button-group">
            <Link className="button button-primary hero-button" to="/appointment">
              Speak to an Expert
            </Link>
            <Link className="button button-outline hero-button" to="/get-a-quote">
              Get a Quote
            </Link>
          </div>{' '}
        </div>{' '}
      </section>
      <section className="cto-intro-section section-pale" aria-labelledby="cto-intro-title">
        {' '}
        <div className="container">
          {' '}
          <h2 id="cto-intro-title">Elevate Your Business Strategy with SkyView Technology’s IT Consulting</h2>{' '}
          <p>
            SkyView Technology offers expert CTO and Strategic IT Consulting Services, tailored to align your technology
            initiatives with your business goals. Our approach focuses on leveraging technology for business growth,
            efficiency, and innovation, ensuring you stay competitive in the digital era.
          </p>{' '}
        </div>{' '}
      </section>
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
      </section>{' '}
      <section className="overview-section section-pale" id="overview" aria-labelledby="overview-title">
        {' '}
        <div className="container">
          {' '}
          <div className="section-heading overview-heading overview-heading-long">
            <div>
              <p className="eyebrow">Strategic IT consulting</p>
              <h2 id="overview-title">Our CTO and Strategic IT Consulting Services</h2>
            </div>
            <p className="section-intro">
              SkyView Technology offers expert CTO and Strategic IT Consulting Services, tailored to align your
              technology initiatives with your business goals. Our comprehensive services deliver customized technology
              strategies for business success.
            </p>
          </div>{' '}
          <div className="feature-grid">
            <article className="feature-card">
              <img className="feature-icon" src={asset('images/icon-vcio.webp')} width="70" height="70" alt="" />
              <h3>Virtual CTO Services</h3>
              <p>Providing strategic technology leadership and direction to drive your business forward.</p>
            </article>
            <article className="feature-card">
              <img className="feature-icon" src={asset('images/icon-managed.webp')} width="70" height="70" alt="" />
              <h3>IT Roadmapping and Strategic Planning</h3>
              <p>Developing clear IT roadmaps that align with your business objectives and long-term goals.</p>
            </article>
            <article className="feature-card">
              <img className="feature-icon" src={asset('images/monitoring.webp')} width="70" height="70" alt="" />
              <h3>Technology Assessments and Audits</h3>
              <p>Evaluating your current technology infrastructure and recommending improvements.</p>
            </article>
            <article className="feature-card">
              <img className="feature-icon" src={asset('images/icon-cloud.webp')} width="70" height="70" alt="" />
              <h3>Digital Transformation Strategies</h3>
              <p>Guiding your business through digital transformation for enhanced operational efficiency.</p>
            </article>
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="recognition-section service-validation-section" aria-label="SkyView at a glance">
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
      </section>{' '}
      <TestimonialsSection
        eyebrow={'Client Success'}
        title={'Listen to what our clients have to say.'}
        subtitle={'Technology promises are easy to make. Long-term relationships are harder to earn.'}
      />{' '}
      <section className="why-section section-pale" id="why" aria-labelledby="why-title">
        <div className="container">
          <div className="why-block">
            <div className="section-heading why-heading">
              <div>
                <p className="eyebrow">Why SkyView</p>
                <h2 id="why-title">Why Choose SkyView Technology for IT Consulting?</h2>
              </div>
              <p className="section-intro">Expert leadership, tailored strategies, and innovative solutions.</p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-vcio.webp')} width="70" height="70" alt="" />
                <h3>Experienced IT Leadership</h3>
                <p>Our consultants bring years of experience in IT strategy and management.</p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-managed.webp')} width="70" height="70" alt="" />
                <h3>Customized IT Solutions</h3>
                <p>
                  Each consulting engagement is tailored to address the unique challenges and opportunities of your
                  business.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/solutions.webp')} width="70" height="70" alt="" />
                <h3>Focus on Innovation and Growth</h3>
                <p>We help you leverage the latest technology trends to drive business growth and efficiency.</p>
              </article>
              <article className="feature-card">
                <img
                  className="feature-icon"
                  src={asset('images/customer-service.webp')}
                  width="70"
                  height="70"
                  alt=""
                />
                <h3>Ongoing Support and Advisory</h3>
                <p>Providing continuous advisory and support to ensure successful strategy implementation.</p>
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
      <section className="faq-section" id="faq" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <div className="faq-introduction">
            <p className="eyebrow">Frequently asked questions</p>
            <h2 id="faq-title">CTO and Strategic IT Consulting FAQ</h2>
            <div className="faq-contact">
              <h3>Need strategic IT direction?</h3>
              <p>Talk with SkyView about aligning technology with your business goals.</p>
              <Link className="button button-small button-outline-light" to="/appointment">
                Speak to an Expert
              </Link>
            </div>
          </div>
          <div className="faq-list">
            {' '}
            <details className="faq-item">
              <summary>
                What is a virtual CTO?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  A virtual CTO provides the strategic technology leadership of a Chief Technology Officer — direction,
                  planning, and decision-making — on a part-time or contract basis. Businesses get executive-level
                  guidance without the cost of a full-time C-suite hire.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                When does a business need a virtual CTO instead of just an IT provider?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Typically, when technology decisions start affecting business strategy — choosing major platforms,
                  scaling operations, planning digital transformation, or budgeting significant IT investments — but the
                  business isn't large enough to justify a full-time CTO salary.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How do consulting engagements typically work?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Each engagement is tailored to the business — some need a one-time strategy project, others ongoing
                  advisory. A common pattern is an initial assessment, a roadmap, and then continuous advisory support
                  to guide implementation and adjust the plan as the business evolves.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How is success measured in IT consulting?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Against business outcomes, not technical metrics: reduced costs, fewer disruptions, faster operations,
                  better-informed budgeting, and technology decisions that support growth rather than reacting to
                  problems.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                Can strategic consulting work alongside our existing IT staff or provider?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Yes — consulting operates at the planning level and complements hands-on IT teams. A virtual CTO can
                  set direction and priorities while internal staff or an existing provider handles execution and daily
                  support.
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
          alt="Mountain summit representing long-term IT strategy"
          loading="lazy"
        />
        <div className="container quote-inner">
          <div className="quote-copy">
            <p className="eyebrow eyebrow-cyan">Speak to an expert</p>
            <h2 id="quote-title">How Can We Help?</h2>
            <p>Whether you need immediate help or want to discuss a long-term IT strategy, we're here to help.</p>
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
                src={asset('images/article-in-house.webp')}
                width="322"
                height="144"
                loading="lazy"
                alt="IT professionals collaborating in an office"
              />
              <div className="article-body">
                <p className="article-category">IT Support</p>
                <h3>
                  <Link to="/blog/do-you-really-need-in-house-it-support">Do You Really Need In-House IT Support?</Link>
                </h3>
                <div className="article-meta">
                  <time dateTime="2026-07-23">Jul 23, 2026</time>
                  <Link to="/blog/do-you-really-need-in-house-it-support">
                    Read Article{' '}
                    <svg className="icon" aria-hidden="true">
                      <use href="#arrow" />
                    </svg>
                    <span className="sr-only">: Do You Really Need In-House IT Support?</span>
                  </Link>
                </div>
              </div>
            </article>
            <article className="article-card">
              <img
                src={asset('images/article-costs.webp')}
                width="322"
                height="144"
                loading="lazy"
                alt="Team discussing technology support"
              />
              <div className="article-body">
                <p className="article-category">IT Support</p>
                <h3>
                  <Link to="/blog/hidden-cost-of-good-enough-it-support">
                    The Hidden Costs of “Good Enough” IT Support Services
                  </Link>
                </h3>
                <div className="article-meta">
                  <time dateTime="2026-07-05">Jul 5, 2026</time>
                  <Link to="/blog/hidden-cost-of-good-enough-it-support">
                    Read Article{' '}
                    <svg className="icon" aria-hidden="true">
                      <use href="#arrow" />
                    </svg>
                    <span className="sr-only">: The Hidden Costs of “Good Enough” IT Support Services</span>
                  </Link>
                </div>
              </div>
            </article>
            <article className="article-card">
              <img
                src={asset('images/article-ai.webp')}
                width="322"
                height="144"
                loading="lazy"
                alt="Technology professional exploring machine learning"
              />
              <div className="article-body">
                <p className="article-category">AI, Machine Learning</p>
                <h3>
                  <Link to="/blog/machine-learning-business-efficiency">
                    How Can Machine Learning Enhance Business Operations?
                  </Link>
                </h3>
                <div className="article-meta">
                  <time dateTime="2025-12-09">Dec 9, 2025</time>
                  <Link to="/blog/machine-learning-business-efficiency">
                    Read Article{' '}
                    <svg className="icon" aria-hidden="true">
                      <use href="#arrow" />
                    </svg>
                    <span className="sr-only">: How Can Machine Learning Enhance Business Operations?</span>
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
