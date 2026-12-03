// IT Vendor Management | SkyView Technology
// Converted from html/vendor-management.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';
import TestimonialsSection from '../../components/home/TestimonialsSection.jsx';

export default function VendorManagementPage() {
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
          src={asset('images/webp/making-it-work.webp')}
          width="1200"
          height="800"
          alt="Colleagues reviewing technology and vendor needs together"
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
            IT Vendor
            <br />
            <span>Management</span>
          </h1>
          <p className="hero-description">
            Stop chasing vendors. Start managing them. Somewhere between the fifth vendor login and the third
            auto-renewal, most businesses stop managing their vendors and start just surviving them. SkyView takes that
            whole relationship off your plate: the contracts, the renewals, the follow-up calls nobody has time for. Our
            team owns it, so you don't have to worry.
          </p>
          <div className="button-group">
            <Link className="button button-primary hero-button" to="/appointment">
              Book an IT Health Check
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
              <p className="eyebrow">Vendor management</p>
              <h2 id="overview-title">The Mess Behind Most Vendor Lists</h2>
            </div>
            <p className="section-intro">
              Most businesses don't set out to end up managing a dozen different vendors; It happens gradually: a new
              tool here, a compliance requirement there, until nobody remembers what's what. Good vendor management
              means having one clear view of every contract, subscription, and relationship, instead of piecing it
              together from old emails and expired logins.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <h3>Too Many Vendors</h3>
              <p>
                Someone on the team is holding it all together, usually alongside a full-time job that has nothing to do
                with vendor management.
              </p>
            </article>
            <article className="feature-card">
              <h3>Creeping Costs</h3>
              <p>
                Subscription pricing rises a little at a time, and without someone watching for it, the total spend
                quietly grows every year.
              </p>
            </article>
            <article className="feature-card">
              <h3>Automatic Renewals</h3>
              <p>
                Auto-renewal clauses slip past everyone until the invoice shows up for a service nobody remembers
                agreeing to keep.
              </p>
            </article>
            <article className="feature-card">
              <h3>Vendors That Underdeliver</h3>
              <p>
                A vendor stops performing the way they used to, but switching feels like more trouble than it's worth,
                so the business keeps paying for less.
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
      <section className="support-section" id="benefits" aria-labelledby="benefits-title">
        <img
          className="support-image"
          src={asset('images/support-team.webp')}
          width="1049"
          height="642"
          alt="Team discussing business operations"
          loading="lazy"
        />
        <div className="container support-inner">
          <div className="support-copy">
            <p className="eyebrow eyebrow-cyan">Business results</p>
            <h2 id="benefits-title">Why Vendor Management Earns Its Keep</h2>
            <p>
              Vendor relationship management is how a growing business makes sure every dollar spent on outside vendors
              moves the business forward, rather than just keeping the lights on.
            </p>
            <ul className="benefit-list">
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Keeps every vendor relationship tied to business goals, not just whatever was signed two years ago
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Builds a repeatable vendor management process instead of reacting vendor by vendor as issues come up
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Prevents vendor sprawl before it happens, so the list of tools and contracts doesn't quietly grow out of
                control
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Frees the team to focus on the work that actually grows the business, not chasing down vendor emails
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
      <section className="why-section section-pale" id="vendor-process" aria-labelledby="process-title">
        <div className="container">
          <div className="why-block">
            <div className="section-heading why-heading">
              <div>
                <p className="eyebrow">Vendor management process</p>
                <h2 id="process-title">Inside Our Vendor Management Process</h2>
              </div>
              <p className="section-intro">
                SkyView takes this seriously. We look at each vendor situation on its own terms, based on the contract,
                the risk, and the relationship.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <h3>Vendor Selection &amp; Onboarding</h3>
                <p>
                  Choosing the right vendor. Not every vendor is the right fit, even if they're the cheapest one. We
                  evaluate options against what your business needs, then handle onboarding so new vendors are set up
                  correctly the first time.
                </p>
              </article>
              <article className="feature-card">
                <h3>Contract Negotiation</h3>
                <p>
                  Contracts reviewed before they cost you. Every contract gets read before it's signed. We track renewal
                  dates, flag unfavorable terms, and negotiate directly with vendors on your behalf, using leverage most
                  SMBs don't have time to build on their own.
                </p>
              </article>
              <article className="feature-card">
                <h3>Compliance Monitoring</h3>
                <p>
                  Keeping vendors accountable to what they promised. A signed contract is only useful if the vendor
                  actually delivers against it. We check vendor performance on an ongoing basis and keep track of
                  compliance requirements tied to specific agreements.
                </p>
              </article>
              <article className="feature-card">
                <h3>Risk Management</h3>
                <p>
                  Knowing which vendors matter most if something breaks. Not every vendor carries the same weight if
                  things go wrong. We identify which relationships represent the highest risk, and build a plan for what
                  happens if a vendor underperforms, changes hands, or exits the relationship.
                </p>
              </article>
              <article className="feature-card">
                <h3>Ongoing Vendor Relationship Management</h3>
                <p>
                  One point of contact instead of five. Rather than juggling separate support lines and account
                  managers, you work with one team who already knows the vendors. That means real time visibility into
                  contract status and vendor health.
                </p>
              </article>
            </div>
          </div>
          <div className="why-block">
            <div className="section-heading why-heading section-heading-spaced">
              <div>
                <p className="eyebrow">How we work</p>
                <h2>SkyView: Our Agenda Is Your Agenda</h2>
              </div>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <h3>Independent By Choice</h3>
                <p>
                  Skyview is owner-operated, with no private equity backing and no outside growth targets to hit. That
                  means no pressure to recommend a vendor, a tool, or a renewal that doesn't serve you.
                </p>
              </article>
              <article className="feature-card">
                <h3>Honesty Over Hype</h3>
                <p>
                  If a vendor isn't worth keeping, that's what gets said. We operate as a consultant, not a salesperson,
                  which means the advice reflects what's actually true, even when it's simpler than expected.
                </p>
              </article>
              <article className="feature-card">
                <h3>One Familiar Team</h3>
                <p>
                  The person managing a client's vendors today is the same person managing them next year. There's no
                  rotating cast of account managers to catch up, and no explaining the same situation twice.
                </p>
              </article>
            </div>
          </div>
          <div className="why-block">
            <div className="section-heading why-heading section-heading-spaced">
              <div>
                <p className="eyebrow">Measured outcomes</p>
                <h2>Fewer Vendors = Better Numbers</h2>
              </div>
              <p className="section-intro">
                Vendor management needs to show up in results your business can measure, not just in a tidier
                spreadsheet. Here's how you'll notice the difference when we're in charge:
              </p>
            </div>
          </div>
          <ul className="benefit-list">
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check" />
              </svg>
              Lower vendor and subscription costs through regular review and renegotiation
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check" />
              </svg>
              Real cost savings from cutting tools and licenses nobody is using
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check" />
              </svg>
              Fewer compliance surprises tied to vendor contracts and renewal terms
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check" />
              </svg>
              Reduced risk from underperforming or unreliable vendors
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check" />
              </svg>
              More time back for the person who used to manage this alongside everything else
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check" />
              </svg>
              Clearer decisions about vendors, tied to business goals instead of habit
            </li>
          </ul>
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
            <h2 id="faq-title">IT Vendor Management Services: Frequently Asked Questions</h2>
            <div className="faq-contact">
              <h3>Ready to simplify vendor oversight?</h3>
              <p>Talk with SkyView about your vendor relationships and contracts.</p>
              <Link className="button button-small button-outline-light" to="/appointment">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="faq-list">
            {' '}
            <details className="faq-item">
              <summary>
                What is vendor management, and why is it important?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Vendor management is the process of ensuring vendors deliver what they promised, on the terms that
                  were agreed to. It matters because most businesses don't have the time to track every contract,
                  renewal, and performance issue across a growing list of vendors. Without it, small problems like a
                  missed renewal or a quiet price increase tend to go unnoticed until they've already cost something.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                What factors should I consider in technology vendor management?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  The main factors are contract terms, compliance requirements, and the potential risks tied to each
                  vendor relationship. It also helps to look at how a vendor has actually performed over time, not just
                  what was promised at the start. Cost matters too, but it should be weighed against reliability and how
                  well the vendor fits business operations.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How do your services help manage vendor relationships?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  We act as the single point of contact for a client's vendors, so there's one team keeping track of
                  contract management, renewals, and performance management instead of five separate conversations
                  happening in isolation. That gives clients real time visibility into where things stand with every
                  vendor, without having to ask around to find out.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How do you manage vendor contracts?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Every contract gets reviewed before it's signed, with a clear read on the terms and risk mitigation.
                  From there, we track renewal dates and follow up ahead of time, so nothing auto-renews without a
                  conversation first. If terms need renegotiating, we handle that directly with the vendor on the
                  client's behalf.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                Do your vendor management services include technology procurement?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Yes. We help evaluate and select the right vendor for a given need, which often functions as an
                  extension of a client's own procurement teams rather than a replacement for them. That includes
                  comparing options, checking references, and making sure a new vendor is set up correctly from the
                  start.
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
          alt="Mountain summit representing steady vendor relationships"
          loading="lazy"
        />
        <div className="container quote-inner">
          <div className="quote-copy">
            <p className="eyebrow eyebrow-cyan">IT vendor management</p>
            <h2 id="quote-title">We Treat Vendor Management As More Than Paperwork</h2>
            <p>
              Every vendor management system works best when it's treated the way SkyView treats everything else: as a
              relationship built on plain talk and steady follow-through. That's the same approach behind every part of
              our work, whether it's a network, a security setup, or a stack of vendor contracts nobody's looked at in
              years. Our goal has never been to sell more. It's to understand your business well enough to make it run
              better.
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
