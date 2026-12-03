// Co-Managed IT Services | SkyView Technology
// Converted from html/co-managed-it-services.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';
import TestimonialsSection from '../../components/home/TestimonialsSection.jsx';

export default function CoManagedItServicesPage() {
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
        </defs>
      </svg>{' '}
      <section className="hero-section" aria-labelledby="hero-title">
        <img
          className="hero-image"
          src={asset('images/hero-photo.webp')}
          width="1919"
          height="676"
          alt="Business colleagues working together on a laptop"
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
            Co-Managed IT
            <br />
            <span>Services</span>
          </h1>
          <p className="hero-description">
            SkyView Technology delivers flexible co-managed IT services that give your internal team the backup, tools,
            and visibility they need to succeed. We work alongside your staff to eliminate bottlenecks, fill knowledge
            gaps, and maintain peak system performance.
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
      <section className="overview-section section-pale" id="overview" aria-labelledby="overview-title">
        <div className="container">
          <div className="section-heading overview-heading overview-heading-long">
            <div>
              <p className="eyebrow">Expert support without losing control</p>
              <h2 id="overview-title">IT Support That Enhances Your Team's Capabilities</h2>
            </div>
            <p className="section-intro">
              Our IT services are never one-size-fits-all. Whether your team needs after-hours support, project help, or
              24/7 monitoring, we build a plan that complements their strengths and frees them to focus on high-value
              priorities.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <h3>Offload Daily Maintenance</h3>
              <p>Offload daily maintenance while your team drives innovation.</p>
            </article>
            <article className="feature-card">
              <h3>Fill Skill Gaps</h3>
              <p>Fill skill gaps with specialized co-managed IT services on demand.</p>
            </article>
            <article className="feature-card">
              <h3>Improve Response Times</h3>
              <p>
                Improve response times and reduce ticket backlogs. Extend coverage with 24/7 monitoring and alerting.
              </p>
            </article>
            <article className="feature-card">
              <h3>Keep Internal Control</h3>
              <p>Keep internal control while gaining expert-level support.</p>
            </article>
          </div>
        </div>
      </section>{' '}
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
      <section className="support-section" id="support" aria-labelledby="support-title">
        <img
          className="support-image"
          src={asset('images/support-team.webp')}
          width="1049"
          height="642"
          alt="Colleagues collaborating in a technology team"
          loading="lazy"
        />
        <div className="container support-inner">
          <div className="support-copy">
            <p className="eyebrow eyebrow-cyan">A flexible partnership</p>
            <h2 id="support-title">How We Strengthen Your Existing IT Team</h2>
            <p>
              Our goal is not to replace your staff—it is to empower them. We integrate seamlessly into your workflows
              and provide support that aligns with your pace, tools, and strategic goals.
            </p>
            <ul className="benefit-list">
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Shared Responsibility Model
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Flexible Coverage Plans
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Project and Ticket Support
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Unified Communication
              </li>
            </ul>
          </div>
        </div>
      </section>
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
      </section>{' '}
      <TestimonialsSection
        eyebrow={'Client Success'}
        title={'Listen to what our clients have to say.'}
        subtitle={'Technology promises are easy to make. Long-term relationships are harder to earn.'}
      />{' '}
      <section className="why-section section-white" id="why-skyview" aria-labelledby="why-title">
        <div className="container">
          <div className="section-heading why-heading">
            <div>
              <p className="eyebrow">Flexible co-managed services</p>
              <h2 id="why-title">Why Businesses Choose SkyView Technology</h2>
            </div>
            <p className="section-intro">
              SkyView Technology works as an extension of your IT team—not a replacement. We provide reliable,
              respectful, and responsive IT services that strengthen your in-house capabilities without interfering with
              your structure or process. Our co-managed plans are built on transparency, trust, and performance. With
              flat-rate pricing and proven results, we are the partner businesses rely on when internal teams need
              backup they can count on.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <h3>Shared Responsibility Model</h3>
              <p>
                You stay in control. We step in where needed—without overstepping or disrupting your internal ownership
                of IT.
              </p>
            </article>
            <article className="feature-card">
              <h3>Flexible Coverage Plans</h3>
              <p>
                We customize co-managed IT services to fit the hours, functions, or specialties your team lacks—not a
                generic MSP bundle.
              </p>
            </article>
            <article className="feature-card">
              <h3>Project and Ticket Support</h3>
              <p>
                We handle day-to-day tickets, major infrastructure projects, or strategic planning as your internal
                resources allow.
              </p>
            </article>
            <article className="feature-card">
              <h3>Unified Communication</h3>
              <p>
                We keep your team informed, involved, and in control through direct collaboration, shared systems, and
                real-time updates.
              </p>
            </article>
            <article className="feature-card">
              <h3>When Co-Managed IT Makes Sense</h3>
              <p>
                Your internal team knows your business—but that does not mean they have to do everything. If your IT
                staff is overworked, struggling to keep up with projects, or stuck in break-fix mode, co-managed IT
                services provide essential relief. Hiring new staff is expensive and slow. With SkyView, you get
                senior-level help instantly, without long onboarding or overhead. We support your team without
                displacing them, helping you scale IT operations smoothly and strategically.
              </p>
            </article>
          </div>
        </div>
      </section>{' '}
      <section className="why-section section-pale surface-alt-to-white" aria-labelledby="shared-responsibility-title">
        <div className="container">
          <div className="why-block">
            <div className="section-heading why-heading">
              <div>
                <p className="eyebrow">Shared responsibility</p>
                <h2 id="shared-responsibility-title">IT Services That Fill the Gaps, Not Replace the Team</h2>
              </div>
              <p className="section-intro">
                We support your goals, not our agenda. Our co-managed IT services provide just the right level of
                involvement—no more, no less.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <h3>Collaborative by Design</h3>
                <p>
                  We build strong working relationships with your staff based on shared tools, direct access, and open
                  communication.
                </p>
              </article>
              <article className="feature-card">
                <h3>Expertise on Demand</h3>
                <p>
                  We bring specialized skills in cybersecurity, cloud, and infrastructure so your team is never left
                  guessing.
                </p>
              </article>
              <article className="feature-card">
                <h3>Reliable Response Times</h3>
                <p>
                  We respond fast, keep you updated, and resolve issues without bottlenecks—whether you need daily help
                  or emergency support.
                </p>
              </article>
              <article className="feature-card">
                <h3>No Long-Term Commitments</h3>
                <p>
                  We earn your trust every month with responsive service, honest communication, and measurable
                  results—no locked-in contracts.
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
      <section className="faq-section surface-alt-to-white" id="faq" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <div className="faq-introduction">
            <p className="eyebrow">Frequently asked questions</p>
            <h2 id="faq-title">Co-Managed IT Services FAQ</h2>
            <div className="faq-contact">
              <h3>Keep your team in control</h3>
              <p>Talk with SkyView about co-managed support that fits your needs.</p>
              <Link className="button button-small button-outline-light" to="/appointment">
                Talk to our team
              </Link>
            </div>
          </div>
          <div className="faq-list">
            {' '}
            <details className="faq-item">
              <summary>
                How Do Co-Managed IT Services Work in Practice?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  We meet with your team to identify gaps, needs, and goals. Then we create a plan to cover support,
                  monitoring, projects, or other tasks they need help with—without interfering with their core role.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                What If My Team Only Needs Help Temporarily?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  That is fine. Our IT services are flexible. We can support your internal staff during large projects,
                  transitions, vacations, or peak demand periods without requiring a long-term commitment.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How Will We Coordinate With the Co-Managed Team?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  You will have direct access to our support staff, real-time communication tools, and shared ticketing
                  platforms. We work the way your team works.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                Will We Lose Control Over Our IT Decisions?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  No. You remain in charge. We act as a supportive partner—providing expert insight and action while
                  respecting your authority over your systems and priorities.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                Can You Work With Our Existing Tools and Vendors?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Yes. We integrate with the systems, vendors, and platforms you already use. Our co-managed IT services
                  are designed to support your environment, not replace it.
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
          alt="Mountain summit representing a strong support system"
          loading="lazy"
        />
        <div className="container quote-inner">
          <div className="quote-copy">
            <p className="eyebrow eyebrow-cyan">How can we help?</p>
            <h2 id="quote-title">Expert Support Without Losing Control</h2>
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
