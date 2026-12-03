// IT Project Management Services | SkyView Technology
// Converted from html/it-projects.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';
import TestimonialsSection from '../../components/home/TestimonialsSection.jsx';

export default function ItProjectsPage() {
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
          src={asset('images/webp/team.webp')}
          width="1200"
          height="896"
          alt="IT support specialist holding a tablet in an office"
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
            <span className="hero-title-line">IT Project Management</span>
            <br />
            <span>Services</span>
          </h1>{' '}
          <p className="hero-description">
            The experienced hand behind your next IT project. At SkyView Technology, we align every IT project with your
            business priorities, delivering solutions that are efficient, timely, and built to support your long-term
            success.
          </p>{' '}
          <div className="button-group">
            <Link className="button button-primary hero-button" to="/appointment">
              Book a Project Review
            </Link>
            <Link className="button button-outline hero-button" to="/get-a-quote">
              Get a Quote
            </Link>
          </div>{' '}
        </div>{' '}
      </section>
      <section className="overview-section section-pale" id="overview" aria-labelledby="overview-title">
        {' '}
        <div className="container">
          {' '}
          <div className="section-heading overview-heading overview-heading-long">
            <div>
              <p className="eyebrow">IT project services</p>
              <h2 id="overview-title">A Better Way to Run IT Project Services</h2>
            </div>
            <p className="section-intro">
              Many IT projects start with good intentions, but once the work begins, problems often appear. The
              technology itself is rarely the real issue. Most problems come from planning gaps, unclear ownership, or
              limited internal support. Instead of reacting to problems as they appear, we structure the project
              properly from the beginning and fill the gap between technical work and business planning.
            </p>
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
      <div className="project-methodology-section">
        {' '}
        <div className="section-heading section-heading-spaced">
          <div>
            <p className="eyebrow">Our methodology</p>
            <h2>Our Project Management Methodology</h2>
          </div>
        </div>{' '}
        <div className="feature-grid">
          <article className="feature-card">
            <img className="feature-icon" src={asset('images/customer-service.webp')} width="70" height="70" alt="" />
            <h3>1. Meeting</h3>
            <p>
              We begin with a conversation about the project and what the business needs to achieve, so we understand
              the goals, timeline expectations, and the role the project plays in your broader operations.
            </p>
          </article>
          <article className="feature-card">
            <img className="feature-icon" src={asset('images/monitoring.webp')} width="70" height="70" alt="" />
            <h3>2. Understanding</h3>
            <p>
              Our team reviews your current systems, vendors, and technical environment to identify dependencies, risks,
              and the resources required before the project begins.
            </p>
          </article>
          <article className="feature-card">
            <img className="feature-icon" src={asset('images/solutions.webp')} width="70" height="70" alt="" />
            <h3>3. Planning</h3>
            <p>
              We develop detailed project plans that outline tasks, timelines, responsibilities, and resource
              allocation, showing how the work will be delivered and how progress will be tracked.
            </p>
          </article>
          <article className="feature-card">
            <img className="feature-icon" src={asset('images/icon-managed.webp')} width="70" height="70" alt="" />
            <h3>4. Delivering</h3>
            <p>
              During implementation, we keep stakeholders informed through regular updates and milestone reviews. Staff
              receive clear guidance so they can work with the new systems.
            </p>
          </article>
        </div>{' '}
      </div>{' '}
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
      <section className="why-section section-pale" id="project-types" aria-labelledby="project-types-title">
        <div className="container">
          <div className="why-block">
            <div className="section-heading why-heading">
              <div>
                <p className="eyebrow">Upgrades, migrations and deployments</p>
                <h2 id="project-types-title">IT Upgrades, Migrations, and Deployments</h2>
              </div>
              <p className="section-intro">
                We deliver a wide range of IT projects. These often involve multiple systems, vendors, and internal
                teams, which is why structured IT project management consulting services are important.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-onsite.webp')} width="70" height="70" alt="" />
                <h3>Office Moves &amp; Expansions</h3>
                <p>
                  Relocating infrastructure, networks, and devices while keeping systems operational during the
                  transition.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-cloud.webp')} width="70" height="70" alt="" />
                <h3>Cloud Migrations</h3>
                <p>
                  Moving applications, systems, and data to secure cloud platforms while maintaining continuity for
                  staff.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-backup.webp')} width="70" height="70" alt="" />
                <h3>File &amp; Data Migration</h3>
                <p>Transferring files and business data between platforms in a structured and secure way.</p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-managed.webp')} width="70" height="70" alt="" />
                <h3>Virtualization Projects</h3>
                <p>Deployment and management of platforms such as VMware and Hyper-V to improve system efficiency.</p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-security.webp')} width="70" height="70" alt="" />
                <h3>Security Upgrades</h3>
                <p>
                  Implementing stronger security tools and policies to support risk management and long-term protection.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-vcio.webp')} width="70" height="70" alt="" />
                <h3>Infrastructure Upgrades</h3>
                <p>Upgrading servers, network equipment, and core systems as business and technology needs change.</p>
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
            <h2 id="faq-title">IT Project Management FAQ</h2>
            <div className="faq-contact">
              <h3>Planning an IT project?</h3>
              <p>Talk with SkyView about your next upgrade, migration, or deployment.</p>
              <Link className="button button-small button-outline-light" to="/appointment">
                Book a Project Review
              </Link>
            </div>
          </div>
          <div className="faq-list">
            {' '}
            <details className="faq-item">
              <summary>
                What are the benefits of professional IT project management?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Professional IT project management services help businesses plan and deliver initiatives in a
                  structured way. Clear project plans, defined responsibilities, and proper resource allocation keep
                  work organized and reduce delays.
                </p>
                <p>
                  The result is better project progress, improved coordination between teams, and projects delivered on
                  time and within budget.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How can technology services improve project outcomes?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Experienced IT project services bring technical knowledge and structured project management
                  methodologies together. This helps businesses allocate resources effectively, coordinate vendors, and
                  manage complex technical work. When the right expertise is involved early, projects are more likely to
                  meet their business objectives and support long-term operations.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                What should I look for in a project management consultant?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  A strong IT project management consultant should combine technical experience with practical planning
                  skills. Look for a management consultant who creates clear project plans, communicates progress
                  regularly, and manages vendors and internal teams effectively. The right consultant helps allocate
                  resources properly and keeps projects aligned with the company's day-to-day operations.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How do IT consultancy services support business growth?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  IT project consultancy services help businesses implement the systems and infrastructure required for
                  growth. This may include complex projects like cloud migrations, security upgrades, and infrastructure
                  improvements. When projects are planned carefully and executed correctly, technology supports
                  productivity, scalability, and long-term operational stability.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                What is the role of a project manager in IT initiatives?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  An IT project manager oversees the planning and execution of technology initiatives. They coordinate
                  team members, manage timelines, track project progress, and ensure resources are allocated
                  effectively. Their role is to guide the project from planning through delivery while keeping the work
                  aligned with the company's business goals.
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
          alt="Mountain summit representing a successfully delivered project"
          loading="lazy"
        />
        <div className="container quote-inner">
          <div className="quote-copy">
            <p className="eyebrow eyebrow-cyan">Experienced project consultancy</p>
            <h2 id="quote-title">Experienced IT Project Consultancy Services</h2>
            <p>
              A successful IT project should feel straightforward. Systems work as expected, staff can continue their
              daily work, and the project meets the agreed business objectives. For SkyView, success means the project
              is delivered according to plan, with steady progress, responsible resource management, and work completed
              on time and within budget wherever possible. The intricacies are handled behind the scenes, so the outcome
              simply works for your business.
            </p>
            <div className="button-group">
              <Link className="button button-cyan" to="/appointment">
                Book a Project Review{' '}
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
      {/* Was rendered below the footer in the original HTML; belongs before the closing call to action. */}
      <section className="support-section" id="project-management" aria-labelledby="project-management-title">
        <img
          className="support-image"
          src={asset('images/webp/card-managed-it.webp')}
          width="580"
          height="545"
          alt="Server racks in a data center"
          loading="lazy"
        />
        <div className="container support-inner">
          <div className="support-copy">
            <p className="eyebrow eyebrow-cyan">Managed the right way</p>
            <h2 id="project-management-title">IT Projects, Managed the Right Way</h2>
            <p>
              We approach every project with a structured process that keeps the work organized and visible. From the
              first planning meeting through to final implementation, a dedicated project lead manages the work and
              keeps the project moving. Our IT project management consulting services include:
            </p>
            <ul className="benefit-list">
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Clear project plans developed before the work begins
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Realistic timelines supported by defined milestones and deadlines
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Careful resource allocation so the right people are involved at the right time
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                A dedicated project lead who acts as your primary point of contact
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Plain-English updates so stakeholders understand project progress
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Coordination with vendors and internal teams for efficient resource management
              </li>
            </ul>
          </div>
        </div>
      </section>
      <ConsultationSection />{' '}
    </>
  );
}
