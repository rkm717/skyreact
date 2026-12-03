// About Us | A Different Kind of IT Company | SkyView Technology
// Converted from html/about-us.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';

export default function AboutUsPage() {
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
          <symbol id="about-arrow" viewBox="0 0 24 24">
            {' '}
            <path d="M4 12h15m-6-6 6 6-6 6" />{' '}
          </symbol>
          <symbol id="about-calendar" viewBox="0 0 24 24">
            {' '}
            <rect x="4" y="5" width="16" height="16" rx="2" /> <path d="M8 3v5m8-5v5M4 11h16" />{' '}
          </symbol>
          <symbol id="about-building" viewBox="0 0 24 24">
            {' '}
            <path d="M3 21h18M6 21V3h12v18M10 21v-4h4v4M9 7h1m4 0h1m-6 4h1m4 0h1" />{' '}
          </symbol>
          <symbol id="about-award" viewBox="0 0 24 24">
            {' '}
            <path d="m12 3 2.6 5.3 5.9.8-4.2 4.1 1 5.8-5.3-2.7L6.7 19l1-5.8L3.5 9.1l5.9-.8L12 3Zm6 0 1-1m1 5h2M3 17l-1 2" />{' '}
          </symbol>
          <symbol id="about-people" viewBox="0 0 24 24">
            {' '}
            <circle cx="9" cy="7" r="3" />{' '}
            <path d="M3 20v-3a6 6 0 0 1 12 0v3H3Zm13-16a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v2h-3" />{' '}
          </symbol>
          <symbol id="about-chart" viewBox="0 0 24 24">
            {' '}
            <path d="M4 12h4v8H4zm6-4h4v12h-4zm6-4h4v16h-4z" />{' '}
          </symbol>
          <symbol id="about-growth" viewBox="0 0 24 24">
            {' '}
            <path d="m4 17 6-6 4 4 6-9m-6 0h6v6" />{' '}
          </symbol>
          <symbol id="about-gear" viewBox="0 0 24 24">
            {' '}
            <path d="m10 3-1 3-3 1-3 3 2 3v4l4 1 3 3 3-3 4-1v-4l2-3-3-3-3-1-1-3h-4Z" /> <circle cx="12" cy="12" r="3" />{' '}
          </symbol>
          <symbol id="about-shield" viewBox="0 0 24 24">
            {' '}
            <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" /> <path d="m8 12 3 3 5-6" />{' '}
          </symbol>
          <symbol id="about-trust" viewBox="0 0 24 24">
            {' '}
            <circle cx="10" cy="7" r="3" /> <path d="M5 21v-4a5 5 0 0 1 10 0v4H5Zm11-18 4 1v4l-4 3-3-3V4l3-1Z" />{' '}
          </symbol>
          <symbol id="about-message" viewBox="0 0 24 24">
            {' '}
            <path d="M20 11a8 8 0 0 1-8 8H5l-3 2 2-6a8 8 0 1 1 16-4Z" /> <path d="M8 9h8m-8 4h5" />{' '}
          </symbol>
          <symbol id="about-search" viewBox="0 0 24 24">
            {' '}
            <circle cx="10" cy="10" r="6" /> <path d="m15 15 6 6" />{' '}
          </symbol>
          <symbol id="about-plan" viewBox="0 0 24 24">
            {' '}
            <rect x="5" y="3" width="14" height="18" rx="2" /> <path d="M9 3h6v4H9zm0 9h6m-6 4h4" />{' '}
          </symbol>
          <symbol id="about-check" viewBox="0 0 24 24">
            {' '}
            <path d="m5 12 5 5L20 7" />{' '}
          </symbol>
        </defs>
      </svg>{' '}
      <section className="hero-section" aria-labelledby="hero-title">
        {' '}
        <div
          className="hero-photo"
          role="img"
          aria-label="Two business professionals reviewing a laptop in a bright modern office"
        />{' '}
        <div className="container hero-inner">
          {' '}
          <div className="hero-content">
            {' '}
            <div className="locations">
              {' '}
              <Link to="/charlotte">
                <svg className="icon">
                  <use href="#pin" />
                </svg>
                Charlotte
              </Link>
              <Link to="/charleston">
                <svg className="icon">
                  <use href="#pin" />
                </svg>
                Charleston
              </Link>
              <Link to="/chicago">
                <svg className="icon">
                  <use href="#pin" />
                </svg>
                Chicago
              </Link>{' '}
            </div>{' '}
            <h1 id="hero-title">
              {' '}
              Dependable IT,
              <br />
              <span>Delivered With Care</span>{' '}
            </h1>{' '}
            <p>
              {' '}
              Our focus is simple: deliver reliable managed IT services that protect daily operations, support long-term
              planning, and provide the structure growing businesses need.{' '}
            </p>{' '}
            <Link className="button button-blue hero-cta" to="/appointment">
              Book an IT Health Check
            </Link>{' '}
            <ul className="hero-reassurance">
              {' '}
              <li>
                {' '}
                <svg className="icon">
                  <use href="#check" />
                </svg>
                No-pressure conversation{' '}
              </li>{' '}
              <li>
                {' '}
                <svg className="icon">
                  <use href="#check" />
                </svg>
                Practical recommendations{' '}
              </li>{' '}
              <li>
                {' '}
                <svg className="icon">
                  <use href="#check" />
                </svg>
                Speak with an IT expert{' '}
              </li>{' '}
            </ul>{' '}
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
            />{' '}
            <img
              className="fox-logo"
              src={asset('images/fox-news.webp')}
              alt="Fox News Channel"
              width="132"
              height="132"
            />{' '}
            <img
              className="award-logo"
              src={asset('images/award-channel.webp')}
              alt="Channel Futures top provider award"
              width="106"
              height="151"
            />{' '}
            <img
              className="award-logo"
              src={asset('images/award-msp.webp')}
              alt="Top managed service provider award"
              width="106"
              height="151"
            />{' '}
            <img
              className="award-logo"
              src={asset('images/award-2025.webp')}
              alt="2025 managed service provider award"
              width="106"
              height="151"
            />{' '}
            <img
              className="clutch-logo"
              src={asset('images/clutch.webp')}
              alt="Clutch top IT services company"
              width="149"
              height="154"
            />{' '}
            <img
              className="press-logo tribune-logo"
              src={asset('images/chicago-tribune.webp')}
              alt="Chicago Tribune"
              width="274"
              height="58"
            />{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <div className="skyview-about">
        {' '}
        <svg className="about-icon-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {' '}
          <defs>
            {' '}
            <symbol id="about-arrow" viewBox="0 0 24 24">
              {' '}
              <path d="M4 12h15m-6-6 6 6-6 6" />{' '}
            </symbol>{' '}
            <symbol id="about-calendar" viewBox="0 0 24 24">
              {' '}
              <rect x="4" y="5" width="16" height="16" rx="2" /> <path d="M8 3v5m8-5v5M4 11h16" />{' '}
            </symbol>{' '}
            <symbol id="about-building" viewBox="0 0 24 24">
              {' '}
              <path d="M3 21h18M6 21V3h12v18M10 21v-4h4v4M9 7h1m4 0h1m-6 4h1m4 0h1" />{' '}
            </symbol>{' '}
            <symbol id="about-award" viewBox="0 0 24 24">
              {' '}
              <path d="m12 3 2.6 5.3 5.9.8-4.2 4.1 1 5.8-5.3-2.7L6.7 19l1-5.8L3.5 9.1l5.9-.8L12 3Zm6 0 1-1m1 5h2M3 17l-1 2" />{' '}
            </symbol>{' '}
            <symbol id="about-people" viewBox="0 0 24 24">
              {' '}
              <circle cx="9" cy="7" r="3" />{' '}
              <path d="M3 20v-3a6 6 0 0 1 12 0v3H3Zm13-16a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v2h-3" />{' '}
            </symbol>{' '}
            <symbol id="about-chart" viewBox="0 0 24 24">
              {' '}
              <path d="M4 12h4v8H4zm6-4h4v12h-4zm6-4h4v16h-4z" />{' '}
            </symbol>{' '}
            <symbol id="about-growth" viewBox="0 0 24 24">
              {' '}
              <path d="m4 17 6-6 4 4 6-9m-6 0h6v6" />{' '}
            </symbol>{' '}
            <symbol id="about-gear" viewBox="0 0 24 24">
              {' '}
              <path d="m10 3-1 3-3 1-3 3 2 3v4l4 1 3 3 3-3 4-1v-4l2-3-3-3-3-1-1-3h-4Z" />{' '}
              <circle cx="12" cy="12" r="3" />{' '}
            </symbol>{' '}
            <symbol id="about-shield" viewBox="0 0 24 24">
              {' '}
              <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" /> <path d="m8 12 3 3 5-6" />{' '}
            </symbol>{' '}
            <symbol id="about-trust" viewBox="0 0 24 24">
              {' '}
              <circle cx="10" cy="7" r="3" /> <path d="M5 21v-4a5 5 0 0 1 10 0v4H5Zm11-18 4 1v4l-4 3-3-3V4l3-1Z" />{' '}
            </symbol>{' '}
            <symbol id="about-message" viewBox="0 0 24 24">
              {' '}
              <path d="M20 11a8 8 0 0 1-8 8H5l-3 2 2-6a8 8 0 1 1 16-4Z" /> <path d="M8 9h8m-8 4h5" />{' '}
            </symbol>{' '}
            <symbol id="about-search" viewBox="0 0 24 24">
              {' '}
              <circle cx="10" cy="10" r="6" /> <path d="m15 15 6 6" />{' '}
            </symbol>{' '}
            <symbol id="about-plan" viewBox="0 0 24 24">
              {' '}
              <rect x="5" y="3" width="14" height="18" rx="2" /> <path d="M9 3h6v4H9zm0 9h6m-6 4h4" />{' '}
            </symbol>{' '}
            <symbol id="about-check" viewBox="0 0 24 24">
              {' '}
              <path d="m5 12 5 5L20 7" />{' '}
            </symbol>{' '}
          </defs>{' '}
        </svg>{' '}
        <section className="about-founder" aria-labelledby="about-founder-title">
          {' '}
          <div className="about-container about-founder-grid">
            {' '}
            <div
              className="about-photo about-founder-photo"
              role="img"
              aria-label="Michael Camodeca, SkyView Technology founder and CEO. People build progress."
            />{' '}
            <div className="about-founder-copy">
              {' '}
              <p className="about-eyebrow">Meet Michael, our founder &amp; CEO</p>{' '}
              <h2 id="about-founder-title">
                {' '}
                Leading with Experience.
                <br />
                Guided by People.{' '}
              </h2>{' '}
              <p>
                {' '}
                Michael Camodeca built SkyView Technology by listening first. With more than two decades of consulting
                experience, he advises leadership teams on network changes, cybersecurity insurance reviews, AI
                adoption, budgeting, and long-term IT planning.{' '}
              </p>{' '}
              <p> His hands-on, people-first approach continues to shape the way we support our clients today. </p>{' '}
              <div className="about-founder-signoff">
                {' '}
                <p className="about-signature">Michael Camodeca</p>{' '}
                <p className="about-founder-name">Michael Camodeca</p> <p>Founder &amp; CEO</p>{' '}
              </div>{' '}
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <section className="about-team" aria-labelledby="about-team-title">
          {' '}
          <div className="about-container about-two-column">
            {' '}
            <div className="about-team-copy">
              {' '}
              <p className="about-eyebrow">The people behind SkyView</p>{' '}
              <h2 id="about-team-title">
                {' '}
                Familiar Faces. Consistent
                <br />
                Support.{' '}
              </h2>{' '}
              <p>
                {' '}
                At SkyView, clients work with a dedicated lead engineer and a team that becomes familiar with their
                business, systems, and technology environment.{' '}
              </p>{' '}
              <p>
                {' '}
                Many team members have been with SkyView for years, helping provide the consistency, accountability, and
                personal service clients value. New engineers are carefully vetted and undergo background checks before
                working with clients.{' '}
              </p>{' '}
              <p>
                {' '}
                Michael and Michele are often known to clients as “M&amp;M.” For many clients, that familiarity is part
                of the SkyView experience—you know who you are calling and who is responsible for helping your business.{' '}
              </p>{' '}
              <p>
                {' '}
                Michael, Michele, and Carlos are part of the wider SkyView team, working alongside experienced IT
                professionals to build long-term relationships and deliver dependable, responsive support.{' '}
              </p>{' '}
              <Link className="about-button" to="/appointment">
                Meet Our Team{' '}
                <svg aria-hidden="true">
                  <use href="#about-arrow" />
                </svg>
              </Link>{' '}
            </div>{' '}
            <div
              className="about-photo about-team-photo"
              role="img"
              aria-label="Carlos Nunez, lead engineer with SkyView for 10 years; Michele Hawley, operations manager with SkyView for 8 years; and Michael Camodeca, president and CEO, working together at a laptop."
            />{' '}
          </div>{' '}
        </section>{' '}
        <section className="about-values" aria-labelledby="about-values-title">
          {' '}
          <div className="about-container">
            {' '}
            <p className="about-eyebrow">Our values in practice</p>{' '}
            <h2 id="about-values-title">What Drives Us Every Day</h2>{' '}
            <div className="about-values-grid">
              {' '}
              <article className="about-value-card">
                {' '}
                <span className="about-value-icon">
                  <svg aria-hidden="true">
                    <use href="#about-chart" />
                  </svg>
                </span>{' '}
                <h3>Productivity comes first.</h3>{' '}
                <p> We help you get the most from your technology so your team can do great work. </p>{' '}
              </article>{' '}
              <article className="about-value-card">
                {' '}
                <span className="about-value-icon">
                  <svg aria-hidden="true">
                    <use href="#about-growth" />
                  </svg>
                </span>{' '}
                <h3>Your growth matters.</h3>{' '}
                <p> We take time to understand your goals and support your success at every stage. </p>{' '}
              </article>{' '}
              <article className="about-value-card">
                {' '}
                <span className="about-value-icon">
                  <svg aria-hidden="true">
                    <use href="#about-gear" />
                  </svg>
                </span>{' '}
                <h3>Solutions tailored to you.</h3>{' '}
                <p> Every business is different, so we create practical, right-sized solutions for your needs. </p>{' '}
              </article>{' '}
              <article className="about-value-card">
                {' '}
                <span className="about-value-icon">
                  <svg aria-hidden="true">
                    <use href="#about-shield" />
                  </svg>
                </span>{' '}
                <h3>Proactive, not reactive.</h3>{' '}
                <p> We work to prevent issues before they happen, helping you stay secure and productive. </p>{' '}
              </article>{' '}
              <article className="about-value-card">
                {' '}
                <span className="about-value-icon">
                  <svg aria-hidden="true">
                    <use href="#about-trust" />
                  </svg>
                </span>{' '}
                <h3>Trust through transparency.</h3>{' '}
                <p> We believe in honest conversations and clear guidance you can count on. </p>{' '}
              </article>{' '}
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <section className="about-process" aria-labelledby="about-process-title">
          {' '}
          <div className="about-container">
            {' '}
            <p className="about-eyebrow">How we approach every engagement</p>{' '}
            <h2 id="about-process-title"> A Clear Process. A Stronger Partnership. </h2>{' '}
            <ol className="about-process-list">
              {' '}
              <li>
                {' '}
                <div className="about-step-heading">
                  {' '}
                  <span className="about-step-icon">
                    <svg aria-hidden="true">
                      {' '}
                      <use href="#about-message" />
                    </svg>
                  </span>
                  <span>01</span>{' '}
                </div>{' '}
                <h3>Meeting</h3> <p> We start with a conversation to learn about your business and goals. </p>{' '}
              </li>{' '}
              <li>
                {' '}
                <div className="about-step-heading">
                  {' '}
                  <span className="about-step-icon">
                    <svg aria-hidden="true">
                      {' '}
                      <use href="#about-search" />
                    </svg>
                  </span>
                  <span>02</span>{' '}
                </div>{' '}
                <h3>Understanding</h3> <p> We take time to assess your environment, challenges and opportunities. </p>{' '}
              </li>{' '}
              <li>
                {' '}
                <div className="about-step-heading">
                  {' '}
                  <span className="about-step-icon">
                    <svg aria-hidden="true">
                      {' '}
                      <use href="#about-plan" />
                    </svg>
                  </span>
                  <span>03</span>{' '}
                </div>{' '}
                <h3>Planning</h3> <p>We develop a right-sized strategy tailored to your needs.</p>{' '}
              </li>{' '}
              <li>
                {' '}
                <div className="about-step-heading">
                  {' '}
                  <span className="about-step-icon">
                    <svg aria-hidden="true">
                      {' '}
                      <use href="#about-check" />
                    </svg>
                  </span>
                  <span>04</span>{' '}
                </div>{' '}
                <h3>Delivering</h3> <p> We put the plan into action and remain by your side for ongoing support. </p>{' '}
              </li>{' '}
            </ol>{' '}
          </div>{' '}
        </section>{' '}
        <section className="about-technology" aria-labelledby="about-technology-title">
          {' '}
          <div className="about-container about-technology-grid">
            {' '}
            <div
              className="about-photo about-technology-photo"
              role="img"
              aria-label="SkyView office interior with the words Technology Empowers People on a navy wall."
            />{' '}
            <div className="about-technology-copy">
              {' '}
              <p className="about-eyebrow"> Built on relationships. Backed by experience. </p>{' '}
              <h2 id="about-technology-title">
                {' '}
                IT Support That Lets You Focus
                <br />
                Forward{' '}
              </h2>{' '}
              <p>
                {' '}
                At SkyView, we remove the technology burden so you can focus on what you do best. Our team provides
                steady support, thoughtful advice, and familiar people who take responsibility for outcomes.{' '}
              </p>{' '}
              <Link className="about-button" to="/appointment">
                Book an IT health check{' '}
                <svg aria-hidden="true">
                  <use href="#about-arrow" />
                </svg>
              </Link>{' '}
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <section className="about-support-cta" aria-labelledby="about-support-title">
          {' '}
          <div className="about-container">
            {' '}
            <div className="about-support-copy">
              {' '}
              <h2 id="about-support-title">
                {' '}
                We All Know that Success Requires a <br />
                Strong Support System{' '}
              </h2>{' '}
              <p>
                {' '}
                We’re proud to serve Medical Practices, Legal Practices, Non-Profit Businesses, <br />
                Technology companies, Service Companies, and other businesses.{' '}
              </p>{' '}
              <Link className="about-button about-button-filled" to="/get-a-quote">
                Get in touch today{' '}
                <svg aria-hidden="true">
                  <use href="#about-arrow" />
                </svg>
              </Link>{' '}
            </div>{' '}
          </div>{' '}
        </section>{' '}
      </div>{' '}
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
