// Cloud Services | SkyView Technology
// Converted from html/cloud-services.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';
import TestimonialsSection from '../../components/home/TestimonialsSection.jsx';

export default function CloudServicesPage() {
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
          src={asset('images/webp/service-tech.webp')}
          width="1376"
          height="768"
          alt="IT engineer monitoring systems across multiple screens"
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
            Cloud
            <br />
            <span>Services</span>
          </h1>{' '}
          <p className="hero-description">
            Reliable systems. Secure data. Fewer IT problems. SkyView integrates your cloud environments into a unified
            system. We ensure that the various cloud services your business relies on work together reliably, remain
            secure, and stay organized as your company grows.
          </p>{' '}
          <div className="button-group">
            <Link className="button button-primary hero-button" to="/appointment">
              Book a Cloud Review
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
              <p className="eyebrow">Cloud strategy</p>
              <h2 id="overview-title">
                When Old Systems Stop
                <br />
                Supporting Business Operations
              </h2>
            </div>
            <p className="section-intro">
              Many organizations begin exploring cloud computing services after running into the limits of traditional
              on-site infrastructure. This is where SkyView helps. We provide cloud consulting and ongoing management to
              bring structure to your cloud environment.
            </p>
          </div>{' '}
          <div className="feature-grid feature-grid-three">
            <article className="feature-card">
              <img
                className="feature-icon feature-icon-tiled"
                src={asset('images/icon-years.webp')}
                width="70"
                height="70"
                alt=""
              />
              <h3>Rising Hardware Costs</h3>
              <p>
                As equipment ages, the cost of replacing infrastructure can become difficult to justify compared to
                modern cloud services hosted in professional data centers.
              </p>
            </article>
            <article className="feature-card">
              <img className="feature-icon" src={asset('images/remote-support.webp')} width="70" height="70" alt="" />
              <h3>Remote Working Environments</h3>
              <p>
                Staff working remotely often struggle with slow connections, limited access to files, or unreliable
                systems.
              </p>
            </article>
            <article className="feature-card">
              <img className="feature-icon" src={asset('images/icon-backup.webp')} width="70" height="70" alt="" />
              <h3>Ageing On-Premises Servers</h3>
              <p>
                Systems that are years past their expected lifecycle become harder to maintain, more vulnerable to
                failure, and difficult to secure.
              </p>
            </article>
          </div>{' '}
        </div>{' '}
      </section>{' '}
      +{' '}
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
      <section className="support-section" id="cloud-benefits" aria-labelledby="cloud-benefits-title">
        <img
          className="support-image"
          src={asset('images/webp/card-cloud-services.webp')}
          width="585"
          height="485"
          alt="Cloud symbol over a digital city skyline"
          loading="lazy"
        />
        <div className="container support-inner">
          <div className="support-copy">
            <p className="eyebrow eyebrow-cyan">The right cloud setup</p>
            <h2 id="cloud-benefits-title">What You Gain From the Right Cloud Setup</h2>
            <p>
              We help businesses organize their cloud platforms, control user access, and maintain visibility across all
              systems. When cloud computing services are planned carefully and expertly supported, the benefits are
              practical and noticeable in everyday work. Instead of leaving companies to manage multiple cloud services
              on their own, we oversee the full environment, so it stays organized, secure, and easier to manage over
              time.
            </p>
            <ul className="benefit-list">
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Reliable access to files and applications from any location
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Improved security and compliance controls
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Better cost efficiency compared to maintaining servers
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Simplified collaboration across teams and offices
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#check" />
                </svg>
                Predictable IT planning and infrastructure growth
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
      <section
        className="why-section section-pale"
        id="cloud-services-list"
        aria-labelledby="cloud-services-list-title"
      >
        <div className="container">
          <div className="why-block">
            <div className="section-heading why-heading">
              <div>
                <p className="eyebrow">Complete cloud services</p>
                <h2 id="cloud-services-list-title">Complete Cloud Services: From Planning to Daily Management</h2>
              </div>
            </div>
            <div className="feature-grid feature-grid-three">
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-managed.webp')} width="70" height="70" alt="" />
                <h3>Cloud Management</h3>
                <p>
                  We oversee cloud resources across your platforms, manage user access, maintain configurations, and
                  monitor the health of your cloud infrastructure, helping prevent issues before they affect staff.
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
                <h3>Cloud Consulting</h3>
                <p>
                  We work with leadership teams to understand current systems and operational needs, then recommend
                  cloud solutions, including public and private cloud options, that align with your goals.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-cloud.webp')} width="70" height="70" alt="" />
                <h3>Cloud Migration</h3>
                <p>
                  We manage migrations away from aging servers while maintaining continuity, such as moving file servers
                  to SharePoint, applications into cloud infrastructure, and on-premise data into secure cloud
                  environments.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/monitoring.webp')} width="70" height="70" alt="" />
                <h3>Cloud Cost Optimization</h3>
                <p>
                  We regularly review licensing, analyze cloud resource usage, and recommend adjustments that improve
                  cost efficiency, so your cloud services stay aligned with your business rather than expanding
                  unchecked.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-backup.webp')} width="70" height="70" alt="" />
                <h3>Backup &amp; Disaster Recovery</h3>
                <p>
                  We implement backup and disaster recovery solutions that protect critical data storage and
                  applications. If systems are disrupted, recovery processes help restore operations quickly and
                  minimize downtime.
                </p>
              </article>
            </div>
          </div>
          <div className="why-block">
            <div className="section-heading why-heading section-heading-spaced">
              <div>
                <p className="eyebrow">Cloud security</p>
                <h2>Cloud Security That Keeps Your Data Safe</h2>
              </div>
              <p className="section-intro">
                Cloud security is often misunderstood. Some leaders assume that storing data in the cloud means giving
                up control.
              </p>
            </div>
            <div className="feature-grid feature-grid-three">
              <article className="feature-card">
                <h3>A High-Security Facility</h3>
                <p>
                  Moving to the cloud is like moving from a private filing cabinet in your office to a high-security
                  storage facility run by specialists.
                </p>
              </article>
              <article className="feature-card">
                <h3>You Stay in Control</h3>
                <p>You still own everything inside, and you decide who has access to it.</p>
              </article>
              <article className="feature-card">
                <h3>Configured Correctly</h3>
                <p>
                  Major cloud platforms invest heavily in protecting their data centers. SkyView ensures those
                  protections are configured correctly, so your cloud services remain secure, compliant, and properly
                  managed.
                </p>
              </article>
            </div>
          </div>
          <div className="why-block">
            <div className="section-heading why-heading section-heading-spaced">
              <div>
                <p className="eyebrow">Why SkyView</p>
                <h2>The Cloud Services Provider You Can Rely On</h2>
              </div>
              <p className="section-intro">
                Moving to the cloud, or adjusting your existing cloud environment, affects how people work, how
                information is shared, and how systems support the business every day. SkyView approaches cloud
                management with the same principles that guide all of our technology services.
              </p>
            </div>
            <div className="feature-grid feature-grid-three">
              <article className="feature-card">
                <h3>Tailored Solutions</h3>
                <p>
                  Every organization uses technology differently. We start by understanding how your team works, which
                  cloud platforms you rely on, and how your systems connect, then design cloud solutions that fit your
                  operations.
                </p>
              </article>
              <article className="feature-card">
                <h3>Clear Communication</h3>
                <p>
                  We explain how your cloud computing services work in plain terms, so leadership teams understand the
                  decisions being made around cloud infrastructure and cloud resources.
                </p>
              </article>
              <article className="feature-card">
                <h3>Proactive Management</h3>
                <p>
                  Cloud systems still need active oversight. We monitor your cloud platforms, review usage patterns, and
                  address issues before they become disruptions, with regular reviews to stay aligned with business
                  needs.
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
            <h2 id="faq-title">Cloud Management FAQ</h2>
            <div className="faq-contact">
              <h3>Looking for cloud services?</h3>
              <p>Get a free quote for your cloud environment.</p>
              <Link className="button button-small button-outline-light" to="/get-a-quote">
                Get a Free Quote
              </Link>
            </div>
          </div>
          <div className="faq-list">
            {' '}
            <details className="faq-item">
              <summary>
                What are the benefits of using cloud solutions for businesses?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Cloud solutions allow businesses to access systems, files, and applications from anywhere through
                  secure cloud platforms. Instead of maintaining on-site servers, companies can rely on cloud
                  infrastructure hosted in professional data centers.
                </p>
                <p>
                  Cloud computing services also improve cost efficiency by reducing hardware purchases and shifting
                  technology toward predictable operating costs. With proper cloud management, businesses gain reliable
                  data storage, easier collaboration, and stronger security and compliance controls across their cloud
                  resources.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How can I choose the right provider for cloud services?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Choosing the right provider for cloud services starts with finding a partner who understands how your
                  business operates. A strong cloud consulting provider should evaluate your existing systems, recommend
                  the right cloud solutions, and explain decisions in plain language.
                </p>
                <p>
                  Look for a provider that manages the full cloud environment, including cloud infrastructure, user
                  access, security, and ongoing cloud management. The right partner should also help control costs,
                  maintain visibility across your cloud platforms, and ensure your cloud computing services support
                  long-term business growth.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                What types of cloud management services are available?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Cloud management services typically cover the full lifecycle of a cloud environment. These services
                  include cloud consulting, system planning, cloud migration, and ongoing cloud infrastructure
                  management.
                </p>
                <p>
                  Many providers also offer user access management, backup and disaster recovery, monitoring of cloud
                  resources, and cost optimization for public cloud services. Some environments may include
                  infrastructure as a service (IaaS), platform as a service (PaaS), or software as a service (SaaS)
                  applications depending on how the business uses cloud technology services.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How do personalized cloud solutions enhance business operations?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  Personalized cloud solutions align cloud technology with the way a business works. Instead of forcing
                  teams to adapt to generic systems, cloud services are structured around the organization's workflows,
                  applications, and data storage needs.
                </p>
                <p>
                  This approach ensures cloud platforms support productivity across teams, improve collaboration through
                  shared cloud resources, and allow systems to scale as the business grows. With properly designed cloud
                  infrastructure, employees can access the tools they need without interruptions.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                What should I consider when looking for cloud consulting services?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  When evaluating cloud consulting services, it is important to look beyond basic cloud migration
                  support. A strong consulting partner should understand various cloud platforms, cloud infrastructure,
                  and the different types of cloud environments available, including public and private cloud options.
                </p>
                <p>
                  They should also assess your current operating system environments, applications, data storage
                  requirements, and long-term infrastructure needs.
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
          alt="Mountain summit representing an organized cloud environment"
          loading="lazy"
        />
        <div className="container quote-inner">
          <div className="quote-copy">
            <p className="eyebrow eyebrow-cyan">Bring order to your cloud</p>
            <h2 id="quote-title">Bring Order to Your Cloud Environment</h2>
            <p>
              SkyView brings order and accountability to your cloud environment, taking responsibility for the systems
              your team relies on every day, from cloud infrastructure and data storage to the applications that support
              your operations. The biggest difference is simple: instead of trying to manage cloud services alone, you
              have a team who understands the full environment and takes ownership of it.
            </p>
            <div className="button-group">
              <Link className="button button-cyan" to="/appointment">
                Book a Cloud Review{' '}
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
