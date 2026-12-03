// Proactive Technology Assessments | SkyView Technology
// Converted from html/proactive-technology-assessments.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';
import TestimonialsSection from '../../components/home/TestimonialsSection.jsx';

export default function ProactiveTechnologyAssessmentsPage() {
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
          src={asset('images/support-team.webp')}
          width="1049"
          height="642"
          alt="IT engineer reviewing systems on multiple monitors"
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
            <span className="hero-title-line">Proactive Technology</span>
            <br />
            <span>Assessments</span>
          </h1>{' '}
          <p className="hero-description">
            We help businesses assess their current IT infrastructure, identify potential risks, and optimize their
            systems for better performance, security, and scalability, with strategic insights and customized solutions
            that align with your business needs.
          </p>{' '}
          <div className="button-group">
            <Link className="button button-primary hero-button" to="/appointment">
              Schedule an Assessment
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
              <p className="eyebrow">Proactive technology assessment</p>
              <h2 id="overview-title">What Is a Proactive Technology Assessment?</h2>
            </div>
            <p className="section-intro">
              A Proactive Technology Assessment is a comprehensive evaluation of your business's IT infrastructure
              designed to identify potential vulnerabilities, optimize performance, and ensure your technology systems
              align with your business goals. This proactive approach focuses on identifying issues before they cause
              disruptions, helping to prevent costly downtime, security breaches, and system inefficiencies.
            </p>
          </div>{' '}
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
          <div className="assessment-key-components">
            {' '}
            <div className="section-heading why-heading section-heading-spaced">
              <div>
                <p className="eyebrow">Key components</p>
                <h2>Key Components of a Proactive Technology Assessment</h2>
              </div>
              <p className="section-intro">
                Our comprehensive assessment covers the key areas that are crucial to maintaining a secure and efficient
                technology environment.
              </p>
            </div>{' '}
            <div className="feature-grid">
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/monitoring.webp')} width="70" height="70" alt="" />
                <h3>Network and Infrastructure Evaluation</h3>
                <p>
                  We conduct a thorough review of your network setup, ensuring it is optimized for speed, reliability,
                  and scalability to meet your growing business needs.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-security.webp')} width="70" height="70" alt="" />
                <h3>Cybersecurity Risk Assessment and Threat Detection</h3>
                <p>
                  A comprehensive cybersecurity risk assessment helps identify vulnerabilities in your systems,
                  networks, and endpoints.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-onsite.webp')} width="70" height="70" alt="" />
                <h3>Software and Hardware Performance Analysis</h3>
                <p>
                  SkyView Technology analyzes your current software and hardware to ensure that they are running
                  optimally.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/solutions.webp')} width="70" height="70" alt="" />
                <h3>Scalability and Future Growth Planning</h3>
                <p>
                  We evaluate your systems for scalability and recommend solutions that let you scale smoothly and
                  cost-effectively, while avoiding disruptions in service.
                </p>
              </article>
            </div>{' '}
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
      <section className="why-section section-pale" id="assessment-process" aria-labelledby="assessment-process-title">
        <div className="container">
          <div className="why-block">
            <div className="section-heading why-heading">
              <div>
                <p className="eyebrow">Assessment process</p>
                <h2 id="assessment-process-title">What to Expect During a Proactive Technology Assessment</h2>
              </div>
              <p className="section-intro">
                We guide you through each step of the assessment, ensuring a smooth, detailed analysis that identifies
                potential risks and optimization opportunities.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/icon-managed.webp')} width="70" height="70" alt="" />
                <h3>The Assessment Process</h3>
                <p>
                  A thorough consultation about your IT systems and business goals, followed by an in-depth evaluation
                  of your network, hardware, software, and security measures.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/monitoring.webp')} width="70" height="70" alt="" />
                <h3>Analyzing Your IT Environment</h3>
                <p>
                  Our experts review performance, security protocols, network configurations, and backup systems, and
                  evaluate how well your infrastructure supports your operations.
                </p>
              </article>
              <article className="feature-card">
                <img className="feature-icon" src={asset('images/solutions.webp')} width="70" height="70" alt="" />
                <h3>Deliverables and Insights</h3>
                <p>
                  A detailed report of findings, including strengths, potential risks, and clear, actionable
                  recommendations to guide future IT investments and upgrades.
                </p>
              </article>
            </div>
          </div>
          <div className="why-block">
            <div className="section-heading why-heading section-heading-spaced">
              <div>
                <p className="eyebrow">Business efficiency</p>
                <h2>Boosting Business Efficiency with a Proactive Technology Assessment</h2>
              </div>
              <p className="section-intro">
                This in-depth review of your existing IT environment uncovers hidden inefficiencies and aligns your
                technology with your business goals.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <h3>Streamlining IT Processes</h3>
                <p>
                  We identify redundant processes, outdated systems, and manual workflows that can be automated, for
                  smoother collaboration, faster response times, and reduced downtime.
                </p>
              </article>
              <article className="feature-card">
                <h3>Identifying Bottlenecks</h3>
                <p>
                  By evaluating network architecture, software utilization, server loads, and endpoint performance, we
                  pinpoint bottlenecks and recommend improvements to performance and reliability.
                </p>
              </article>
              <article className="feature-card">
                <h3>Reducing IT Costs</h3>
                <p>
                  Whether it's consolidating underutilized hardware, renegotiating software licenses, or implementing
                  more cost-effective cloud solutions, we help you get the most out of your IT investment.
                </p>
              </article>
              <article className="feature-card">
                <h3>Enhancing Security and Compliance</h3>
                <p>
                  We assess your cybersecurity posture and regulatory alignment, helping you close vulnerabilities and
                  strengthen your defenses against data breaches and compliance risks.
                </p>
              </article>
              <article className="feature-card">
                <h3>Planning for Future Growth</h3>
                <p>
                  We help align your IT infrastructure with your strategic objectives, so your systems are scalable and
                  flexible enough to support future expansion and innovation.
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
            <h2 id="faq-title">Proactive Technology Assessment FAQ</h2>
            <div className="faq-contact">
              <h3>Ready for an assessment?</h3>
              <p>Talk with SkyView about scheduling your Proactive Technology Assessment.</p>
              <Link className="button button-small button-outline-light" to="/appointment">
                Schedule an Assessment
              </Link>
            </div>
          </div>
          <div className="faq-list">
            {' '}
            <details className="faq-item">
              <summary>
                What does a Proactive Technology Assessment evaluate?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  During a Proactive Technology Assessment, our team evaluates key areas such as network security,
                  hardware performance, software functionality, and data protection. We also analyze your IT systems'
                  scalability to ensure they can grow with your business needs.
                </p>
                <p>
                  By assessing these critical components, SkyView Technology helps businesses develop a robust
                  technology strategy that mitigates risks, enhances operational efficiency, and boosts overall
                  productivity.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                What happens during the assessment process?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  The first step in our Proactive Technology Assessment is a thorough consultation where we gather
                  essential information about your current IT systems and business goals. From there, we conduct an
                  in-depth evaluation of your network, hardware, software, and security measures.
                </p>
                <p>
                  Our team will perform real-time diagnostics and audits, assessing every critical aspect of your IT
                  infrastructure. The process typically includes network mapping, vulnerability scanning, performance
                  benchmarking, and compliance checks. By taking a holistic approach, we ensure that no aspect of your
                  technology is overlooked.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                How does SkyView analyze my IT environment?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  At SkyView Technology, we use industry-leading tools and methodologies to analyze your IT environment.
                  Our experts conduct a detailed review of your hardware and software performance, security protocols,
                  network configurations, and backup systems. We also assess your cybersecurity posture to identify any
                  vulnerabilities or risks that could expose your business to threats.
                </p>
                <p>
                  Our team then evaluates how well your current infrastructure supports your business operations and
                  plans for future growth, ensuring that your IT systems are aligned with your overall business
                  objectives.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                What will I receive after the assessment?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  After the assessment, we provide you with a detailed report that outlines our findings, including
                  areas of strength and improvement opportunities. The report highlights any potential risks, such as
                  security vulnerabilities, system inefficiencies, or scalability concerns. In addition, we offer clear,
                  actionable recommendations to address these issues and optimize your IT infrastructure.
                </p>
                <p>
                  The insights from the Proactive Technology Assessment will empower you to make informed decisions
                  about future IT investments, security measures, and system upgrades.
                </p>
              </div>
            </details>{' '}
            <details className="faq-item">
              <summary>
                Why take a proactive approach to technology?
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>
                  A Proactive Technology Assessment from SkyView Technology enables you to address vulnerabilities
                  before they cause disruptions, minimizing the risk of costly downtime, security breaches, and system
                  inefficiencies.
                </p>
                <p>
                  Our in-depth assessments focus on enhancing cybersecurity, upgrading outdated technologies, and
                  streamlining operations, ensuring your IT infrastructure is ready for future demands.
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
          alt="Mountain summit representing a well-prepared technology environment"
          loading="lazy"
        />
        <div className="container quote-inner">
          <div className="quote-copy">
            <p className="eyebrow eyebrow-cyan">Take a proactive approach</p>
            <h2 id="quote-title">Connect With SkyView for Your Proactive Technology Assessment</h2>
            <p>
              Don't wait for issues to arise. Take a proactive approach to safeguarding your business and improving your
              technology. Connect with us today to schedule your Proactive Technology Assessment and discover how we can
              help you secure your systems, streamline your operations, and prepare for the future.
            </p>
            <div className="button-group">
              <Link className="button button-cyan" to="/appointment">
                Schedule an Assessment{' '}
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
