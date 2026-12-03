// Virtual CIO Services | SkyView Technology
// Converted from html/vcio-services.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';
import TestimonialsSection from '../../components/home/TestimonialsSection.jsx';

export default function VcioServicesPage() {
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
          src={asset('images/webp/hero-office.webp')}
          width="1920"
          height="640"
          alt="SkyView Technology office"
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
            Virtual CIO
            <br />
            <span>Services</span>
          </h1>{' '}
          <p className="hero-description">
            Strategic IT guidance for growing businesses. Our vCIO services provide structured guidance to help
            leadership teams plan, review, stabilize, and improve their technology environment over time.
          </p>{' '}
          <div className="button-group">
            <Link className="button button-primary hero-button" to="/appointment">
              Book an IT Health Check
            </Link>
            <Link className="button button-outline hero-button" to="/get-a-quote">
              Get a Quote
            </Link>
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="overview-section section-pale" id="overview" aria-labelledby="overview-title">
        {' '}
        <div className="container">
          {' '}
          <div className="section-heading overview-heading overview-heading-long">
            <div>
              <p className="eyebrow">Strategic IT guidance</p>
              <h2 id="overview-title">When IT Decisions Become Business Decisions</h2>
            </div>
            <p className="section-intro">
              Most businesses do not build their technology environment from a long-term strategy. Systems are usually
              added as the business grows, which can create an environment that is difficult to manage and even harder
              to evaluate. If you're asking these questions, you need virtual Chief Information Officer (vCIO) services:
              the strategic leadership of a senior technology executive, without hiring a full-time CIO.
            </p>
          </div>{' '}
          <div className="feature-grid">
            <article className="feature-card">
              <img
                className="feature-icon feature-icon-tiled"
                src={asset('images/icon-years.webp')}
                width="70"
                height="70"
                alt=""
              />
              <h3>Are we spending the right amount on IT?</h3>
            </article>
            <article className="feature-card">
              <img className="feature-icon" src={asset('images/icon-security.webp')} width="70" height="70" alt="" />
              <h3>Is our technology infrastructure secure enough for the risks we face?</h3>
            </article>
            <article className="feature-card">
              <img className="feature-icon" src={asset('images/icon-backup.webp')} width="70" height="70" alt="" />
              <h3>Are we prepared for downtime, cyber incidents, or compliance requirements?</h3>
            </article>
            <article className="feature-card">
              <img className="feature-icon" src={asset('images/solutions.webp')} width="70" height="70" alt="" />
              <h3>Which technology initiatives will genuinely support the next stage of growth?</h3>
            </article>
          </div>{' '}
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
      </section>
      <section className="support-section" id="strategic-layer" aria-labelledby="strategic-layer-title">
        <img
          className="support-image"
          src={asset('images/process.webp')}
          width="710"
          height="513"
          alt="Colleagues discussing plans around a laptop"
          loading="lazy"
        />
        <div className="container support-inner">
          <div className="support-copy">
            <p className="eyebrow eyebrow-cyan">The strategic layer</p>
            <h2 id="strategic-layer-title">The Strategic Layer Behind Your Technology Decisions</h2>
            <p>
              The purpose of our virtual CIO consulting services is straightforward: technology decisions are guided by
              business priorities rather than made haphazardly. Your vCIO will:
            </p>
            <ul className="benefit-list">
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Plan long-term technology strategy
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Evaluate technology initiatives and infrastructure upgrades
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Develop a structured technology roadmap
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Support vendor selection and contract decisions
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Provide strategic guidance for leadership and board discussions
              </li>
            </ul>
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
      </section>{' '}
      <TestimonialsSection
        eyebrow={'Client Success'}
        title={'Listen to what our clients have to say.'}
        subtitle={'Technology promises are easy to make. Long-term relationships are harder to earn.'}
      />{' '}
      <section
        className="why-section section-pale"
        id="vcio-responsibilities"
        aria-labelledby="vcio-responsibilities-title"
      >
        <div className="container">
          <div className="vcio-services-block">
            <div className="section-heading why-heading">
              <div>
                <p className="eyebrow">vCIO responsibilities</p>
                <h2 id="vcio-responsibilities-title">Our vCIO Services: Turning Strategy Into Action</h2>
              </div>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-managed.webp')} width="70" height="70" alt="" />
                <h3>Technology Roadmap</h3>
                <p>
                  Covers IT upgrades, security improvements, and modernization initiatives, helping leadership
                  understand which initiatives are approaching and how they align with business goals.
                </p>
              </article>
              <article className="feature-card">
                <img
                  className="feature-icon feature-icon-tiled"
                  src={asset('images/icon-years.webp')}
                  width="70"
                  height="70"
                  alt=""
                />
                <h3>IT Budget Forecasts</h3>
                <p>
                  Structured forecasts help leaders anticipate upcoming costs, often with multiple options for major
                  investments to evaluate timing, risk, and operational impact.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-security.webp')} width="70" height="70" alt="" />
                <h3>Risk &amp; Security Summaries</h3>
                <p>
                  Address infrastructure resilience, cybersecurity posture, and risk management, along with business
                  continuity and disaster recovery planning.
                </p>
              </article>
              <article className="feature-card">
                <img
                  className="feature-icon"
                  src={asset('images/customer-service.webp')}
                  width="70"
                  height="70"
                  alt=""
                />
                <h3>Vendor &amp; Technology Guidance</h3>
                <p>
                  Vendor selection, contract reviews, and recommendations on the broader technology infrastructure, so
                  each decision supports the long-term strategy.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-vcio.webp')} width="70" height="70" alt="" />
                <h3>Leadership-Level Reports</h3>
                <p>
                  Reporting designed to support conversations with CFOs and executive teams, helping leadership evaluate
                  technology investments, operational risks, and upcoming projects.
                </p>
              </article>
            </div>
          </div>
          <div className="section-heading section-heading-spaced">
            <div>
              <p className="eyebrow">Business impact</p>
              <h2>The Business Impact of Virtual CIO Services</h2>
            </div>
            <p className="section-intro">
              The purpose of our vCIO consulting services is to help leadership teams manage technology in a way that
              supports the wider organization.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <h3>Better Cost Control</h3>
              <p>
                Technology spending becomes easier to understand and plan. A structured technology roadmap lets
                leadership see upcoming investments before they occur.
              </p>
            </article>
            <article className="feature-card">
              <h3>Clearer Risk Management</h3>
              <p>
                Security priorities, compliance considerations, and infrastructure changes are discussed in relation to
                operational impact, regulatory obligations, and cost exposure.
              </p>
            </article>
            <article className="feature-card">
              <h3>Reduced Downtime</h3>
              <p>
                Potential weak points are identified earlier. Improvements to systems, monitoring, and disaster recovery
                plans help reduce the likelihood and impact of downtime.
              </p>
            </article>
          </div>
          <div className="vcio-strategy-block">
            <div className="section-heading section-heading-spaced">
              <div>
                <p className="eyebrow">IT strategy and leadership</p>
                <h2>Connecting IT Strategy With Business Leadership</h2>
              </div>
              <p className="section-intro">
                SkyView's IT strategy planning and vCIO services help leadership teams evaluate technology decisions in
                practical business terms, translating technical discussions into the areas that matter to executives and
                finance leaders.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <h3>Cost control and IT budget planning</h3>
              </article>
              <article className="feature-card">
                <h3>Operational impact and downtime risk</h3>
              </article>
              <article className="feature-card">
                <h3>Compliance and risk management priorities</h3>
              </article>
              <article className="feature-card">
                <h3>Long-term technology infrastructure planning</h3>
              </article>
            </div>
          </div>
          <div className="section-heading section-heading-spaced">
            <div>
              <p className="eyebrow">Our approach</p>
              <h2>A Practical Approach to Virtual CIO Consulting</h2>
            </div>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <h3>Proactive, Not Reactive</h3>
              <p>
                We emphasize forward planning through structured reviews and ongoing evaluation of infrastructure and
                security priorities, improving reliability so technology supports daily operations.
              </p>
            </article>
            <article className="feature-card">
              <h3>Clear Communication</h3>
              <p>
                We explain recommendations in plain language. Budget discussions and risk priorities are presented in
                practical terms, so leaders can evaluate options without technical interpretation.
              </p>
            </article>
            <article className="feature-card">
              <h3>Hands-On Partnership</h3>
              <p>
                Our vCIOs become familiar with each client's environment, vendors, and operational priorities. Over
                time, the relationship feels like an extension of your internal leadership team.
              </p>
            </article>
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
            <h2 id="faq-title">Virtual CIO Services FAQ</h2>
            <div className="faq-contact">
              <h3>Ready for clearer IT planning?</h3>
              <p>Talk with SkyView about your technology strategy, budget, and risk priorities.</p>
              <Link className="button button-small button-outline-light" to="/appointment">
                Book an IT Health Check
              </Link>
            </div>
          </div>
          <div className="faq-list">
            {' '}
            <details className="faq-item">
              <summary>
                What are the benefits of hiring a virtual CIO?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Hiring virtual CIO services gives businesses access to experienced technology leadership without the
                  cost of hiring a full-time Chief Information Officer (CIO). A vCIO helps develop a clear technology
                  strategy, manage risk, plan IT budgets, and guide major technology decisions.
                </p>
                <p>
                  The result is more predictable IT spending, stronger risk management, and a technology environment
                  that better supports the organization.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How can virtual IT consulting improve my business operations?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Virtual CIO consulting services help connect technology decisions directly to how the business runs.
                  Instead of reacting to IT issues, leadership gains structured planning around infrastructure,
                  security, and future technology initiatives. This often improves system reliability, supports smoother
                  business operations, and helps teams make informed decisions about technology investments.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                What services does a virtual Chief Information Officer provide?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  A virtual CIO provides strategic IT leadership and planning. Typical vCIO services include technology
                  strategy development, long-term technology roadmap planning, IT budget forecasting, vendor selection
                  and contract evaluation, risk management and security prioritization, business continuity and disaster
                  recovery planning, and leadership and board-level reporting.
                </p>
                <p>
                  These services help ensure the technology infrastructure supports both current operations and future
                  growth.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How does a virtual CIO differ from traditional IT management?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Traditional IT management usually focuses on day-to-day support such as helpdesk services, system
                  maintenance, and troubleshooting.
                </p>
                <p>
                  Virtual CIO consulting focuses on strategy and leadership. A vCIO helps leadership teams plan
                  long-term technology initiatives, evaluate infrastructure decisions, manage risk, and align IT
                  investments with business priorities. Both roles are important, but they serve different purposes.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                What should I look for in a virtual CIO service provider?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Look for a provider that combines strategic experience with practical guidance. Key qualities include
                  experience supporting businesses of a similar size, the ability to explain technology decisions in
                  plain language, structured IT strategy planning and vCIO guidance, transparency around budgets and
                  recommendations, and a long-term approach to technology infrastructure and risk management.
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
          alt="Mountain summit representing a clearer IT strategy"
          loading="lazy"
        />
        <div className="container quote-inner">
          <div className="quote-copy">
            <p className="eyebrow eyebrow-cyan">Start building your strategy</p>
            <h2 id="quote-title">Start Building a Clearer IT Strategy</h2>
            <p>
              Systems support revenue, operations, security, and customer service. When those systems are not planned
              carefully, the impact is felt across the entire business. Through virtual CIO services, leadership teams
              gain practical guidance on technology strategy, vendor decisions, technology planning, and risk
              management. What makes the difference is how that guidance is delivered.
            </p>
            <div className="button-group">
              <Link className="button button-cyan" to="/appointment">
                Book an IT Health Check{' '}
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
