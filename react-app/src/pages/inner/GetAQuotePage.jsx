// Get a Quote | SkyView Technology
// Converted from html/get-a-quote.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';

export default function GetAQuotePage() {
  return (
    <>
      <svg className="icon-definitions" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <symbol id="arrow" viewBox="0 0 24 24">
            {' '}
            <path d="M4 12h15m-6-6 6 6-6 6" />{' '}
          </symbol>
          <symbol id="chevron" viewBox="0 0 24 24">
            {' '}
            <path d="m9 5 7 7-7 7" />{' '}
          </symbol>
          <symbol id="phone" viewBox="0 0 24 24">
            {' '}
            <path d="m7 3 3 5-3 3a15 15 0 0 0 6 6l3-3 5 3v3c0 1-1 2-2 2C10 22 2 14 2 5c0-1 1-2 2-2z" />{' '}
          </symbol>
          <symbol id="pin" viewBox="0 0 24 24">
            {' '}
            <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /> <circle cx="12" cy="10" r="2.5" />{' '}
          </symbol>
          <symbol id="check" viewBox="0 0 24 24">
            {' '}
            <path d="m5 12 4 4L19 6" />{' '}
          </symbol>
          <symbol id="shield" viewBox="0 0 24 24">
            {' '}
            <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6z" /> <path d="m8 11 3 3 5-5" />{' '}
          </symbol>
        </defs>
      </svg>{' '}
      <section className="quote-hero" aria-labelledby="quote-hero-title">
        {' '}
        <img
          className="quote-hero-bg"
          src={asset('images/webp/hero-office.webp')}
          width="1920"
          height="676"
          alt="Modern SkyView Technology office lobby with glass conference rooms and illuminated branding"
          fetchpriority="high"
        />{' '}
        <div className="container quote-hero-inner">
          {' '}
          <div className="quote-hero-content">
            {' '}
            <h1 className="quote-hero-title" id="quote-hero-title">
              {' '}
              Get a <span className="quote-accent">Quote</span>{' '}
            </h1>{' '}
            <p className="quote-hero-desc">
              {' '}
              Tell us what you need, and our team will get back to you with the right solution for your business. Choose
              a service below to get started.{' '}
            </p>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="choose-service-section" id="services" aria-labelledby="choose-service-title">
        {' '}
        <div className="container">
          {' '}
          <div className="choose-service-header">
            {' '}
            <p className="choose-service-eyebrow">CHOOSE A SERVICE</p>{' '}
            <h2 className="choose-service-title" id="choose-service-title">
              {' '}
              What Would You Like a Quote For?{' '}
            </h2>{' '}
            <p className="choose-service-intro">
              {' '}
              Select the service you're interested in and we'll connect with you to learn more about your needs.{' '}
            </p>{' '}
          </div>{' '}
          <div className="service-quote-grid">
            {' '}
            <article className="service-quote-card">
              {' '}
              <div className="service-quote-body">
                {' '}
                <div className="service-quote-icon-badge" aria-hidden="true">
                  {' '}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {' '}
                    <rect x="2" y="3" width="20" height="14" rx="2" /> <line x1="8" y1="21" x2="16" y2="21" />{' '}
                    <line x1="12" y1="17" x2="12" y2="21" />{' '}
                  </svg>{' '}
                </div>{' '}
                <h3 className="service-quote-name">Managed IT</h3>{' '}
                <p className="service-quote-text">
                  {' '}
                  Get a quote for fully managed IT services tailored to your business needs.{' '}
                </p>{' '}
                <a className="service-quote-btn" href="#consultation">
                  Get A Quote{' '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {' '}
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </a>{' '}
              </div>{' '}
              <div className="service-quote-media">
                {' '}
                <img
                  src={asset('images/webp/card-managed-it.webp')}
                  width="580"
                  height="545"
                  alt="Enterprise data center server rack infrastructure with network cabling"
                  loading="lazy"
                />{' '}
              </div>{' '}
            </article>{' '}
            <article className="service-quote-card">
              {' '}
              <div className="service-quote-body">
                {' '}
                <div className="service-quote-icon-badge" aria-hidden="true">
                  {' '}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {' '}
                    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />{' '}
                    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />{' '}
                  </svg>{' '}
                </div>{' '}
                <h3 className="service-quote-name">IT Support</h3>{' '}
                <p className="service-quote-text">
                  {' '}
                  Get a quote for reliable IT support to keep your team productive and your business running.{' '}
                </p>{' '}
                <a className="service-quote-btn" href="#consultation">
                  Get A Quote{' '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {' '}
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </a>{' '}
              </div>{' '}
              <div className="service-quote-media">
                {' '}
                <img
                  src={asset('images/webp/card-it-support.webp')}
                  width="585"
                  height="545"
                  alt="SkyView IT support specialist answering technical inquiries"
                  loading="lazy"
                />{' '}
              </div>{' '}
            </article>{' '}
            <article className="service-quote-card">
              {' '}
              <div className="service-quote-body">
                {' '}
                <div className="service-quote-icon-badge" aria-hidden="true">
                  {' '}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {' '}
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />{' '}
                  </svg>{' '}
                </div>{' '}
                <h3 className="service-quote-name">Cybersecurity</h3>{' '}
                <p className="service-quote-text">
                  {' '}
                  Get a quote to strengthen your security and protect what matters most.{' '}
                </p>{' '}
                <a className="service-quote-btn" href="#consultation">
                  Get A Quote{' '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {' '}
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </a>{' '}
              </div>{' '}
              <div className="service-quote-media">
                {' '}
                <img
                  src={asset('images/webp/card-cybersecurity.webp')}
                  width="580"
                  height="485"
                  alt="Glowing cybersecurity digital lock and circuit network security architecture"
                  loading="lazy"
                />{' '}
              </div>{' '}
            </article>{' '}
            <article className="service-quote-card">
              {' '}
              <div className="service-quote-body">
                {' '}
                <div className="service-quote-icon-badge" aria-hidden="true">
                  {' '}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {' '}
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />{' '}
                  </svg>{' '}
                </div>{' '}
                <h3 className="service-quote-name">Cloud Services</h3>{' '}
                <p className="service-quote-text">
                  {' '}
                  Get a quote for secure and scalable cloud solutions for your business.{' '}
                </p>{' '}
                <a className="service-quote-btn" href="#consultation">
                  Get A Quote{' '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {' '}
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                </a>{' '}
              </div>{' '}
              <div className="service-quote-media">
                {' '}
                <img
                  src={asset('images/webp/card-cloud-services.webp')}
                  width="585"
                  height="485"
                  alt="Scalable enterprise cloud computing network across digital city landscape"
                  loading="lazy"
                />{' '}
              </div>{' '}
            </article>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="how-help-section" aria-labelledby="how-help-title">
        {' '}
        <div className="container how-help-inner">
          {' '}
          <div className="how-help-copy">
            {' '}
            <p className="how-help-eyebrow">HAVE A QUESTION?</p>{' '}
            <h2 className="how-help-title" id="how-help-title">
              How Can We Help?
            </h2>{' '}
            <p className="how-help-desc">
              {' '}
              Not sure which service is right for you? Our team is here to help.
              <br />
              Contact us and we'll point you in the right direction.{' '}
            </p>{' '}
          </div>{' '}
          <div className="how-help-divider" aria-hidden="true" />{' '}
          <div className="how-help-contacts">
            {' '}
            <a
              className="contact-method"
              href="tel:+18778183247"
              aria-label="Call SkyView Technology at (877) 818-3247"
            >
              {' '}
              <div className="contact-icon-circle" aria-hidden="true">
                {' '}
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  {' '}
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.72 11.72 0 0 0 3.68.59 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.72 11.72 0 0 0 .59 3.68 1 1 0 0 1-.25 1.02l-2.22 2.09z" />{' '}
                </svg>{' '}
              </div>{' '}
              <div className="contact-info">
                {' '}
                <span className="contact-label">Call Us</span> <span className="contact-value">(877) 818-3247</span>{' '}
              </div>{' '}
            </a>{' '}
            <a
              className="contact-method"
              href="mailto:info@skyviewtechnology.com"
              aria-label="Email SkyView Technology at info@skyviewtechnology.com"
            >
              {' '}
              <div className="contact-icon-circle" aria-hidden="true">
                {' '}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {' '}
                  <rect x="2" y="4" width="20" height="16" rx="2" />{' '}
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />{' '}
                </svg>{' '}
              </div>{' '}
              <div className="contact-info">
                {' '}
                <span className="contact-label">Email Us</span>{' '}
                <span className="contact-value">info@skyviewtechnology.com</span>{' '}
              </div>{' '}
            </a>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <ConsultationSection />{' '}
    </>
  );
}
