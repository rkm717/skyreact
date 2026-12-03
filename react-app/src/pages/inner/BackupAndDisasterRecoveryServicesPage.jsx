// Backup and Disaster Recovery Services | SkyView Technology
// Converted from html/backup-and-disaster-recovery-services.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';
import TestimonialsSection from '../../components/home/TestimonialsSection.jsx';

export default function BackupAndDisasterRecoveryServicesPage() {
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
          src={asset('images/webp/card-managed-it.webp')}
          width="580"
          height="580"
          alt="Server equipment supporting data backup and recovery"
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
            <span className="hero-title-line">Backup and Disaster</span>
            <br />
            <span>Recovery Services</span>
          </h1>
          <p className="hero-description">
            When disaster strikes, you need a plan. We provide it. Every business assumes they'll be fine during an
            emergency. Most are wrong. We make sure you're not one of them.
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
              <p className="eyebrow">Continuity planning</p>
              <h2 id="overview-title">When the Worst Happens, Will Your Business Survive It?</h2>
            </div>
            <p className="section-intro">
              Hardware failures, cyberattacks, and natural disasters can stop a business without warning. SkyView helps
              you stay prepared with secure backups, practical recovery steps, and a clear plan for getting back to
              work. Without tested recovery, downtime can quickly become data loss, financial pressure, and damaged
              trust.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <h3>Prolonged Downtime</h3>
              <p>
                Each hour your systems remain offline, you're losing money. A single day could cost thousands in
                overheads, repairs, and lost revenue.
              </p>
            </article>
            <article className="feature-card">
              <h3>Legal Consequences</h3>
              <p>
                Backup and disaster recovery are required by many data protection laws. Noncompliance could result in
                audits, fines, and other steep penalties.
              </p>
            </article>
            <article className="feature-card">
              <h3>Permanent Data Loss</h3>
              <p>
                Without a tested backup strategy, data lost during an incident may not be recoverable. Client records,
                financial data, and even operational files can all be gone in an instant.
              </p>
            </article>
            <article className="feature-card">
              <h3>Reputational Damage</h3>
              <p>
                Clients and partners expect you to treat their sensitive information with care. A major incident erodes
                trust quickly, and the damage is often difficult to repair.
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
          src={asset('images/support-team.webp')}
          width="1049"
          height="642"
          alt="Team protecting business systems and data"
          loading="lazy"
        />
        <div className="container support-inner">
          <div className="support-copy">
            <p className="eyebrow eyebrow-cyan">Tested recovery</p>
            <h2 id="support-title">The Impact of a Real Backup and Recovery Plan</h2>
            <ul className="benefit-list">
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Stronger Continuity: When you have a thoroughly tested plan and multiple sets of backups, it's far more
                difficult for emergencies to catch you off-guard. Downtime is reduced and often avoided entirely.
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Better Relationships: Strong disaster recovery processes build trust with clients and partners. In the
                long term this helps you build lasting relationships, increasing your overall profitability.
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Rapid Recovery: Even when systems do go offline, they won't stay that way for long. Your business
                returns to normal operations earlier and with fewer losses.
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Improved Compliance: Our backup and disaster recovery solutions are always designed with your regulatory
                requirements in mind. Not only will you be compliant - you'll be able to prove it.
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
      <section className="why-section section-pale" id="recovery-services" aria-labelledby="recovery-title">
        <div className="container">
          <div className="why-block">
            <div className="section-heading why-heading">
              <div>
                <p className="eyebrow">Our services</p>
                <h2 id="recovery-title">Our Backup and Disaster Recovery Services</h2>
              </div>
              <p className="section-intro">
                A recovery plan works when the backup is available, tested, and supported by clear steps for what to do
                during an emergency.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-backup.webp')} width="70" height="70" alt="" />
                <h3>Data Backup Solutions</h3>
                <p>
                  Our secure, automated backup solutions eliminate the risk of human error. All backups are tested,
                  encrypted, monitored, and stored with redundancy. When you need them, they'll be there.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/solutions.webp')} width="70" height="70" alt="" />
                <h3>Disaster Recovery Planning</h3>
                <p>
                  We build practical disaster recovery strategies designed for the incidents you're most likely to
                  experience. During an emergency, everyone will understand what they should do, and when.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-cloud.webp')} width="70" height="70" alt="" />
                <h3>Cloud-Based Recovery Options</h3>
                <p>
                  On-site backups might seem sufficient… until an office fire wipes them out. We offer cloud-based
                  recovery solutions that ensure operations can continue even if your entire building vanishes
                  overnight.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/monitoring.webp')} width="70" height="70" alt="" />
                <h3>Regular Testing and Updates</h3>
                <p>
                  If your disaster recovery and backup solutions haven't been tested, they don't exist. We regularly
                  verify that everything works as it should, so you don't get any nasty surprises.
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
            <h2 id="faq-title">Backup and Disaster Recovery FAQ</h2>
            <div className="faq-contact">
              <h3>Start with a recovery assessment</h3>
              <p>Talk with SkyView about your backup and recovery needs.</p>
              <Link className="button button-small button-outline-light" to="/appointment">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="faq-list">
            {' '}
            <details className="faq-item">
              <summary>
                What is the Difference Between Backup and Disaster Recovery?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Disaster recovery refers to the complete process of healing from an incident that negatively impacts
                  operations (for example, a cyber-attack or natural disaster). Data backup is just one piece of this
                  puzzle. It prevents data loss by ensuring that a second copy of critical information is always
                  available.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                Why Do We Need a Disaster Backup and Recovery Strategy?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  A disaster backup and recovery strategy significantly reduces downtime, data loss, financial losses,
                  and even legal difficulties following a major incident. It also preserves trust in your company, which
                  helps maintain your long-term profitability.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How Often Should We Test Our Disaster Recovery Plan?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Your disaster recovery plan should be tested at least once per year, after any changes are made, and
                  immediately after an emergency has occurred (especially if anything went wrong).
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                What Should We Look for When Investing in Backup and Disaster Recovery Services?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  When searching for a backup and disaster recovery provider, always look for good communication skills,
                  a solid understanding of the local risks and regulations your business is subject to, and a proactive
                  approach.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                Can We Use Backup and Disaster Recovery Software Instead?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Backup and disaster recovery software can be a useful tool, but it will not replace human expertise.
                  If you must choose between expert support and a digital solution, the former is almost always the
                  better investment.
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
          alt="Mountain summit representing a prepared recovery plan"
          loading="lazy"
        />
        <div className="container quote-inner">
          <div className="quote-copy">
            <p className="eyebrow eyebrow-cyan">Plan before an incident</p>
            <h2 id="quote-title">You Need a Plan Now. Not Tomorrow.</h2>
            <p>
              When an incident occurs, it's already too late. Don't wait to discover the flaws in your disaster recovery
              strategy the hard way. Instead, let us help you protect what you've worked so hard to build. Whether you
              experience a minor hardware failure or a serious natural disaster, we'll keep you secure and operational.
            </p>
            <p>
              Not quite ready to take the leap? Start with a simple, obligation-free assessment. We'll show you exactly
              where your biggest weaknesses lie.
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
