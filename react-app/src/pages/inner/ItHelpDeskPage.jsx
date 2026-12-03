// IT Help Desk Support | SkyView Technology
// Converted from html/it-help-desk.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';
import TestimonialsSection from '../../components/home/TestimonialsSection.jsx';

export default function ItHelpDeskPage() {
  return (
    <>
      <svg className="icon-definitions" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <symbol id="arrow" viewBox="0 0 24 24">
            {' '}
            <path d="M4 12h15m-6-6 6 6-6 6" />{' '}
          </symbol>
          <symbol id="icon-arrow" viewBox="0 0 24 24">
            {' '}
            <path d="M4 12h15m-6-6 6 6-6 6" />{' '}
          </symbol>
          <symbol id="chevron" viewBox="0 0 24 24">
            {' '}
            <path d="m9 5 7 7-7 7" />{' '}
          </symbol>
          <symbol id="icon-chevron" viewBox="0 0 24 24">
            {' '}
            <path d="m9 5 7 7-7 7" />{' '}
          </symbol>
          <symbol id="phone" viewBox="0 0 24 24">
            {' '}
            <path d="m7 3 3 5-3 3a15 15 0 0 0 6 6l3-3 5 3v3c0 1-1 2-2 2C10 22 2 14 2 5c0-1 1-2 2-2z" />{' '}
          </symbol>
          <symbol id="icon-phone" viewBox="0 0 24 24">
            {' '}
            <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2-2-5Z" />{' '}
          </symbol>
          <symbol id="pin" viewBox="0 0 24 24">
            {' '}
            <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /> <circle cx="12" cy="10" r="2.5" />{' '}
          </symbol>
          <symbol id="icon-pin" viewBox="0 0 24 24">
            {' '}
            <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /> <circle cx="12" cy="10" r="2.5" />{' '}
          </symbol>
          <symbol id="check" viewBox="0 0 24 24">
            {' '}
            <path d="m5 12 4 4L19 6" />{' '}
          </symbol>
          <symbol id="icon-check" viewBox="0 0 24 24">
            {' '}
            <circle cx="12" cy="12" r="10" /> <path d="m7.5 12 3 3 6-6" />{' '}
          </symbol>
          <symbol id="shield" viewBox="0 0 24 24">
            {' '}
            <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6z" /> <path d="m8 11 3 3 5-5" />{' '}
          </symbol>
        </defs>
      </svg>{' '}
      <section className="hero-section" aria-labelledby="hero-title">
        {' '}
        <img
          className="hero-image"
          src={asset('images/webp/hero-support.webp')}
          width="1919"
          height="676"
          alt="Smiling SkyView help desk specialist wearing a headset"
          fetchpriority="high"
        />{' '}
        <div className="container hero-inner">
          {' '}
          <div className="locations">
            {' '}
            <Link to="/charlotte">
              <svg className="icon" aria-hidden="true">
                {' '}
                <use href="#icon-pin" />
              </svg>
              Charlotte
            </Link>
            <Link to="/charleston">
              <svg className="icon" aria-hidden="true">
                {' '}
                <use href="#icon-pin" />
              </svg>
              Charleston
            </Link>
            <Link to="/chicago">
              <svg className="icon" aria-hidden="true">
                {' '}
                <use href="#icon-pin" />
              </svg>
              Chicago
            </Link>{' '}
          </div>{' '}
          <h1 id="hero-title">
            {' '}
            Superior IT Support with
            <br className="desktop-break" /> SkyView Technology’s
            <br className="desktop-break" /> <span>IT Help Desk</span>{' '}
          </h1>{' '}
          <p className="hero-description">
            {' '}
            Comprehensive, rapid and reliable IT support to keep your people productive and your business running. Our
            knowledgeable help desk team resolves issues quickly, minimizes downtime and ensures seamless business
            operations.{' '}
          </p>{' '}
          <div className="button-group">
            {' '}
            <Link className="button button-primary hero-button" to="/appointment">
              Speak to an Expert
            </Link>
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
          <div className="section-heading overview-heading">
            {' '}
            <div>
              {' '}
              <p className="eyebrow">Overview</p> <h2 id="overview-title"> Responsive and Effective IT Assistance </h2>{' '}
            </div>{' '}
            <p className="section-intro">
              {' '}
              SkyView Technology’s IT Help Desk provides end-to-end support for all your technology issues. Our experts
              are here to answer your questions, resolve problems and keep your systems running smoothly—so you can
              focus on what you do best.{' '}
            </p>{' '}
          </div>{' '}
          <div className="feature-grid">
            {' '}
            <article className="feature-card">
              {' '}
              <img
                className="feature-icon"
                src={asset('images/quick-response.webp')}
                width="70"
                height="70"
                alt=""
              />{' '}
              <h3>
                {' '}
                Quick Response IT
                <br /> Support{' '}
              </h3>{' '}
              <p> Fast resolution to minimize downtime and keep your team productive. </p>{' '}
            </article>{' '}
            <article className="feature-card">
              {' '}
              <img className="feature-icon" src={asset('images/solutions.webp')} width="70" height="70" alt="" />{' '}
              <h3>
                {' '}
                Wide Range of IT
                <br /> Solutions{' '}
              </h3>{' '}
              <p>Support for hardware, software, networks, cloud and more.</p>{' '}
            </article>{' '}
            <article className="feature-card">
              {' '}
              <img
                className="feature-icon"
                src={asset('images/remote-support.webp')}
                width="70"
                height="70"
                alt=""
              />{' '}
              <h3>
                {' '}
                Remote and On-Site
                <br /> Support{' '}
              </h3>{' '}
              <p>Flexible support options to fit your business needs.</p>{' '}
            </article>{' '}
            <article className="feature-card">
              {' '}
              <img className="feature-icon" src={asset('images/monitoring.webp')} width="70" height="70" alt="" />{' '}
              <h3>
                {' '}
                Proactive System
                <br /> Monitoring{' '}
              </h3>{' '}
              <p>Identify and fix issues before they impact your business.</p>{' '}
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
        {' '}
        <img
          className="support-image"
          src={asset('images/support-team.webp')}
          width="1049"
          height="642"
          alt="IT professionals monitoring business systems in a network operations center"
          loading="lazy"
        />{' '}
        <div className="container support-inner">
          {' '}
          <div className="support-copy">
            {' '}
            <p className="eyebrow eyebrow-cyan">Keep Your Business Moving</p>{' '}
            <h2 id="support-title">
              {' '}
              IT Support That Keeps
              <br />
              <span>Your Business Moving</span>{' '}
            </h2>{' '}
            <p>
              {' '}
              Our help desk team works as an extension of your business, providing reliable support, clear communication
              and efficient issue resolution.{' '}
            </p>{' '}
            <ul className="benefit-list">
              {' '}
              <li>
                {' '}
                <svg className="icon" aria-hidden="true">
                  {' '}
                  <use href="#icon-check" />
                </svg>
                Minimized downtime{' '}
              </li>{' '}
              <li>
                {' '}
                <svg className="icon" aria-hidden="true">
                  {' '}
                  <use href="#icon-check" />
                </svg>
                Improved employee productivity{' '}
              </li>{' '}
              <li>
                {' '}
                <svg className="icon" aria-hidden="true">
                  {' '}
                  <use href="#icon-check" />
                </svg>
                Cost-effective IT support{' '}
              </li>{' '}
              <li>
                {' '}
                <svg className="icon" aria-hidden="true">
                  {' '}
                  <use href="#icon-check" />
                </svg>
                A more secure and stable IT environment{' '}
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
          <div className="stats-grid service-award-stats">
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
      <section className="why-section section-pale" id="why-skyview" aria-labelledby="why-title">
        {' '}
        <div className="container">
          {' '}
          <div className="why-block">
            <div className="section-heading why-heading">
              {' '}
              <div>
                {' '}
                <p className="eyebrow">Why Choose SkyView Technology</p>{' '}
                <h2 id="why-title">
                  {' '}
                  Why Choose SkyView
                  <br /> Technology for IT Help Desk Support?{' '}
                </h2>{' '}
              </div>{' '}
              <p className="section-intro">
                {' '}
                We combine technical expertise with a people-first mindset to deliver IT help desk services that make a
                real difference.{' '}
              </p>{' '}
            </div>
            <div className="feature-grid">
              {' '}
              <article className="feature-card">
                {' '}
                <img
                  className="feature-icon"
                  src={asset('images/icon-onsite.webp')}
                  width="70"
                  height="70"
                  alt=""
                  loading="lazy"
                />{' '}
                <h3>
                  {' '}
                  Skilled IT
                  <br /> Professionals{' '}
                </h3>{' '}
                <p>Certified experts with real-world experience.</p>{' '}
              </article>{' '}
              <article className="feature-card">
                {' '}
                <img
                  className="feature-icon"
                  src={asset('images/quick-response.webp')}
                  width="70"
                  height="70"
                  alt=""
                  loading="lazy"
                />{' '}
                <h3>
                  {' '}
                  Rapid Issue
                  <br /> Resolution{' '}
                </h3>{' '}
                <p>Get back to work faster with efficient support.</p>{' '}
              </article>{' '}
              <article className="feature-card">
                {' '}
                <img
                  className="feature-icon"
                  src={asset('images/icon-managed.webp')}
                  width="70"
                  height="70"
                  alt=""
                  loading="lazy"
                />{' '}
                <h3>
                  {' '}
                  Customized Support
                  <br /> Plans{' '}
                </h3>{' '}
                <p>Flexible services tailored to your business needs.</p>{' '}
              </article>{' '}
              <article className="feature-card">
                {' '}
                <img
                  className="feature-icon"
                  src={asset('images/customer-service.webp')}
                  width="70"
                  height="70"
                  alt=""
                  loading="lazy"
                />{' '}
                <h3>
                  {' '}
                  Dedicated Customer
                  <br /> Service{' '}
                </h3>{' '}
                <p>A friendly team that’s always here for you.</p>{' '}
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
      <section className="faq-section" id="faq" aria-labelledby="faq-title">
        {' '}
        <div className="container faq-layout">
          {' '}
          <div className="faq-introduction">
            {' '}
            <p className="eyebrow">Frequently Asked Questions</p>{' '}
            <h2 id="faq-title">
              {' '}
              IT Help Desk Services
              <br /> FAQ{' '}
            </h2>{' '}
            <div className="faq-contact">
              {' '}
              <h3>Still have questions?</h3>{' '}
              <p> Our team is here to help. Get in touch and we’ll be happy to provide more information. </p>{' '}
              <Link className="button button-small button-outline-light" to="/appointment">
                Contact Us{' '}
                <svg className="icon" aria-hidden="true">
                  {' '}
                  <use href="#icon-arrow" />
                </svg>
              </Link>{' '}
            </div>{' '}
          </div>{' '}
          <div className="faq-list">
            {' '}
            <details className="faq-item">
              {' '}
              <summary>
                {' '}
                What is an IT Help Desk service, and how can it benefit my business?
                <span className="faq-indicator" aria-hidden="true" />{' '}
              </summary>{' '}
              <div className="faq-answer">
                {' '}
                <p>
                  {' '}
                  An IT Help Desk is your single point of contact for resolving technology issues — from software
                  glitches and email problems to hardware failures and network disruptions.{' '}
                </p>{' '}
              </div>{' '}
            </details>{' '}
            <details className="faq-item">
              {' '}
              <summary>
                {' '}
                How quickly can I expect a response when I submit an IT issue?
                <span className="faq-indicator" aria-hidden="true" />{' '}
              </summary>{' '}
              <div className="faq-answer">
                {' '}
                <p>
                  {' '}
                  Quick response is one of our top priorities. Our team is dedicated to resolving IT issues efficiently,
                  and most requests are addressed promptly to minimize any disruption to your business. For urgent
                  issues that could impact revenue or customer satisfaction, we prioritize rapid resolution.{' '}
                </p>{' '}
              </div>{' '}
            </details>{' '}
            <details className="faq-item">
              {' '}
              <summary>
                {' '}
                Do you provide both remote and on-site support?
                <span className="faq-indicator" aria-hidden="true" />{' '}
              </summary>{' '}
              <div className="faq-answer">
                {' '}
                <p>
                  {' '}
                  Yes. Many IT issues can be resolved quickly through secure remote support, allowing us to address
                  problems within minutes. When an issue requires hands-on attention — such as hardware repairs or
                  network installations — our team provides on-site assistance to resolve the challenge effectively.{' '}
                </p>{' '}
              </div>{' '}
            </details>{' '}
            <details className="faq-item">
              {' '}
              <summary>
                {' '}
                What types of IT issues can your Help Desk handle?
                <span className="faq-indicator" aria-hidden="true" />{' '}
              </summary>{' '}
              <div className="faq-answer">
                {' '}
                <p>
                  {' '}
                  Our IT experts are equipped to address a broad spectrum of IT challenges, including software
                  troubleshooting, hardware issues, email and connectivity problems, printer and peripheral support,
                  user account management, and more. If it's technology-related, our Help Desk is your first call.{' '}
                </p>{' '}
              </div>{' '}
            </details>{' '}
            <details className="faq-item">
              {' '}
              <summary>
                {' '}
                What does proactive system monitoring mean, and is it included?
                <span className="faq-indicator" aria-hidden="true" />{' '}
              </summary>{' '}
              <div className="faq-answer">
                {' '}
                <p>
                  {' '}
                  Proactive monitoring means we continuously watch your IT systems to identify and resolve potential
                  issues before they become costly problems. Rather than waiting for something to break, we work to
                  prevent disruptions — keeping your business running smoothly and reducing the number of issues you
                  experience in the first place.{' '}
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
          alt="A climber looking across mountain peaks. Technology for what’s next: reliable support, stronger security, a more productive business."
          loading="lazy"
        />{' '}
        <div className="container quote-inner">
          {' '}
          <div className="quote-copy">
            {' '}
            <p className="eyebrow eyebrow-cyan">Ready for Better IT Support?</p>{' '}
            <h2 id="quote-title">
              {' '}
              Get a Quote on IT Support
              <br /> Services{' '}
            </h2>{' '}
            <p>
              {' '}
              Whether you need immediate help or want to discuss a long-term
              <br className="desktop-break" /> IT strategy, we’re here to help.{' '}
            </p>{' '}
            <div className="button-group">
              {' '}
              <Link className="button button-cyan" to="/appointment">
                Speak to an Expert{' '}
                <svg className="icon" aria-hidden="true">
                  {' '}
                  <use href="#icon-arrow" />
                </svg>
              </Link>
              <Link className="button button-outline-white" to="/get-a-quote">
                Get a Quote
              </Link>{' '}
            </div>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="insights-section section" id="insights" aria-labelledby="insights-title">
        {' '}
        <div className="container insights-grid">
          {' '}
          <div className="insights-introduction">
            {' '}
            <p className="eyebrow">Insights from SkyView</p>{' '}
            <h2 id="insights-title">
              {' '}
              Useful before the first
              <br />
              conversation.{' '}
            </h2>{' '}
            <p>
              {' '}
              Practical insights, expert advice and the latest trends to help you make better technology decisions.{' '}
            </p>{' '}
          </div>{' '}
          <div className="article-grid">
            {' '}
            <article className="article-card">
              {' '}
              <img
                src={asset('images/article-in-house.webp')}
                width="322"
                height="144"
                loading="lazy"
                alt="IT professionals collaborating in an office"
              />{' '}
              <div className="article-body">
                {' '}
                <p className="article-category">IT Support</p>{' '}
                <h3>
                  <Link to="/blog/do-you-really-need-in-house-it-support">Do You Really Need In-House IT Support?</Link>
                </h3>{' '}
                <div className="article-meta">
                  {' '}
                  <time dateTime="2026-07-23">Jul 23, 2026</time>
                  <Link to="/blog/do-you-really-need-in-house-it-support">
                    Read Article{' '}
                    <svg className="icon">
                      <use href="#arrow" />
                    </svg>
                    <span className="sr-only">: Do You Really Need In-House IT Support?</span>
                  </Link>{' '}
                </div>{' '}
              </div>{' '}
            </article>{' '}
            <article className="article-card">
              {' '}
              <img
                src={asset('images/article-costs.webp')}
                width="322"
                height="144"
                loading="lazy"
                alt="A team discussing their technology support"
              />{' '}
              <div className="article-body">
                {' '}
                <p className="article-category">IT Support</p>{' '}
                <h3>
                  <Link to="/blog/hidden-cost-of-good-enough-it-support">
                    The Hidden Costs of “Good Enough” IT Support Services
                  </Link>
                </h3>{' '}
                <div className="article-meta">
                  {' '}
                  <time dateTime="2026-07-05">Jul 5, 2026</time>
                  <Link to="/blog/hidden-cost-of-good-enough-it-support">
                    Read Article{' '}
                    <svg className="icon">
                      <use href="#arrow" />
                    </svg>
                    <span className="sr-only">: The Hidden Costs of Good Enough IT Support Services</span>
                  </Link>{' '}
                </div>{' '}
              </div>{' '}
            </article>{' '}
            <article className="article-card">
              {' '}
              <img
                src={asset('images/article-ai.webp')}
                width="322"
                height="144"
                loading="lazy"
                alt="A technology professional exploring machine learning"
              />{' '}
              <div className="article-body">
                {' '}
                <p className="article-category">AI, Machine Learning</p>{' '}
                <h3>
                  <Link to="/blog/machine-learning-business-efficiency">
                    {' '}
                    How Can Machine Learning (ML) Enhance Business Operations?{' '}
                  </Link>
                </h3>{' '}
                <div className="article-meta">
                  {' '}
                  <time dateTime="2025-12-09">Dec 9, 2025</time>
                  <Link to="/blog/machine-learning-business-efficiency">
                    Read Article{' '}
                    <svg className="icon">
                      <use href="#arrow" />
                    </svg>
                    <span className="sr-only">: How Can Machine Learning Enhance Business Operations?</span>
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
