// Managed IT Services | SkyView Technology
// Converted from html/managed-it-services.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';
import TestimonialsSection from '../../components/home/TestimonialsSection.jsx';

export default function ManagedItServicesPage() {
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
          alt="Business colleagues discussing technology"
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
            Managed IT
            <br />
            <span>Services</span>
          </h1>
          <p className="hero-description">
            Finally: IT that just works. At SkyView Technology, we align every IT project with your business priorities,
            delivering solutions that are efficient, timely, and built to support your long-term success.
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
              <p className="eyebrow">Managed IT services</p>
              <h2 id="overview-title">Tired of IT Issues? Let's Fix That</h2>
            </div>
            <p className="section-intro">
              For many growing businesses, IT starts small. A server in a cupboard. A cloud service subscription.
              Someone internally who is "good with computers." Over time, it becomes harder to manage. Small issues
              begin to interrupt the day. None of it feels major on its own, but together, it pulls people away from
              their real responsibilities. SkyView Technology's managed IT services are here to solve these woes. We
              support day-to-day work, reduce downtime, and provide a stable foundation for growth. You'll understand
              what you are paying for, and see how it connects to productivity, risk reduction, and customer
              satisfaction. If IT feels like one more thing on your list, something in the service delivery model needs
              attention.
            </p>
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
      <section className="support-section" id="management" aria-labelledby="management-title">
        <img
          className="support-image"
          src={asset('images/hero-photo.webp')}
          width="1919"
          height="676"
          alt="Business colleagues discussing technology"
          loading="lazy"
        />
        <div className="container support-inner">
          <div className="support-copy">
            <p className="eyebrow eyebrow-cyan">Structured ongoing support</p>
            <h2 id="management-title">What IT Management Should Look Like</h2>
            <p>
              Our managed IT is not just a help desk. It is structured, ongoing support that keeps systems stable,
              secure, and aligned to your business goals. We combine responsive support with proactive oversight. This
              brings together day-to-day assistance, network monitoring, data backup, and planning under one clear
              agreement.
            </p>
            <p>Our IT service management will:</p>
            <ul className="benefit-list">
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Reduce downtime through proactive network monitoring
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Support staff in real time
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Protect your data with secure, tested data backup
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Provide predictable, cost effective subscription models
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Align IT decisions to business goals
              </li>
            </ul>
          </div>
        </div>
      </section>{' '}
      <TestimonialsSection
        eyebrow={'Client Success'}
        title={'Listen to what our clients have to say.'}
        subtitle={'Technology promises are easy to make. Long-term relationships are harder to earn.'}
      />{' '}
      <section className="why-section section-pale" id="core-services" aria-labelledby="core-title">
        <div className="container">
          <div className="why-block">
            <div className="section-heading why-heading">
              <div>
                <p className="eyebrow">Coordinated IT services</p>
                <h2 id="core-title">Our Core IT Services: Everything You Need</h2>
              </div>
              <p className="section-intro">
                We deliver a wide range of IT projects. These often involve multiple systems, vendors, and internal
                teams, which is why structured IT project management consulting services are important.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/quick-response.webp')} width="70" height="70" alt="" />
                <h3>IT Help Desk</h3>
                <p>
                  Direct access to people who know your systems. Our IT help desk is the front line of your managed IT
                  services. Your team can call or email for support and speak to a familiar engineer who understands
                  your environment. We resolve day-to-day issues quickly and keep you informed in plain English. This
                  keeps your staff productive and reduces downtime.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/monitoring.webp')} width="70" height="70" alt="" />
                <h3>Monitoring &amp; Management</h3>
                <p>
                  Proactive oversight that keeps systems steady. We provide continuous network monitoring and system
                  management across servers, devices, and cloud service platforms. Updates, patches, and performance
                  checks are handled as part of your managed services agreement. The aim is simple: identify and resolve
                  issues before they interrupt your business.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-security.webp')} width="70" height="70" alt="" />
                <h3>Cybersecurity &amp; Compliance</h3>
                <p>
                  Practical protection aligned to your risk. Security should be proportionate and well managed. We
                  implement layered protections, access controls, and policy guidance that suit your size and sector. As
                  your managed service provider (MSP), we help you meet compliance requirements and reduce exposure to
                  data loss or disruption.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-cloud.webp')} width="70" height="70" alt="" />
                <h3>Cloud Computing Services</h3>
                <p>
                  Stable, well-managed cloud environments. We support Azure, Microsoft 365, hybrid infrastructures, and
                  wider cloud computing needs. From user management to cloud service optimization, we ensure your
                  systems are configured correctly and maintained over time.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-backup.webp')} width="70" height="70" alt="" />
                <h3>Backup &amp; Disaster Recovery</h3>
                <p>
                  Reliable data backup and clear recovery plans. Data backup is not just about storing copies. It is
                  about knowing they work. We manage secure backups, test recovery processes, and document clear
                  disaster recovery steps. If an incident occurs, you have a structured plan designed to reduce downtime
                  and protect business continuity.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/remote-support.webp')} width="70" height="70" alt="" />
                <h3>Remote &amp; Onsite Support</h3>
                <p>
                  Flexible support, wherever it is needed. Most issues can be resolved remotely in real time. When
                  hands-on support is required, our engineers attend onsite in Chicago, Charlotte, and Charleston. This
                  combination ensures smooth service delivery across a wide range of situations, whether you operate
                  from a single office or multiple locations.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-vcio.webp')} width="70" height="70" alt="" />
                <h3>vCIO &amp; IT Planning</h3>
                <p>
                  Ongoing guidance, not just technical support. Our vCIO service brings structured IT planning into your
                  managed IT model. We review performance, budgets, risks, and upcoming projects. IT decisions are
                  aligned to business goals, with clear options and transparent costs. This supports long term stability
                  and continuous improvement.
                </p>
              </article>
            </div>
          </div>
          <div className="why-block">
            <div className="section-heading why-heading section-heading-spaced">
              <div>
                <p className="eyebrow">People and standards</p>
                <h2>SkyView Technology: Consistent People. Consistent Standards.</h2>
              </div>
              <p className="section-intro">
                Many businesses have experienced managed services that feel distant or transactional. Tickets are
                logged. Reports are sent. Conversations are limited. That is not how we work.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <h3>Tailored, Not Templated</h3>
                <p>
                  We design managed IT services around how you operate, the systems you rely on, and the risks you face.
                  There are no pre-set bundles. We work to understand your environment before recommending changes.
                </p>
              </article>
              <article className="feature-card">
                <h3>Proactive, Not Reactive</h3>
                <p>
                  Ongoing network monitoring, maintenance schedules, and regular reviews are part of how we deliver
                  managed IT. Problems are addressed early where possible, and planning is continuous, not occasional.
                </p>
              </article>
              <article className="feature-card">
                <h3>Independent &amp; Integrity-Led</h3>
                <p>
                  As an independent MSP, our recommendations are based on what suits your organization. Not vendor
                  targets or investor pressure. If something is not necessary, we will say so.
                </p>
              </article>
              <article className="feature-card">
                <h3>Hands-On &amp; Human</h3>
                <p>
                  You work with engineers who become familiar with your systems and your staff. Over time, the
                  relationship feels less like an outsourced contract and more like an extension of your team.
                </p>
              </article>
            </div>
          </div>
          <div className="why-block">
            <div className="section-heading why-heading section-heading-spaced">
              <div>
                <p className="eyebrow">IT depth without internal headcount</p>
                <h2>IT Depth Without Internal Headcount</h2>
              </div>
              <p className="section-intro">
                One person cannot cover every area of managed IT. You need day-to-day support, compliance oversight,
                cloud computing experience, strategic planning expertise — the list goes on. With SkyView's managed IT
                services, you gain access to an experienced team through a structured, predictable model. This includes:
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <h3>Full-Team Coverage</h3>
                <p>A full team covering support, security, cloud computing, and planning.</p>
              </article>
              <article className="feature-card">
                <h3>No Hiring Overhead</h3>
                <p>No recruitment, training, or HR overhead.</p>
              </article>
              <article className="feature-card">
                <h3>Predictable Costs</h3>
                <p>Predictable subscription models with transparent monthly costs.</p>
              </article>
              <article className="feature-card">
                <h3>Continuity</h3>
                <p>
                  Cover for holidays, sickness, and staff turnover. A wider range of skills than a single internal hire.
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
            <h2 id="faq-title">Managed IT Services: Frequently Asked Questions</h2>
            <div className="faq-contact">
              <h3>Want to discuss your IT model?</h3>
              <p>Talk with the SkyView team about managed IT support.</p>
              <Link className="button button-small button-outline-light" to="/appointment">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="faq-list">
            {' '}
            <details className="faq-item">
              <summary>
                What are the advantages of outsourcing IT management?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Outsourcing IT management gives you access to a broader team of skills than a single internal hire can
                  provide. Through structured managed IT services, you gain help desk support, proactive network
                  monitoring, cybersecurity oversight, cloud service management, and ongoing planning under one
                  agreement.
                </p>
                <p>
                  It is also more cost-effective for many growing businesses. Subscription models create predictable
                  monthly costs, often delivering cost savings compared to hiring, training, and retaining internal IT
                  staff.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How can I find reliable IT support near my location?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Start by looking for a managed service provider with a strong local presence and a clear service
                  model. Reliable support should offer both remote and onsite assistance, secure solutions, and
                  transparent pricing.
                </p>
                <p>Ask practical questions:</p>
                <p>Who answers the phone?</p>
                <p>Will we work with a consistent team?</p>
                <p>How do you handle network monitoring and data backup?</p>
                <p>How often do you review performance and planning?</p>
                <p>Look for plain-English answers. Reliable managed support should feel structured and approachable.</p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                What services do managed service providers typically offer?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Most MSPs offer a wide range of services that combine day-to-day support with proactive oversight.
                </p>
                <p>
                  These commonly include: help desk support; network monitoring and system maintenance; cybersecurity
                  and compliance controls; cloud computing and Microsoft 365 support; data backup and disaster recovery;
                  and vendor management and IT planning.
                </p>
                <p>
                  The difference is not just in the list of services offered, but in how they are delivered. Effective
                  managed services integrate these elements into one coordinated approach.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How does IT service management improve business operations?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>IT service management brings structure and consistency to how technology is supported.</p>
                <p>
                  Instead of reacting to issues as they arise, managed IT services use monitoring, documentation,
                  scheduled maintenance, and regular reviews to prevent problems. This helps reduce downtime and keeps
                  staff productive.
                </p>
                <p>
                  It also improves visibility. Clear reporting and defined service levels allow leadership teams to see
                  how IT spend connects to performance, risk reduction, and customer satisfaction.
                </p>
                <p>
                  Over time, this reduces costs by preventing major incidents and avoiding reactive spending. The result
                  is steadier operations and more predictable outcomes.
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
          alt="Mountain summit representing stable business operations"
          loading="lazy"
        />
        <div className="container quote-inner">
          <div className="quote-copy">
            <p className="eyebrow eyebrow-cyan">Managed IT services</p>
            <h2 id="quote-title">Dependable IT. No Drama.</h2>
            <p>Managed IT should make your business more stable, not more complicated.</p>
            <p>
              At SkyView, we provide managed IT services that combine day-to-day support, proactive monitoring,
              cybersecurity, cloud service management, and long-term planning in one structured model. We reduce
              downtime, protect your data, and give you clear visibility into what you are paying for and why.
            </p>
            <p>
              You retain control and visibility. We provide the structure, accountability, and service delivery of a
              managed service provider that operates like part of your organization.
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
