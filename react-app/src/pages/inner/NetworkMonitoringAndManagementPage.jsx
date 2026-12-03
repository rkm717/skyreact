// Network Monitoring and Management | SkyView Technology
// Converted from html/network-monitoring-and-management.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';
import TestimonialsSection from '../../components/home/TestimonialsSection.jsx';

export default function NetworkMonitoringAndManagementPage() {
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
          src={asset('images/webp/service-tech.webp')}
          width="1200"
          height="800"
          alt="IT professional monitoring network systems"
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
            <span className="hero-title-line">Network Monitoring</span>
            <br />
            <span>and Management</span>
          </h1>
          <p className="hero-description">
            Somewhere between “the network is fine” and “the network just went down,” there's a warning that usually
            gets missed. We pay attention so that warning doesn't catch you off guard. That's been the job since we
            started, long before “network monitoring” became something everyone claimed to offer.
          </p>
          <div className="button-group">
            <Link className="button button-primary hero-button" to="/appointment">
              Book a Network Health Check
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
              <p className="eyebrow">Network visibility</p>
              <h2 id="overview-title">Small Problems Grow in the Dark</h2>
            </div>
            <p className="section-intro">
              Most businesses don't notice a network problem until it interrupts something important. By then, the
              slowdown, the outage, or the security gap has already cost time or money (usually both).
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <h3>Slow Connections</h3>
              <p>Connections that slow down at the worst possible moment.</p>
            </article>
            <article className="feature-card">
              <h3>No Real-Time Visibility</h3>
              <p>No real-time visibility into what's happening across your network.</p>
            </article>
            <article className="feature-card">
              <h3>Suspicious Activity</h3>
              <p>Suspicious activities that go unnoticed for days or weeks.</p>
            </article>
            <article className="feature-card">
              <h3>Bandwidth Spikes</h3>
              <p>
                Bandwidth usage that spikes with no clear explanation. Cyber threats that slip past outdated or
                unmonitored defenses.
              </p>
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
          src={asset('images/webp/card-managed-it.webp')}
          width="580"
          height="580"
          alt="Network server equipment"
          loading="lazy"
        />
        <div className="container support-inner">
          <div className="support-copy">
            <p className="eyebrow eyebrow-cyan">Proactive oversight</p>
            <h2 id="support-title">A Second Set of Eyes on Everything</h2>
            <p>
              You shouldn't have to be a network expert to feel safe running your business. Skyview is here to take that
              weight off your plate.
            </p>
            <ul className="benefit-list">
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                We watch, so you don't have to. Our team monitors your network around the clock, catching problems
                before they turn into outages.
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                We spot trouble early. Suspicious activities get flagged and investigated right away, not discovered
                after the damage is done.
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                We keep things moving. When bandwidth usage or performance dips, we find the cause and fix it, often
                before you notice anything was wrong.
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
      <section className="why-section section-pale" id="network-services" aria-labelledby="network-title">
        <div className="container">
          <div className="why-block">
            <div className="section-heading why-heading">
              <div>
                <p className="eyebrow">Secure network environment</p>
                <h2 id="network-title">The Work Behind a Secure Network Environment</h2>
              </div>
              <p className="section-intro">
                Our network monitoring and management services show up in how your business operates day-to-day.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/monitoring.webp')} width="70" height="70" alt="" />
                <h3>Network Monitoring</h3>
                <p>
                  Eyes on your network, all day, every day. We provide real-time visibility into your systems, whether
                  they live on-site, in the cloud, or across multiple data centers. If something looks off, we know
                  before it becomes a bigger problem.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/remote-support.webp')} width="70" height="70" alt="" />
                <h3>Network Optimization</h3>
                <p>
                  A network that keeps up with your business. We manage bandwidth usage so your most important
                  applications get priority, and we keep an eye on application performance so your team isn't stuck
                  waiting on slow tools.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-security.webp')} width="70" height="70" alt="" />
                <h3>Network Security Monitoring</h3>
                <p>
                  Ongoing, up-to-date protection. Our network security management includes continuous monitoring for
                  suspicious activities and threat intelligence built into how we watch your systems. This is the kind
                  of coverage businesses rely on.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/solutions.webp')} width="70" height="70" alt="" />
                <h3>Reporting &amp; Insights</h3>
                <p>
                  Clear answers, not raw data dumps. You'll get regular reports that translate what's happening on your
                  network into plain language. This helps you understand your security posture, compliance actions, and
                  cyber insurance requirements.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>{' '}
      <section className="why-section section-white network-outcomes-section" aria-labelledby="network-outcomes-title">
        <div className="container network-outcomes-layout">
          <div className="network-outcomes-copy">
            <div className="section-heading why-heading">
              <div>
                <p className="eyebrow">Network management outcomes</p>
                <h2 id="network-outcomes-title">What Our Steady Network Management Brings You</h2>
              </div>
            </div>
            <ul className="benefit-list">
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Fewer surprises, because problems are caught before they spread
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Faster response time when something does go wrong
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                A stronger security posture that holds up as threats change
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Actionable insights you can use to make real decisions, not just data to look at
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                A network resource that scales as your team, tools, and locations grow
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                The same reliability whether you're a small office or a full enterprise network
              </li>
            </ul>
          </div>
          <div className="network-outcomes-visual">
            <img
              src={asset('images/webp/card-managed-it.webp')}
              width="580"
              height="580"
              alt="Network server equipment being monitored"
              loading="lazy"
            />
            <div className="network-outcomes-badge">
              <strong>Always watching</strong>
              <span>Proactive network visibility</span>
            </div>
          </div>
        </div>
      </section>{' '}
      <section className="why-section section-pale" aria-labelledby="expert-service-title">
        <div className="container">
          <div className="why-block">
            <div className="section-heading why-heading">
              <div>
                <p className="eyebrow">Expert service</p>
                <h2 id="expert-service-title">SkyView: 25+ Years of Expert Service</h2>
              </div>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <h3>Owner-Operated</h3>
                <p>
                  We're not owned by outside investors looking for a quick return. That means no pressure to upsell you
                  or raise prices just to hit someone else's targets.
                </p>
              </article>
              <article className="feature-card">
                <h3>Honest Advice</h3>
                <p>
                  We'll tell you what your managed network needs, including the parts you might not want to hear. If you
                  decide to skip something, that's your call, but you'll always know the risk.
                </p>
              </article>
              <article className="feature-card">
                <h3>Real People</h3>
                <p>
                  You won't get bounced between departments or talk to someone new every time. You'll work with
                  engineers who already know your network and your business.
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
      <section className="faq-section" id="faq" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <div className="faq-introduction">
            <p className="eyebrow">Frequently asked questions</p>
            <h2 id="faq-title">Network Monitoring and Management Services: FAQ</h2>
            <div className="faq-contact">
              <h3>Want to test your network?</h3>
              <p>Talk with SkyView about visibility, performance, and security.</p>
              <Link className="button button-small button-outline-light" to="/appointment">
                Book a Health Check
              </Link>
            </div>
          </div>
          <div className="faq-list">
            {' '}
            <details className="faq-item">
              <summary>
                What is network monitoring and management, and why is it important?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Network monitoring and management is the ongoing practice of watching your network's performance and
                  security, then acting on what's found. Without it, an outage, security gap, or slowdown often goes
                  unnoticed until it's already affecting your team or your customers.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How do network monitoring solutions differ from network security management?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Network monitoring solutions focus on visibility, tracking performance, uptime, and bandwidth usage
                  across your network. Network security management is more specific to protection, covering access
                  control, threat intelligence, and response to suspicious activities.
                </p>
                <p>
                  The two work best together, since visibility without security leaves gaps, and security without
                  visibility leaves you uncertain.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How do you optimize network infrastructure?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Optimization starts with visibility into what's happening on your network. We look at bandwidth usage
                  and application performance to find what's slowing things down, then make targeted adjustments such as
                  reallocating resources to priority applications or resolving configuration issues causing delays.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                Do your services apply to hybrid work environments?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Yes. Whether your team works onsite, at home, or splits time between locations, our approach to
                  network monitoring and management is built for that kind of network environment. A hybrid setup
                  doesn't reduce what needs to be watched. If anything, it adds more places for problems to hide.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                Do your services align with compliance requirements?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Our monitoring and reporting support many common compliance needs, including documentation often
                  requested for cyber insurance reviews. Requirements vary by industry, though, so we recommend a direct
                  conversation about your specific obligations to confirm exactly how our services fit.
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
          alt="Mountain summit representing reliable network operations"
          loading="lazy"
        />
        <div className="container quote-inner">
          <div className="quote-copy">
            <p className="eyebrow eyebrow-cyan">Network health check</p>
            <h2 id="quote-title">Put Your Network to the Test</h2>
            <p>
              Somewhere on your network right now, something is either working fine or slowly falling apart, and most
              businesses have no way to tell which. Skyview has spent over two decades being the ones who can tell the
              difference.
            </p>
            <p>If your network needs someone paying closer attention to it, we're ready to have that conversation.</p>
            <div className="button-group">
              <Link className="button button-cyan" to="/appointment">
                Book a Network Health Check{' '}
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
