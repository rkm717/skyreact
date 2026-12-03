// Work From Home IT Support | SkyView Technology
// Converted from html/work-from-home-support.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';
import TestimonialsSection from '../../components/home/TestimonialsSection.jsx';

export default function WorkFromHomeSupportPage() {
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
          src={asset('images/webp/service-hero.webp')}
          width="1366"
          height="768"
          alt="Remote support specialist wearing a headset"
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
            <span className="hero-title-line">Work From Home</span>
            <br />
            <span>IT Support</span>
          </h1>{' '}
          <p className="hero-description">
            Your team is remote. Your IT support should be, too. Nobody signed up to be their own IT department when
            they started working from home. SkyView takes that job back. We bring the same dependable support to a
            remote team that we would to an office building.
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
              <p className="eyebrow">Remote workforce support</p>
              <h2 id="overview-title">The Problems Your Remote Team Isn't Reporting</h2>
            </div>
            <p className="section-intro">
              Working from home only feels simple until something breaks. A stalled software update or a support ticket
              that sits untouched can turn a productive day into a frustrating one. These moments add up fast for a
              remote workforce. Left alone, they slow people down and leave the business more exposed than anyone
              realizes. That's exactly where SkyView's dependable IT support for remote workers closes the gap before it
              becomes a bigger problem.
            </p>
          </div>{' '}
          <div className="feature-grid">
            {' '}
            <article className="feature-card">
              <img className="feature-icon" src={asset('images/remote-support.webp')} width="70" height="70" alt="" />
              <h3>Unreliable WiFi and home networks</h3>
              <p>We strengthen setup so dropped calls and slow load times stop being routine.</p>
            </article>{' '}
            <article className="feature-card">
              <img className="feature-icon" src={asset('images/quick-response.webp')} width="70" height="70" alt="" />
              <h3>Missed or delayed software updates</h3>
              <p>We manage updates in the background so nothing gets missed.</p>
            </article>{' '}
            <article className="feature-card">
              <img className="feature-icon" src={asset('images/icon-security.webp')} width="70" height="70" alt="" />
              <h3>Security gaps from personal devices</h3>
              <p>We keep everything secure, so remote workers can safely work wherever they log in.</p>
            </article>{' '}
            <article className="feature-card">
              <img className="feature-icon" src={asset('images/customer-service.webp')} width="70" height="70" alt="" />
              <h3>Support that doesn't match time zones</h3>
              <p>We adjust coverage to fit how your team is spread out, and where they're working from.</p>
            </article>{' '}
          </div>{' '}
        </div>{' '}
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
          alt="Colleagues working together in an office"
          loading="lazy"
        />
        <div className="container support-inner">
          <div className="support-copy">
            <p className="eyebrow eyebrow-cyan">What you get</p>
            <h2 id="support-title">What You Get (Beyond Fewer Tickets)</h2>
            <p>
              When the technical side is handled, what's left is a team that gets on with the job. That shift shows up
              in ways beyond the support queue. That's what our IT support services for remote workforces deliver: fewer
              headaches, not just fewer tickets.
            </p>
            <ul className="benefit-list">
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Fewer disruptions during the workday
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Lower risk of security incidents tied to home networks
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Steady support costs instead of a bill that climbs with every new fix
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Less weight on office managers and in-house IT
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
      <section className="why-section section-pale" id="remote-services" aria-labelledby="remote-services-title">
        <div className="container">
          <div className="why-block">
            <div className="section-heading why-heading">
              <div>
                <p className="eyebrow">Remote work environment</p>
                <h2 id="remote-services-title">The Services Behind a Remote Work Environment</h2>
              </div>
              <p className="section-intro">
                Our IT support for remote workforces covers everything a distributed team relies on day to day, not just
                the parts that break.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/remote-support.webp')} width="70" height="70" alt="" />
                <h3>Remote Setup &amp; IT Support</h3>
                <p>
                  Set up once, supported for good. New hires and existing staff get connected and working quickly, and
                  ongoing support keeps things running as questions come up.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-managed.webp')} width="70" height="70" alt="" />
                <h3>Managed IT Services</h3>
                <p>
                  One team, one point of contact. Instead of juggling separate vendors for pieces of your remote IT
                  support services, SkyView manages the whole environment as one.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-vcio.webp')} width="70" height="70" alt="" />
                <h3>VPN &amp; Secure Remote Access</h3>
                <p>
                  Connect safely, without the extra steps. We set up VPNs and remote access tools so your team reaches
                  company systems securely, without workarounds that slow people down.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-security.webp')} width="70" height="70" alt="" />
                <h3>Cybersecurity Solutions</h3>
                <p>
                  Protection that travels with your team. Endpoint protection, monitoring, and software updates are
                  managed centrally, so security doesn't depend on where someone happens to be working.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/solutions.webp')} width="70" height="70" alt="" />
                <h3>Collaboration &amp; Productivity Tools</h3>
                <p>
                  Tools that work the way they're supposed to. Microsoft Teams and the other tools your remote team
                  relies on, configured properly, and supported when something doesn't behave.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/monitoring.webp')} width="70" height="70" alt="" />
                <h3>Proactive Monitoring &amp; Maintenance</h3>
                <p>
                  Problems caught before they interrupt anyone. Systems are checked around the clock, so a small glitch
                  gets fixed before it turns into a technical issue that stops someone's day.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>{' '}
      <section className="support-team-section" aria-labelledby="support-team-title">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A steady support team</p>
              <h2 id="support-team-title">The IT Support Team Behind Your Remote Team</h2>
            </div>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <h3>Owner-Operated</h3>
              <p>
                There's no outside investor pushing for upsells or price increases. Decisions get made around what your
                remote workforce needs.
              </p>
            </article>
            <article className="feature-card">
              <h3>Honest Advice</h3>
              <p>
                We tell you what you need and why, including the trade-offs. If you decide against something, that's
                your call, not a sales pitch in disguise.
              </p>
            </article>
            <article className="feature-card">
              <h3>Transparent Pricing</h3>
              <p>No inflated packages and no surprise charges. You'll always know what you're paying for and why.</p>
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
      <section className="faq-section" id="faq" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <div className="faq-introduction">
            <p className="eyebrow">Frequently asked questions</p>
            <h2 id="faq-title">Work From Home IT Support: Frequently Asked Questions</h2>
            <div className="faq-contact">
              <h3>Need help with a remote team?</h3>
              <p>Talk with SkyView about support for your distributed workforce.</p>
              <Link className="button button-small button-outline-light" to="/appointment">
                Talk to our team
              </Link>
            </div>
          </div>
          <div className="faq-list">
            {' '}
            <details className="faq-item">
              <summary>
                What are remote IT support services?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Remote IT support means your team gets help with technology issues without anyone needing to be in the
                  same building, or even the same city. It covers everything from day-to-day technical support to the
                  systems running in the background: security, software updates, remote access tools, VPNs, etc.
                </p>
                <p>
                  For a distributed team, it's the difference between a home office that works like an office and one
                  that just happens to have a laptop in it.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                Can remote IT support handle business-critical issues?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Yes. A serious outage or security concern doesn't wait for someone to be back at a desk, and neither
                  should the response. SkyView treats business-critical issues the same way regardless of where the
                  person reporting them is working from. The setup includes proactive monitoring that catches problems
                  early, plus a support team that knows your environment well enough to move fast when something urgent
                  comes up.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                What security measures does a remote work environment require?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  A remote work environment carries more exposure than a typical office, mainly because home networks
                  and personal devices weren't built with business security in mind. At minimum, it needs secure remote
                  access tools, endpoint protection on every device, and software updates that happen automatically
                  instead of whenever someone remembers.
                </p>
                <p>
                  SkyView includes all three into how we manage remote workforces, so security doesn't depend on where
                  someone happens to be logging in from.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                Do you support hybrid teams, not just remote workers?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Yes. Most of the businesses we work with aren't fully remote or fully in-office, they're somewhere in
                  between, with people splitting time across a home office, a workplace, and everywhere in between.
                  SkyView's support is built around that reality rather than assuming everyone follows the same schedule
                  or works from the same location.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                What do your remote IT support services include?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Our remote IT support services cover the full setup a distributed team relies on: secure remote
                  access, cybersecurity, collaboration tools like Microsoft Teams, and ongoing technical support when
                  questions come up.
                </p>
                <p>
                  We also handle the parts nobody thinks about until they fail, like proactive monitoring, IT system
                  audits, and software updates, so problems get caught early instead of turning into bigger technical
                  issues.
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
          alt="Mountain summit representing business continuity and reliable support"
          loading="lazy"
        />
        <div className="container quote-inner">
          <div className="quote-copy">
            <p className="eyebrow eyebrow-cyan">Support wherever your team works</p>
            <h2 id="quote-title">IT Support That Doesn't Care Where Your Team Sits</h2>
            <p>
              Work-from-home IT support doesn't just mean troubleshooting login issues. It's about having someone who
              shows up when something goes wrong and knows your business well enough to make the right call without a
              long explanation first.
            </p>
            <p>
              That's the role SkyView plays for the businesses it works with. Our team treats remote workers the same
              way we would treat someone sitting down the hall. Whether you're a manufacturing company or a law firm,
              our goal stays the same: technology that stays out of the way, and a business that runs the way it's
              supposed to.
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
