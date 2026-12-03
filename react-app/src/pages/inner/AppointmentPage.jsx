// Schedule an Appointment | SkyView Technology
// Converted from html/appointment.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';

export default function AppointmentPage() {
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
      <section className="appointment-hero" aria-labelledby="appointment-hero-title">
        {' '}
        <div className="container">
          {' '}
          <div className="appointment-hero-inner">
            {' '}
            <h1 className="appointment-hero-title" id="appointment-hero-title">
              {' '}
              Schedule an
              <br /> <span className="appointment-accent">Appointment</span>
              <br /> With Us Now{' '}
            </h1>{' '}
            <p className="appointment-hero-desc">
              {' '}
              Whether you need immediate help with an IT issue, or want to discuss your long-term IT strategy. Our team
              is here to help. Call us at <a href="tel:+18559797435">(855) 979-7435</a> or complete the form below and
              we'll help in any way we can.{' '}
            </p>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section
        className="appointment-form-section"
        id="appointment-form-section"
        aria-labelledby="appointment-form-title"
      >
        {' '}
        <div className="container">
          {' '}
          <div className="appointment-form-card">
            {' '}
            <div className="form-header">
              {' '}
              <h2 className="form-title" id="appointment-form-title">
                {' '}
                Get in <span className="form-accent">Touch</span>{' '}
              </h2>{' '}
              <p className="form-subtitle"> Fill out the form below and a member of our team will be in touch soon. </p>{' '}
            </div>{' '}
            <form id="appointment-form" className="appointment-form">
              {' '}
              <div className="appointment-form-grid">
                {' '}
                <div className="appointment-form-group">
                  {' '}
                  <label htmlFor="app-full-name">
                    FULL NAME <span className="req">*</span>
                  </label>{' '}
                  <input
                    type="text"
                    id="app-full-name"
                    name="name"
                    className="appointment-form-input"
                    placeholder="John Smith"
                    autoComplete="name"
                    required
                  />{' '}
                </div>{' '}
                <div className="appointment-form-group">
                  {' '}
                  <label htmlFor="app-email">
                    EMAIL ADDRESS <span className="req">*</span>
                  </label>{' '}
                  <input
                    type="email"
                    id="app-email"
                    name="email"
                    className="appointment-form-input"
                    placeholder="john@company.com"
                    autoComplete="email"
                    required
                  />{' '}
                </div>{' '}
                <div className="appointment-form-group">
                  {' '}
                  <label htmlFor="app-phone">
                    PHONE NUMBER <span className="req">*</span>
                  </label>{' '}
                  <input
                    type="tel"
                    id="app-phone"
                    name="phone"
                    className="appointment-form-input"
                    placeholder="(555) 123-4567"
                    autoComplete="tel"
                    pattern={'[0-9+\\(\\).\\s\\-]{7,30}'}
                    required
                  />{' '}
                </div>{' '}
                <div className="appointment-form-group">
                  {' '}
                  <label htmlFor="app-job-title">JOB TITLE</label>{' '}
                  <input
                    type="text"
                    id="app-job-title"
                    name="job_title"
                    className="appointment-form-input"
                    placeholder="Your Job Title"
                    autoComplete="organization-title"
                  />{' '}
                </div>{' '}
                <div className="appointment-form-group">
                  {' '}
                  <label htmlFor="app-company">
                    COMPANY NAME <span className="req">*</span>
                  </label>{' '}
                  <input
                    type="text"
                    id="app-company"
                    name="company"
                    className="appointment-form-input"
                    placeholder="Your Company"
                    autoComplete="organization"
                    required
                  />{' '}
                </div>{' '}
                <div className="appointment-form-group">
                  {' '}
                  <label htmlFor="app-industry">INDUSTRY</label>{' '}
                  <select id="app-industry" name="industry" className="appointment-form-select" defaultValue="">
                    {' '}
                    <option value="" disabled>
                      Select an Option
                    </option>{' '}
                    <option value={'Healthcare & Medical'}> Healthcare &amp; Medical </option>{' '}
                    <option value={'Legal & Law Firms'}> Legal &amp; Law Firms </option>{' '}
                    <option value={'Financial & Accounting'}> Financial &amp; Accounting </option>{' '}
                    <option value={'Manufacturing & Logistics'}> Manufacturing &amp; Logistics </option>{' '}
                    <option value="Non-Profit">Non-Profit</option>{' '}
                    <option value={'Technology & Software'}> Technology &amp; Software </option>{' '}
                    <option value="Professional Services"> Professional Services </option>{' '}
                    <option value="Other">Other</option>{' '}
                  </select>{' '}
                </div>{' '}
                <div className="appointment-form-group">
                  {' '}
                  <label htmlFor="app-help">
                    HOW CAN WE HELP? <span className="req">*</span>
                  </label>{' '}
                  <select id="app-help" name="help_topic" className="appointment-form-select" required defaultValue="">
                    {' '}
                    <option value="" disabled>
                      Select an Option
                    </option>{' '}
                    <option value="Managed IT Services"> Managed IT Services </option>{' '}
                    <option value={'IT Help Desk & Support'}> IT Help Desk &amp; Support </option>{' '}
                    <option value={'Cloud & Microsoft 365'}> Cloud &amp; Microsoft 365 </option>{' '}
                    <option value={'Cybersecurity & Compliance'}> Cybersecurity &amp; Compliance </option>{' '}
                    <option value="Network Infrastructure"> Network Infrastructure </option>{' '}
                    <option value="Strategic vCIO Planning"> Strategic vCIO Planning </option>{' '}
                    <option value="Other">Other</option>{' '}
                  </select>{' '}
                </div>{' '}
                <div className="appointment-form-group">
                  {' '}
                  <label htmlFor="app-message">MESSAGE (OPTIONAL)</label>{' '}
                  <textarea
                    id="app-message"
                    name="message"
                    className="appointment-form-textarea"
                    placeholder="Tell us a bit about your needs..."
                    rows="3"
                  />{' '}
                </div>{' '}
              </div>{' '}
              <div className="appointment-form-actions">
                {' '}
                <button type="submit" className="appointment-submit-btn">
                  {' '}
                  Submit Request <span aria-hidden="true">→</span>{' '}
                </button>{' '}
                <div id="appointment-status" className="appointment-form-status" role="status" hidden />{' '}
              </div>{' '}
            </form>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="appointment-testimonial-section" aria-labelledby="testimonial-heading">
        {' '}
        <div className="container appointment-testimonial-container">
          {' '}
          <h2 className="appointment-testimonial-heading" id="testimonial-heading">
            {' '}
            Recent Customer Testimonials
            <br /> from a Business Like Yours:{' '}
          </h2>{' '}
          <div className="appointment-testimonial-card">
            {' '}
            <div className="appointment-quote-row">
              {' '}
              <div className="appointment-quote-icon" aria-hidden="true">
                {' '}
                <svg viewBox="0 0 24 24">
                  {' '}
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />{' '}
                </svg>{' '}
              </div>{' '}
              <p className="appointment-quote-text">
                {' '}
                It is a pleasure and a relief knowing that I can rely on Skyview 100%. Availability and dedication put
                forth for clients is immeasurable! Always a consistent level of performance from highly qualified
                technicians, an absolute understanding of our unique network and the ability to find ways to solve all
                requests quickly.{' '}
              </p>{' '}
            </div>{' '}
            <div className="appointment-client-row">
              {' '}
              <img
                className="appointment-client-avatar"
                src={asset('images/webp/client-marion-latest.webp')}
                width="40"
                height="40"
                alt="Marion A."
              />{' '}
              <div className="appointment-client-info">
                {' '}
                <span className="appointment-client-name">Marion A.</span>{' '}
                <span className="appointment-client-role">Skyview Technology Client</span>{' '}
              </div>{' '}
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
                src={asset('images/webp/article-cyber-office.webp')}
                width="322"
                height="144"
                loading="lazy"
                alt="Romance Scams in the Digital Age"
              />{' '}
              <div className="article-body">
                {' '}
                <p className="article-category">December 9, 2025</p>{' '}
                <h3>
                  <Link to="/blog/romance-scams-in-the-digital-age-how-cybercriminals-exploit-valentines-day">
                    {' '}
                    Romance Scams in the Digital Age: How Cybercriminals Exploit Valentine’s Day{' '}
                  </Link>
                </h3>{' '}
                <div className="article-meta">
                  {' '}
                  <span>By Michael Carcedo</span>{' '}
                  <Link to="/blog/romance-scams-in-the-digital-age-how-cybercriminals-exploit-valentines-day">
                    Read Article{' '}
                    <svg className="icon">
                      <use href="#arrow" />
                    </svg>
                    <span className="sr-only">: Romance Scams in the Digital Age</span>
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
                alt="Top Cyber Threats to Watch Out for in 2026"
              />{' '}
              <div className="article-body">
                {' '}
                <p className="article-category">December 9, 2025</p>{' '}
                <h3>
                  <Link to="/blog/top-cyber-threats-to-watch-out-for-in-2026">
                    Top Cyber Threats to Watch Out for in 2026
                  </Link>
                </h3>{' '}
                <div className="article-meta">
                  {' '}
                  <span>By Michael Carcedo</span>{' '}
                  <Link to="/blog/top-cyber-threats-to-watch-out-for-in-2026">
                    Read Article{' '}
                    <svg className="icon">
                      <use href="#arrow" />
                    </svg>
                    <span className="sr-only">: Top Cyber Threats to Watch Out for in 2026 (opens in new tab)</span>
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
                alt="Emerging Ransomware Tactics: What You Should Know in 2026"
              />{' '}
              <div className="article-body">
                {' '}
                <p className="article-category">December 9, 2025</p>{' '}
                <h3>
                  <Link to="/blog/emerging-ransomware-tactics-what-you-should-know-in-2026">
                    {' '}
                    Emerging Ransomware Tactics: What You Should Know in 2026{' '}
                  </Link>
                </h3>{' '}
                <div className="article-meta">
                  {' '}
                  <span>By Michael Carcedo</span>{' '}
                  <Link to="/blog/emerging-ransomware-tactics-what-you-should-know-in-2026">
                    Read Article{' '}
                    <svg className="icon">
                      <use href="#arrow" />
                    </svg>
                    <span className="sr-only">: Emerging Ransomware Tactics</span>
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
