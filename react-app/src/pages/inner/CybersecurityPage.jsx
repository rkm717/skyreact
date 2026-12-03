// Managed Cybersecurity Services | SkyView Technology
// Converted from html/cybersecurity.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';
import TestimonialsSection from '../../components/home/TestimonialsSection.jsx';

export default function CybersecurityPage() {
  return (
    <>
      <svg className="icon-definitions" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <symbol id="arrow" viewBox="0 0 24 24">
            {' '}
            <path d="M4 12h15m-6-6 6 6-6 6" />{' '}
          </symbol>
          <symbol id="phone" viewBox="0 0 24 24">
            {' '}
            <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2-2-5Z" />{' '}
          </symbol>
          <symbol id="pin" viewBox="0 0 24 24">
            {' '}
            <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /> <circle cx="12" cy="10" r="2.5" />{' '}
          </symbol>
          <symbol id="check" viewBox="0 0 24 24">
            {' '}
            <circle cx="12" cy="12" r="10" /> <path d="m7.5 12 3 3 6-6" />{' '}
          </symbol>
        </defs>
      </svg>{' '}
      <section className="hero-section" aria-labelledby="hero-title">
        {' '}
        <img
          className="hero-image"
          src={asset('images/webp/article-cyber-office.webp')}
          width="1365"
          height="910"
          alt="Cybersecurity operations team monitoring threats"
          fetchpriority="high"
        />{' '}
        <div className="container hero-inner">
          {' '}
          <div className="locations">
            {' '}
            <Link to="/charlotte">
              {' '}
              <svg className="icon" aria-hidden="true">
                {' '}
                <use href="#pin" />{' '}
              </svg>
              Charlotte
            </Link>{' '}
            <Link to="/charleston">
              {' '}
              <svg className="icon" aria-hidden="true">
                {' '}
                <use href="#pin" />{' '}
              </svg>
              Charleston
            </Link>{' '}
            <Link to="/chicago">
              {' '}
              <svg className="icon" aria-hidden="true">
                {' '}
                <use href="#pin" />{' '}
              </svg>
              Chicago
            </Link>{' '}
          </div>{' '}
          <h1 id="hero-title">
            Managed Cybersecurity
            <br /> <span>Services</span>{' '}
          </h1>{' '}
          <p className="hero-description">
            Protect your business. Take control of your future. Your company is under constant attack. Our proven
            security strategies and tested solutions help ensure you don't fall victim.
          </p>{' '}
          <div className="button-group">
            {' '}
            <Link className="button button-primary hero-button" to="/appointment">
              Book an IT Health Check
            </Link>{' '}
            <Link className="button button-outline hero-button" to="/get-a-quote">
              Get a Quote
            </Link>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="overview-section section-pale" id="overview" aria-labelledby="overview-title">
        {' '}
        <div className="container">
          {' '}
          <div className="section-heading overview-heading overview-heading-long">
            {' '}
            <div>
              {' '}
              <p className="eyebrow">Managed cybersecurity</p>{' '}
              <h2 id="overview-title">
                Your Business Is a Target.
                <br />
                Make Sure It's a Difficult One.
              </h2>{' '}
            </div>{' '}
            <p className="section-intro">
              Threat actors no longer target only large enterprises. Small and mid-sized businesses are attacked every
              day because they hold valuable data, while their cybersecurity may not have caught up. The question isn't
              if defenses will be tested; it's when. SkyView helps make sure they can stand up to the challenge.
            </p>{' '}
          </div>{' '}
          <div className="feature-grid">
            {' '}
            <article className="feature-card">
              {' '}
              <img
                className="feature-icon"
                src={asset('images/icon-security.webp')}
                width="70"
                height="70"
                alt=""
              />{' '}
              <h3>Expertise</h3>{' '}
              <p>
                Many small businesses have no dedicated IT staff and lack the in-house expertise needed to fend off an
                attacker.
              </p>{' '}
            </article>{' '}
            <article className="feature-card">
              {' '}
              <img
                className="feature-icon"
                src={asset('images/icon-managed.webp')}
                width="70"
                height="70"
                alt=""
              />{' '}
              <h3>Technology</h3>{' '}
              <p>
                Outdated legacy systems may lack modern security features and regular updates, leaving vulnerabilities
                that attackers can exploit.
              </p>{' '}
            </article>{' '}
            <article className="feature-card">
              {' '}
              <img className="feature-icon" src={asset('images/icon-onsite.webp')} width="70" height="70" alt="" />{' '}
              <h3>Capacity</h3>{' '}
              <p>
                Even knowledgeable in-house staff may be too busy to focus on security. Small teams and legacy systems
                can leave staff overworked.
              </p>{' '}
            </article>{' '}
            <article className="feature-card">
              {' '}
              <img
                className="feature-icon feature-icon-tiled"
                src={asset('images/icon-years.webp')}
                width="70"
                height="70"
                alt=""
              />{' '}
              <h3>Finances</h3>{' '}
              <p>
                Tight budgets can make it difficult to create a cybersecurity allowance or bring in the help needed.
              </p>{' '}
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
      <section className="support-section" id="security-services" aria-labelledby="security-services-title">
        {' '}
        <img
          className="support-image"
          src={asset('images/webp/card-cybersecurity.webp')}
          width="580"
          height="485"
          alt="Cybersecurity lock and protected digital network"
          loading="lazy"
        />{' '}
        <div className="container support-inner">
          {' '}
          <div className="support-copy">
            {' '}
            <p className="eyebrow eyebrow-cyan">Layered security</p>{' '}
            <h2 id="security-services-title">Cybersecurity Services Built Just for You</h2>{' '}
            <p>
              You don't need to keep struggling on your own. Our security team provides all the knowledge and tools you
              need, without charging a small fortune.
            </p>{' '}
            <ul className="benefit-list">
              {' '}
              <li>
                {' '}
                <svg className="icon" aria-hidden="true">
                  {' '}
                  <use href="#check" />{' '}
                </svg>{' '}
                <strong>Network Security:</strong> Your network is crucial to your digital environment. We implement
                layered measures, including monitoring, segmentation, and access management, to protect it from threats
                beyond a basic firewall.
              </li>{' '}
              <li>
                {' '}
                <svg className="icon" aria-hidden="true">
                  {' '}
                  <use href="#check" />{' '}
                </svg>{' '}
                <strong>Risk Management:</strong> Cybersecurity audits identify dangerous vulnerabilities in your IT
                infrastructure and build an actionable plan to address them.
              </li>{' '}
              <li>
                {' '}
                <svg className="icon" aria-hidden="true">
                  {' '}
                  <use href="#check" />{' '}
                </svg>{' '}
                <strong>Incident Response:</strong> We work quickly to contain damage, identify the source, and restore
                operations, then strengthen controls so the same vulnerability cannot be exploited twice.
              </li>{' '}
              <li>
                {' '}
                <svg className="icon" aria-hidden="true">
                  {' '}
                  <use href="#check" />{' '}
                </svg>{' '}
                <strong>Data Protection:</strong> Sensitive information is protected in transit and at rest using
                techniques such as encryption to keep data confidential and legal obligations manageable.
              </li>{' '}
            </ul>{' '}
          </div>{' '}
        </div>{' '}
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
              {' '}
              <img src={asset('images/icon-years.webp')} width="61" height="61" alt="" loading="lazy" />{' '}
              <div>
                {' '}
                <strong>25+</strong> <p>Years Experience</p>{' '}
              </div>{' '}
            </article>{' '}
            <article className="stat-card">
              {' '}
              <img src={asset('images/customer-service.webp')} width="61" height="61" alt="" loading="lazy" />{' '}
              <div>
                {' '}
                <strong>15+</strong> <p>Years with Clients</p>{' '}
              </div>{' '}
            </article>{' '}
            <article className="stat-card">
              {' '}
              <img src={asset('images/icon-managed.webp')} width="61" height="61" alt="" loading="lazy" />{' '}
              <div>
                {' '}
                <strong>3</strong> <p>Markets</p>{' '}
              </div>{' '}
            </article>{' '}
            <article className="stat-card">
              {' '}
              <img src={asset('images/icon-security.webp')} width="61" height="61" alt="" loading="lazy" />{' '}
              <div>
                {' '}
                <strong className="stat-national">Nationwide</strong> <p>Support</p>{' '}
              </div>{' '}
            </article>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <TestimonialsSection
        eyebrow={'Client Success'}
        title={'Listen to what our clients have to say.'}
        subtitle={'Technology promises are easy to make. Long-term relationships are harder to earn.'}
      />{' '}
      <section className="why-section section-pale" id="why-skyview" aria-labelledby="why-title">
        {' '}
        <div className="container">
          {' '}
          <div className="why-block">
            <div className="section-heading why-heading">
              {' '}
              <div>
                {' '}
                <p className="eyebrow">Proactive security</p> <h2 id="why-title">Why Choose SkyView Technology?</h2>{' '}
              </div>{' '}
              <p className="section-intro">
                Security is an ongoing partnership: tailored to your environment, proactive about threats, and
                maintained as your business changes.
              </p>{' '}
            </div>
            <div className="feature-grid">
              {' '}
              <article className="feature-card">
                {' '}
                <h3>We Know This Space</h3>{' '}
                <p>
                  When you partner with us, you get a full team of specialists who deal with real threats every day.
                  We've seen what goes wrong, understand how attackers work, and use that knowledge to keep you safe.
                </p>{' '}
              </article>{' '}
              <article className="feature-card">
                {' '}
                <h3>We Stay Ahead of Threats</h3>{' '}
                <p>
                  Our services are proactive, not reactive. We step in before a breach can happen, strengthening your
                  security posture without giving threat actors an opening.
                </p>{' '}
              </article>{' '}
              <article className="feature-card">
                {' '}
                <h3>We Build Around Your Business</h3>{' '}
                <p>
                  There is no single tool that fixes every problem. We tailor solutions to your environment, risk
                  profile, and operational realities rather than relying on templates.
                </p>{' '}
              </article>{' '}
              <article className="feature-card">
                {' '}
                <h3>We're in It for the Long Haul</h3>{' '}
                <p>
                  Regular audits and advisory guidance help your security keep pace with new threats and business
                  growth.
                </p>{' '}
              </article>{' '}
            </div>
          </div>{' '}
          <div className="why-block">
            <div className="section-heading why-heading section-heading-spaced">
              {' '}
              <div>
                {' '}
                <p className="eyebrow">Business outcomes</p> <h2>What Our Managed Security Services Mean for You</h2>{' '}
              </div>{' '}
            </div>
            <div className="feature-grid">
              {' '}
              <article className="feature-card">
                {' '}
                <h3>Stronger Operational Continuity</h3>{' '}
                <p>Fewer cyber-attacks will breach your defenses, drastically reducing downtime.</p>{' '}
              </article>{' '}
              <article className="feature-card">
                {' '}
                <h3>Improved Regulatory Compliance</h3>{' '}
                <p>
                  You'll be brought into closer alignment with legal obligations, allowing you to pass audits with
                  flying colors.
                </p>{' '}
              </article>{' '}
              <article className="feature-card">
                {' '}
                <h3>Long-Lasting Relationships</h3>{' '}
                <p>Stronger security builds trust, helping client relationships stand the test of time.</p>{' '}
              </article>{' '}
              <article className="feature-card">
                {' '}
                <h3>Increased Productivity</h3>{' '}
                <p>Fewer outages and higher morale help your staff get more done with the same amount of time.</p>{' '}
              </article>{' '}
            </div>
          </div>{' '}
        </div>{' '}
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
        {' '}
        <div className="container faq-layout">
          {' '}
          <div className="faq-introduction">
            {' '}
            <p className="eyebrow">Frequently asked questions</p>{' '}
            <h2 id="faq-title">Managed Cybersecurity Services FAQ</h2>{' '}
            <div className="faq-contact">
              {' '}
              <h3>Need to discuss a security concern?</h3> <p>Talk with SkyView about a security assessment.</p>{' '}
              <Link className="button button-small button-outline-light" to="/appointment">
                Contact Us
              </Link>{' '}
            </div>{' '}
          </div>{' '}
          <div className="faq-list">
            {' '}
            <details className="faq-item">
              {' '}
              <summary>
                What are Managed Cybersecurity Services?
                <span className="faq-indicator" aria-hidden="true">
                  {' '}
                </span>{' '}
              </summary>{' '}
              <div className="faq-answer">
                {' '}
                <p>
                  Managed cybersecurity services are when you hire a third party (known as a managed service provider,
                  or MSP) to protect your business. They will usually handle all aspects of day-to-day security
                  management, including risk assessments, implementation of controls (such as endpoint protection),
                  continuous monitoring, and security incident response.
                </p>{' '}
              </div>{' '}
            </details>{' '}
            <details className="faq-item">
              {' '}
              <summary>
                What's the Difference Between Managed Cybersecurity and Cybersecurity Consultancy Services?
                <span className="faq-indicator" aria-hidden="true">
                  {' '}
                </span>{' '}
              </summary>{' '}
              <div className="faq-answer">
                {' '}
                <p>
                  The main difference is that managed security is all-inclusive and designed to replace your entire
                  in-house team (if necessary). Cybersecurity consulting services are much more hands-off. Your provider
                  will offer guidance, but you’re responsible for acting on it.
                </p>{' '}
              </div>{' '}
            </details>{' '}
            <details className="faq-item">
              {' '}
              <summary>
                What Does a Cybersecurity Audit Involve?
                <span className="faq-indicator" aria-hidden="true">
                  {' '}
                </span>{' '}
              </summary>{' '}
              <div className="faq-answer">
                {' '}
                <p>
                  Cybersecurity audit services are offered by many MSPs. This will usually involve conducting a thorough
                  review of your existing controls, systems, and processes. The MSP will identify potential gaps, and
                  then advise you on how to implement vulnerability management.
                </p>{' '}
              </div>{' '}
            </details>{' '}
            <details className="faq-item">
              {' '}
              <summary>
                What are the Benefits of Outsourced Cybersecurity Services?
                <span className="faq-indicator" aria-hidden="true">
                  {' '}
                </span>{' '}
              </summary>{' '}
              <div className="faq-answer">
                {' '}
                <p>
                  The benefits of outsourced cybersecurity services include reduced costs (when compared to hiring
                  in-house), a reduced risk of breaches and noncompliance penalties, and fewer interruptions.
                </p>{' '}
              </div>{' '}
            </details>{' '}
            <details className="faq-item">
              {' '}
              <summary>
                What Should We Look For When Choosing a Cybersecurity Services Provider?
                <span className="faq-indicator" aria-hidden="true">
                  {' '}
                </span>{' '}
              </summary>{' '}
              <div className="faq-answer">
                {' '}
                <p>
                  When searching for cybersecurity services near you, prioritize strong communication skills, a local
                  presence, and a proactive approach.
                </p>{' '}
              </div>{' '}
            </details>{' '}
            <details className="faq-item">
              {' '}
              <summary>
                We May Have Experienced a Breach. What Should We Do?
                <span className="faq-indicator" aria-hidden="true">
                  {' '}
                </span>{' '}
              </summary>{' '}
              <div className="faq-answer">
                {' '}
                <p>
                  If you believe your business has already experienced a breach, reach out to your provider immediately.
                  They can help you contain the damage and eliminate the threat.
                </p>{' '}
              </div>{' '}
            </details>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="quote-section" aria-labelledby="quote-title">
        {' '}
        <img
          className="mountain-image"
          src={asset('images/mountain-banner.webp')}
          width="1139"
          height="511"
          alt="Mountain summit representing a more secure future"
          loading="lazy"
        />{' '}
        <div className="container quote-inner">
          {' '}
          <div className="quote-copy">
            {' '}
            <p className="eyebrow eyebrow-cyan">Security assessment</p>{' '}
            <h2 id="quote-title">Your Business Deserves Stronger Security</h2>{' '}
            <p>
              Think about how much you've invested in your business. Without the right defenses, that could be at risk.
              Our security professionals help secure your IT and your future. Schedule an assessment to see where you
              stand, where you need to be, and how to get there.
            </p>{' '}
            <div className="button-group">
              {' '}
              <Link className="button button-cyan" to="/appointment">
                Book an IT Health Check{' '}
                <svg className="icon" aria-hidden="true">
                  {' '}
                  <use href="#arrow" />{' '}
                </svg>{' '}
              </Link>{' '}
              <Link className="button button-outline-white" to="/get-a-quote">
                Get a Quote
              </Link>{' '}
            </div>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="insights-section section" aria-labelledby="insights-title">
        {' '}
        <div className="container insights-grid">
          {' '}
          <div className="insights-introduction">
            {' '}
            <p className="eyebrow">Insights from SkyView</p>{' '}
            <h2 id="insights-title">Useful before the first conversation.</h2>{' '}
            <p>Practical insights, expert advice and the latest trends to help you make better technology decisions.</p>{' '}
          </div>{' '}
          <div className="article-grid">
            {' '}
            <article className="article-card">
              {' '}
              <img
                src={asset('images/article-romance.webp')}
                width="322"
                height="144"
                loading="lazy"
                alt="Online romance scam warning"
              />{' '}
              <div className="article-body">
                {' '}
                <p className="article-category">Cybersecurity</p>{' '}
                <h3>
                  {' '}
                  <Link to="/blog/romance-scams-in-the-digital-age-how-cybercriminals-exploit-valentines-day">
                    Romance Scams in the Digital Age
                  </Link>{' '}
                </h3>{' '}
                <div className="article-meta">
                  {' '}
                  <Link to="/blog/romance-scams-in-the-digital-age-how-cybercriminals-exploit-valentines-day">
                    Read Article{' '}
                    <svg className="icon" aria-hidden="true">
                      {' '}
                      <use href="#arrow" />{' '}
                    </svg>{' '}
                    <span className="sr-only">: Romance Scams in the Digital Age</span>{' '}
                  </Link>{' '}
                </div>{' '}
              </div>{' '}
            </article>{' '}
            <article className="article-card">
              {' '}
              <img
                src={asset('images/webp/article-cyber-threats.webp')}
                width="322"
                height="144"
                loading="lazy"
                alt="Cybersecurity threat activity"
              />{' '}
              <div className="article-body">
                {' '}
                <p className="article-category">Cybersecurity</p>{' '}
                <h3>
                  {' '}
                  <Link to="/blog/top-cyber-threats-to-watch-out-for-in-2026">Top Cyber Threats in 2026</Link>{' '}
                </h3>{' '}
                <div className="article-meta">
                  {' '}
                  <Link to="/blog/top-cyber-threats-to-watch-out-for-in-2026">
                    Read Article{' '}
                    <svg className="icon" aria-hidden="true">
                      {' '}
                      <use href="#arrow" />{' '}
                    </svg>{' '}
                    <span className="sr-only">: Top Cyber Threats in 2026</span>{' '}
                  </Link>{' '}
                </div>{' '}
              </div>{' '}
            </article>{' '}
            <article className="article-card">
              {' '}
              <img
                src={asset('images/webp/article-cyber-evolve.webp')}
                width="322"
                height="144"
                loading="lazy"
                alt="Cybersecurity systems evolving"
              />{' '}
              <div className="article-body">
                {' '}
                <p className="article-category">Cybersecurity</p>{' '}
                <h3>
                  {' '}
                  <Link to="/blog/emerging-ransomware-tactics-what-you-should-know-in-2026">
                    Emerging Ransomware Tactics
                  </Link>{' '}
                </h3>{' '}
                <div className="article-meta">
                  {' '}
                  <Link to="/blog/emerging-ransomware-tactics-what-you-should-know-in-2026">
                    Read Article{' '}
                    <svg className="icon" aria-hidden="true">
                      {' '}
                      <use href="#arrow" />{' '}
                    </svg>{' '}
                    <span className="sr-only">: Emerging Ransomware Tactics</span>{' '}
                  </Link>{' '}
                </div>{' '}
              </div>{' '}
            </article>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <ConsultationSection />{' '}
    </>
  );
}
