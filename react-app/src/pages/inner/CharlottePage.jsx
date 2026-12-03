// IT Support Charlotte NC | SkyView Technology
// Converted from html/charlotte.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';

export default function CharlottePage() {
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
          <symbol id="clock" viewBox="0 0 24 24">
            {' '}
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />{' '}
            <polyline
              points="12 6 12 12 16 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />{' '}
          </symbol>
          <symbol id="check" viewBox="0 0 24 24">
            {' '}
            <path d="m5 12 4 4L19 6" />{' '}
          </symbol>
          <symbol id="shield" viewBox="0 0 24 24">
            {' '}
            <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6z" /> <path d="m8 11 3 3 5-5" />{' '}
          </symbol>
          <symbol id="gear" viewBox="0 0 24 24">
            {' '}
            <path d="m10 3-1 3-3 1-3 3 2 3v4l4 1 3 3 3-3 4-1v-4l2-3-3-3-3-1-1-3h-4Z" /> <circle cx="12" cy="12" r="3" />{' '}
          </symbol>
          <symbol id="cloud" viewBox="0 0 24 24">
            {' '}
            <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />{' '}
          </symbol>
          <symbol id="network" viewBox="0 0 24 24">
            {' '}
            <rect x="2" y="2" width="6" height="6" rx="1" /> <rect x="16" y="2" width="6" height="6" rx="1" />{' '}
            <rect x="9" y="16" width="6" height="6" rx="1" />{' '}
            <path d="M5 8v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M12 12v4" />{' '}
          </symbol>
        </defs>
      </svg>{' '}
      <section className="chicago-hero location-hero" aria-labelledby="charlotte-hero-title">
        {' '}
        <img
          className="chicago-hero-bg location-hero-bg"
          src={asset('images/webp/charleston.webp')}
          alt="Charlotte NC uptown skyline"
          fetchpriority="high"
          width="830"
          height="540"
        />{' '}
        <div className="container">
          {' '}
          <div className="chicago-hero-content location-hero-content">
            {' '}
            <a href="#charlotte-office" className="chicago-location-tag location-hero-tag">
              {' '}
              <svg className="icon">
                <use href="#pin" />
              </svg>{' '}
              <span>Charlotte Office • 10130 Perimeter Pkwy. Suite 200</span>{' '}
            </a>{' '}
            <h1 id="charlotte-hero-title">
              {' '}
              IT Support
              <br /> <span className="color-cyan">Charlotte</span>{' '}
            </h1>{' '}
            <p className="chicago-hero-lead">Stable Systems. Clear Costs. Local Accountability.</p>{' '}
            <p>
              {' '}
              For over 17 years, Charlotte businesses have trusted SkyView to keep their IT secure and their teams
              productive. We combine proactive monitoring and hands-on support to keep IT structured and predictable.{' '}
            </p>{' '}
            <div className="chicago-hero-actions location-hero-actions">
              {' '}
              <Link to="/appointment" className="button button-primary hero-button">
                {' '}
                Book an IT Health Check{' '}
              </Link>{' '}
              <Link to="/get-a-quote" className="button button-outline hero-button">
                {' '}
                Get a Quote{' '}
              </Link>{' '}
            </div>{' '}
            <ul className="chicago-hero-reassurance location-hero-reassurance">
              {' '}
              <li>
                {' '}
                <svg className="icon">
                  <use href="#check" />
                </svg>{' '}
                <span>No-pressure conversation</span>{' '}
              </li>{' '}
              <li>
                {' '}
                <svg className="icon">
                  <use href="#check" />
                </svg>{' '}
                <span>Practical recommendations</span>{' '}
              </li>{' '}
              <li>
                {' '}
                <svg className="icon">
                  <use href="#check" />
                </svg>{' '}
                <span>Speak with a Charlotte IT expert</span>{' '}
              </li>{' '}
            </ul>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="chicago-stats-ribbon" aria-label="SkyView Technology at a glance">
        {' '}
        <div className="container">
          {' '}
          <ul className="chicago-stats-list">
            {' '}
            <li className="chicago-stat-card">
              {' '}
              <div className="chicago-stat-badge" aria-hidden="true">
                {' '}
                <img src={asset('images/experience.png')} alt="" width="32" height="32" loading="lazy" />{' '}
              </div>{' '}
              <div className="chicago-stat-text">
                {' '}
                <strong>25+ Years</strong> <span>Experience</span>{' '}
              </div>{' '}
            </li>{' '}
            <li className="chicago-stat-card">
              {' '}
              <div className="chicago-stat-badge" aria-hidden="true">
                {' '}
                <img src={asset('images/award-winning.png')} alt="" width="32" height="32" loading="lazy" />{' '}
              </div>{' '}
              <div className="chicago-stat-text">
                {' '}
                <strong>Award-Winning</strong> <span>Team</span>{' '}
              </div>{' '}
            </li>{' '}
            <li className="chicago-stat-card">
              {' '}
              <div className="chicago-stat-badge" aria-hidden="true">
                {' '}
                <img src={asset('images/privately.png')} alt="" width="32" height="32" loading="lazy" />{' '}
              </div>{' '}
              <div className="chicago-stat-text">
                {' '}
                <strong>Privately</strong> <span>Owned</span>{' '}
              </div>{' '}
            </li>{' '}
            <li className="chicago-stat-card">
              {' '}
              <div className="chicago-stat-badge" aria-hidden="true">
                {' '}
                <img src={asset('images/security.png')} alt="" width="32" height="32" loading="lazy" />{' '}
              </div>{' '}
              <div className="chicago-stat-text">
                {' '}
                <strong>Security-First</strong> <span>Approach</span>{' '}
              </div>{' '}
            </li>{' '}
            <li className="chicago-stat-card">
              {' '}
              <div className="chicago-stat-badge" aria-hidden="true">
                {' '}
                <img src={asset('images/rapid-time.png')} alt="" width="32" height="32" loading="lazy" />{' '}
              </div>{' '}
              <div className="chicago-stat-text">
                {' '}
                <strong>Rapid Response</strong> <span>Times</span>{' '}
              </div>{' '}
            </li>{' '}
          </ul>{' '}
        </div>{' '}
      </section>{' '}
      <section className="chicago-team-section" aria-labelledby="charlotte-team-title">
        {' '}
        <div className="container">
          {' '}
          <div className="chicago-team-grid">
            {' '}
            <div className="chicago-team-copy">
              {' '}
              <p className="eyebrow">Personalized Charlotte IT Support</p>{' '}
              <h2 id="charlotte-team-title"> The Shift From Reactive to Responsible </h2>{' '}
              <p>
                {' '}
                Many providers offer similar lists of services. On paper, it can be hard to tell them apart. The
                difference usually shows up after you sign the contract.{' '}
              </p>{' '}
              <p>
                {' '}
                SkyView Technology doesn’t hand you over to a faceless call center or endless support queue. Instead, we
                get to know you. Our experienced team takes the time to truly understand your systems, people, and
                operations.{' '}
              </p>{' '}
              <p>
                {' '}
                As a long-standing IT support company in Charlotte NC, we have shaped our approach around what local
                businesses tell us they value most: responsiveness, accountability, and straight answers.{' '}
              </p>{' '}
              <div className="highlight-callout">
                {' '}
                <p>Personalized support, built for Charlotte businesses.</p> <span>That’s the SkyView way.</span>{' '}
              </div>{' '}
              <Link to="/get-a-quote" className="button button-blue">
                {' '}
                Get in Touch{' '}
              </Link>{' '}
            </div>{' '}
            <div className="chicago-team-media">
              {' '}
              <img
                src={asset('images/charlotte-support-1.jpg')}
                alt="SkyView Technology team reviewing systems in Charlotte office"
                width="640"
                height="450"
                loading="lazy"
              />{' '}
            </div>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="chicago-why-section" aria-labelledby="charlotte-why-title">
        {' '}
        <div className="container">
          {' '}
          <div className="chicago-why-grid">
            {' '}
            <div className="chicago-why-media">
              {' '}
              <img
                src={asset('images/webp/chicago-office-3.webp')}
                alt="Rapid response on-site IT technicians in Charlotte"
                width="640"
                height="480"
                loading="lazy"
              />{' '}
            </div>{' '}
            <div className="chicago-why-copy">
              {' '}
              <p className="eyebrow">Local Advantage</p>{' '}
              <h2 id="charlotte-why-title"> Why Choose a Managed Service Provider in Charlotte? </h2>{' '}
              <p>
                {' '}
                Good IT support should feel steady and reliable. You should know who to call, understand what is being
                done, and clearly see the link between your technology and your day-to-day productivity.{' '}
              </p>{' '}
              <p>Our services are built to meet the needs of businesses in Charlotte:</p>{' '}
              <ul className="chicago-why-features">
                {' '}
                <li>
                  {' '}
                  <span className="check-badge" aria-hidden="true">
                    <svg className="icon">
                      <use href="#check" />
                    </svg>
                  </span>{' '}
                  <span>Our hours are yours. When you need us, we’re right there.</span>{' '}
                </li>{' '}
                <li>
                  {' '}
                  <span className="check-badge" aria-hidden="true">
                    <svg className="icon">
                      <use href="#check" />
                    </svg>
                  </span>{' '}
                  <span>We understand the local regulations and compliance requirements you’re expected to obey.</span>{' '}
                </li>{' '}
                <li>
                  {' '}
                  <span className="check-badge" aria-hidden="true">
                    <svg className="icon">
                      <use href="#check" />
                    </svg>
                  </span>{' '}
                  <span>
                    When an issue can’t be fixed remotely, our Charlotte technicians arrive on the scene quickly.
                  </span>{' '}
                </li>{' '}
              </ul>{' '}
              <div className="chicago-suburbs-box">
                {' '}
                <h3>Supporting the Greater Charlotte Area &amp; Surrounding Suburbs</h3>{' '}
                <p>We provide on-site and remote support across:</p>{' '}
                <div className="chicago-suburbs-tags">
                  {' '}
                  <span>Uptown Charlotte</span> <span>South End</span> <span>Ballantyne</span> <span>Matthews</span>{' '}
                  <span>Huntersville</span> <span>Concord</span> <span>Fort Mill</span> <span>Rock Hill</span>{' '}
                  <span>Gastonia</span> <span>Pineville</span> <span>Mooresville</span> <span>Cornelius</span>{' '}
                  <span>Mint Hill</span> <span>Belmont</span> <span>Indian Trail</span> <span>Lake Norman area</span>{' '}
                </div>{' '}
              </div>{' '}
            </div>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="chicago-awards-section" aria-labelledby="chicago-awards-title">
        {' '}
        <div className="container">
          {' '}
          <div className="chicago-awards-heading">
            {' '}
            <p className="eyebrow">National Recognition</p> <h2 id="chicago-awards-title">SkyView Technology Awards</h2>{' '}
            <p>
              {' '}
              SkyView Technology, as well as our President/CEO Michael Camodeca, have both been awarded and recognized
              as experts by a number of national media outlets including Fox News and the LA Times.{' '}
            </p>{' '}
          </div>{' '}
          <div className="chicago-awards-logos">
            {' '}
            <img
              src={asset('images/los-angeles-times.webp')}
              alt="Los Angeles Times"
              width="240"
              height="45"
              loading="lazy"
            />{' '}
            <img src={asset('images/fox-news.webp')} alt="Fox News" width="100" height="100" loading="lazy" />{' '}
            <img src={asset('images/award-msp.webp')} alt="CRN MSP 500" width="106" height="151" loading="lazy" />{' '}
            <img
              src={asset('images/award-channel.webp')}
              alt="Channel Futures MSP 501"
              width="106"
              height="151"
              loading="lazy"
            />{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="chicago-services-section" aria-labelledby="chicago-services-title">
        {' '}
        <div className="container">
          {' '}
          <div className="chicago-section-header">
            {' '}
            <p className="eyebrow">Comprehensive Solutions</p>{' '}
            <h2 id="chicago-services-title"> Complete IT Support for Charlotte Businesses </h2>{' '}
          </div>{' '}
          <div className="chicago-services-grid chicago-services-grid-five">
            {' '}
            <div className="chicago-service-card">
              {' '}
              <div className="chicago-service-icon" aria-hidden="true">
                {' '}
                <svg className="icon">
                  <use href="#gear" />
                </svg>{' '}
              </div>{' '}
              <h3>Managed IT Support</h3>{' '}
              <p>
                {' '}
                Remote and on-site IT support in Charlotte, including proactive monitoring of servers, devices, and
                networks.{' '}
              </p>{' '}
              <Link to="/managed-it-services" className="chicago-service-link">
                Learn More{' '}
                <svg className="icon">
                  <use href="#arrow" />
                </svg>
              </Link>{' '}
            </div>{' '}
            <div className="chicago-service-card">
              {' '}
              <div className="chicago-service-icon" aria-hidden="true">
                {' '}
                <svg className="icon">
                  <use href="#shield" />
                </svg>{' '}
              </div>{' '}
              <h3>Cybersecurity</h3>{' '}
              <p>
                {' '}
                We implement layered security measures such as endpoint protection, secure access controls, and policy
                development.{' '}
              </p>{' '}
              <Link to="/cybersecurity" className="chicago-service-link">
                Learn More{' '}
                <svg className="icon">
                  <use href="#arrow" />
                </svg>
              </Link>{' '}
            </div>{' '}
            <div className="chicago-service-card">
              {' '}
              <div className="chicago-service-icon" aria-hidden="true">
                {' '}
                <svg className="icon">
                  <use href="#cloud" />
                </svg>{' '}
              </div>{' '}
              <h3>Cloud Services</h3>{' '}
              <p>
                {' '}
                We support Microsoft 365 environments, manage migrations, and design hybrid setups that combine
                on-premise infrastructure with secure cloud solutions.{' '}
              </p>{' '}
              <Link to="/cloud-services" className="chicago-service-link">
                Learn More{' '}
                <svg className="icon">
                  <use href="#arrow" />
                </svg>
              </Link>{' '}
            </div>{' '}
            <div className="chicago-service-card">
              {' '}
              <div className="chicago-service-icon" aria-hidden="true">
                {' '}
                <svg className="icon">
                  <use href="#network" />
                </svg>{' '}
              </div>{' '}
              <h3>Network Monitoring</h3>{' '}
              <p>
                {' '}
                We design, secure, and maintain your infrastructure, including firewalls, switches, and Wi-Fi to ensure
                consistent performance.{' '}
              </p>{' '}
              <Link to="/network-monitoring-and-management" className="chicago-service-link">
                Learn More{' '}
                <svg className="icon">
                  <use href="#arrow" />
                </svg>
              </Link>{' '}
            </div>{' '}
            <div className="chicago-service-card">
              {' '}
              <div className="chicago-service-icon" aria-hidden="true">
                {' '}
                <svg className="icon">
                  <use href="#clock" />
                </svg>{' '}
              </div>{' '}
              <h3>Backup &amp; Business Continuity</h3>{' '}
              <p>
                {' '}
                We deploy automated backup solutions that protect critical data and test recovery procedures regularly.
                If an incident occurs, we restore systems quickly.{' '}
              </p>{' '}
              <Link to="/backup-and-disaster-recovery-services" className="chicago-service-link">
                Learn More{' '}
                <svg className="icon">
                  <use href="#arrow" />
                </svg>
              </Link>{' '}
            </div>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="chicago-testimonials-section" aria-labelledby="chicago-testimonials-title">
        {' '}
        <div className="container">
          {' '}
          <div className="chicago-section-header">
            {' '}
            <p className="eyebrow">Proven Experience</p>{' '}
            <h2 id="chicago-testimonials-title"> What Charlotte &amp; Regional Clients Say About SkyView </h2>{' '}
            <p> Real feedback from executives and managers who count on us every day. </p>{' '}
          </div>{' '}
          <div className="chicago-testimonials-grid">
            {' '}
            <div className="chicago-testimonial-card">
              {' '}
              <div className="chicago-testimonial-stars" aria-hidden="true">
                {' '}
                â˜…â˜…â˜…â˜…â˜…{' '}
              </div>{' '}
              <blockquote>
                {' '}
                We’ve had an amazing experience working with SkyView Technology! From the very beginning, their team was
                responsive, knowledgeable, and incredibly easy to work with. They took the time to understand our
                business needs and delivered a solution that was both efficient and scalable. Whether it was network
                setup, cybersecurity, or day-to-day IT support, their service has been consistently reliable. We
                especially appreciate how proactive they are; issues are addressed quickly, and they always keep us
                informed. It truly feels like they’re an extension of our own team. Highly recommend SkyView to any
                business looking for a dependable and forward-thinking IT partner!{' '}
              </blockquote>{' '}
              <div className="chicago-testimonial-author">
                {' '}
                <div className="chicago-author-info">
                  {' '}
                  <strong>Kate</strong> <span>SkyView Technology Client</span>{' '}
                </div>{' '}
              </div>{' '}
              <a
                className="review-source-link"
                href="https://www.google.com/maps/contrib/103039351309819156151/reviews?hl=en-GB"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Google review
              </a>{' '}
            </div>{' '}
            <div className="chicago-testimonial-card">
              {' '}
              <div className="chicago-testimonial-stars" aria-hidden="true">
                {' '}
                â˜…â˜…â˜…â˜…â˜…{' '}
              </div>{' '}
              <blockquote>
                {' '}
                I’ve worked with SkyView for many years. Their team takes the time to understand our needs and deliver
                tailored solutions. More importantly, they are always quick to respond to my support requests and help
                with our cybersecurity. Highly recommend!{' '}
              </blockquote>{' '}
              <div className="chicago-testimonial-author">
                {' '}
                <div className="chicago-author-info">
                  {' '}
                  <strong>Aaron</strong> <span>SkyView Technology Client</span>{' '}
                </div>{' '}
              </div>{' '}
              <a
                className="review-source-link"
                href="https://www.google.com/maps/contrib/117807494076385482317/reviews?hl=en-GB"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Google review
              </a>{' '}
            </div>{' '}
            <div className="chicago-testimonial-card">
              {' '}
              <div className="chicago-testimonial-stars" aria-hidden="true">
                {' '}
                â˜…â˜…â˜…â˜…â˜…{' '}
              </div>{' '}
              <blockquote>
                {' '}
                While serving as the CEO of a small business, we had the opportunity to utilize the services of SkyView
                Technology. Michael and his entire team of IT experts were fantastic. They made suggestions and
                recommendations that saved us hundreds of thousands of dollars. They were extremely responsive to IT
                issues that could have cost our organization significantly in terms of revenue and customer
                satisfaction. Their advice and guidance on selection of software vendors was excellent. My only regret
                was that we did not engage them sooner.{' '}
              </blockquote>{' '}
              <div className="chicago-testimonial-author">
                {' '}
                <div className="chicago-author-info">
                  {' '}
                  <strong>Dennis</strong> <span>SkyView Technology Client</span>{' '}
                </div>{' '}
              </div>{' '}
              <a
                className="review-source-link"
                href="https://www.google.com/maps/contrib/105265654787143984604/reviews?hl=en-GB"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Google review
              </a>{' '}
            </div>{' '}
            <div className="chicago-testimonial-card">
              {' '}
              <div className="chicago-testimonial-stars" aria-hidden="true">
                {' '}
                â˜…â˜…â˜…â˜…â˜…{' '}
              </div>{' '}
              <blockquote>
                {' '}
                The folks at SkyView Technology are extremely responsive and go out of their way to help. We use them
                for many IT services and highly recommend them!{' '}
              </blockquote>{' '}
              <div className="chicago-testimonial-author">
                {' '}
                <div className="chicago-author-info">
                  {' '}
                  <strong>Michael</strong> <span>SkyView Technology Client</span>{' '}
                </div>{' '}
              </div>{' '}
              <a
                className="review-source-link"
                href="https://www.google.com/maps/contrib/104085147704529142812/reviews?hl=en-GB"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Google review
              </a>{' '}
            </div>{' '}
            <div className="chicago-testimonial-card">
              {' '}
              <div className="chicago-testimonial-stars" aria-hidden="true">
                {' '}
                â˜…â˜…â˜…â˜…â˜…{' '}
              </div>{' '}
              <blockquote>
                {' '}
                “Their attentiveness, diligence and personal dedication has always been reliable. The CEO of the
                company, with no hesitation, makes time for his clients to visit or happily discuss any issues and
                oversees projects personally. It is always a pleasure and a relief knowing that I can rely on them 100%
                for every IT issue that may arise.”{' '}
              </blockquote>{' '}
              <div className="chicago-testimonial-author">
                {' '}
                <img
                  src={asset('images/webp/client-vernon-latest.webp')}
                  alt="Vernon K."
                  width="46"
                  height="46"
                  loading="lazy"
                />{' '}
                <div className="chicago-author-info">
                  {' '}
                  <strong>Vernon K.</strong> <span>SkyView Technology Client</span>{' '}
                </div>{' '}
              </div>{' '}
            </div>{' '}
            <div className="chicago-testimonial-card">
              {' '}
              <div className="chicago-testimonial-stars" aria-hidden="true">
                {' '}
                â˜…â˜…â˜…â˜…â˜…{' '}
              </div>{' '}
              <blockquote>
                {' '}
                “It is a pleasure and a relief knowing that I can rely on Skyview 100%. Availability and dedication put
                forth for clients is immeasurable! Always a consistent level of performance from highly qualified
                technicians, an absolute understanding of our unique network and the ability to find ways to solve all
                requests quickly.”{' '}
              </blockquote>{' '}
              <div className="chicago-testimonial-author">
                {' '}
                <img
                  src={asset('images/webp/client-marion-latest.webp')}
                  alt="Marion A."
                  width="46"
                  height="46"
                  loading="lazy"
                />{' '}
                <div className="chicago-author-info">
                  {' '}
                  <strong>Marion A.</strong> <span>SkyView Technology Client</span>{' '}
                </div>{' '}
              </div>{' '}
            </div>{' '}
            <div className="chicago-testimonial-card">
              {' '}
              <div className="chicago-testimonial-stars" aria-hidden="true">
                {' '}
                â˜…â˜…â˜…â˜…â˜…{' '}
              </div>{' '}
              <blockquote>
                {' '}
                “With limited internal IT capabilities, we count on Skyview to keep us up and running. Response time is
                impeccable. Skyview provides reliable and well-planned solutions. Choose Skyview for a dependable,
                highly competent firm for your IT solutions.”{' '}
              </blockquote>{' '}
              <div className="chicago-testimonial-author">
                {' '}
                <img
                  src={asset('images/webp/client-gary-latest.webp')}
                  alt="Gary A."
                  width="46"
                  height="46"
                  loading="lazy"
                />{' '}
                <div className="chicago-author-info">
                  {' '}
                  <strong>Gary A.</strong> <span>SkyView Technology Client</span>{' '}
                </div>{' '}
              </div>{' '}
            </div>{' '}
            <div className="chicago-testimonial-card">
              {' '}
              <div className="chicago-testimonial-stars" aria-hidden="true">
                {' '}
                â˜…â˜…â˜…â˜…â˜…{' '}
              </div>{' '}
              <blockquote>
                {' '}
                “We are running smoothly because of the service we receive. I don’t need to worry that something may go
                wrong because Skyview has awareness of our company and knows what is going on with our system daily.
                Should an issue arise, Skyview takes care of it immediately.”{' '}
              </blockquote>{' '}
              <div className="chicago-testimonial-author">
                {' '}
                <img
                  src={asset('images/webp/client-dennis-latest.webp')}
                  alt="Robert B."
                  width="46"
                  height="46"
                  loading="lazy"
                />{' '}
                <div className="chicago-author-info">
                  {' '}
                  <strong>Robert B.</strong> <span>SkyView Technology Client</span>{' '}
                </div>{' '}
              </div>{' '}
            </div>{' '}
            <div className="chicago-testimonial-card">
              {' '}
              <div className="chicago-testimonial-stars" aria-hidden="true">
                {' '}
                â˜…â˜…â˜…â˜…â˜…{' '}
              </div>{' '}
              <blockquote>
                {' '}
                “While serving as the CEO of a small business, we had the opportunity to utilize the services of SkyView
                Technology. Michael and his entire team of IT experts were fantastic. They made suggestions and
                recommendations that saved us hundreds of thousands of dollars. ... Their advice and guidance on
                selection of software vendors was excellent.”{' '}
              </blockquote>{' '}
              <div className="chicago-testimonial-author">
                {' '}
                <img
                  src={asset('images/webp/client-robert-latest.webp')}
                  alt="Dennis T."
                  width="46"
                  height="46"
                  loading="lazy"
                />{' '}
                <div className="chicago-author-info">
                  {' '}
                  <strong>Dennis T.</strong> <span>SkyView Technology Client</span>{' '}
                </div>{' '}
              </div>{' '}
            </div>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="chicago-impact-section" aria-labelledby="chicago-impact-title">
        {' '}
        <div className="container">
          {' '}
          <div className="chicago-section-header">
            {' '}
            <p className="eyebrow">Business Value</p>{' '}
            <h2 id="chicago-impact-title"> The Impact Good IT Can Have On Your Business </h2>{' '}
            <p>
              {' '}
              Investing in reliable technology pays for itself through fewer headaches, greater output, and stronger
              security.{' '}
            </p>{' '}
          </div>{' '}
          <div className="chicago-impact-grid">
            {' '}
            <div className="chicago-impact-card">
              {' '}
              <div className="chicago-impact-number">01</div> <h4>Reduced Downtime</h4>{' '}
              <p>
                {' '}
                We fix issues before they disrupt your operations, preventing unexpected downtime and the negative
                consequences it can cause.{' '}
              </p>{' '}
            </div>{' '}
            <div className="chicago-impact-card">
              {' '}
              <div className="chicago-impact-number">02</div> <h4>Improved Efficiency</h4>{' '}
              <p>
                {' '}
                We address the small inefficiencies that hold your team back, allowing them to accomplish more with each
                day.{' '}
              </p>{' '}
            </div>{' '}
            <div className="chicago-impact-card">
              {' '}
              <div className="chicago-impact-number">03</div> <h4>Stronger Security &amp; Compliance</h4>{' '}
              <p>
                {' '}
                Our tailored security measures mean you’re significantly less likely to experience a data breach or
                legal penalty.{' '}
              </p>{' '}
            </div>{' '}
            <div className="chicago-impact-card">
              {' '}
              <div className="chicago-impact-number">04</div> <h4>Cost Savings</h4>{' '}
              <p>
                {' '}
                Managed services cost far less than hiring the same expertise internally. Instead, you can spend that
                money on growth.{' '}
              </p>{' '}
            </div>{' '}
          </div>{' '}
          <div className="chicago-impact-cta">
            {' '}
            <Link to="/get-a-quote" className="button button-blue">
              {' '}
              Get a Quote{' '}
            </Link>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="chicago-promise-section" aria-labelledby="chicago-promise-title">
        {' '}
        <div className="container">
          {' '}
          <div className="chicago-section-header">
            {' '}
            <p className="eyebrow">Our Commitment</p>{' '}
            <h2 id="chicago-promise-title">Built on Accountability, Not Promises</h2>{' '}
            <p> We treat your technology and data with the same respect and care as our own. </p>{' '}
          </div>{' '}
          <div className="chicago-promise-grid">
            {' '}
            <div className="chicago-promise-card">
              {' '}
              <h3>Clear Communication</h3>{' '}
              <p>
                {' '}
                You won’t need to translate technical language or chase us for answers. We explain what’s happening, why
                it matters, and what your options are.{' '}
              </p>{' '}
            </div>{' '}
            <div className="chicago-promise-card">
              {' '}
              <h3>Practical Recommendations</h3>{' '}
              <p>
                {' '}
                We don’t push tools for the sake of it. We start with your business needs, then build our strategy
                around your people, budget, and goals.{' '}
              </p>{' '}
            </div>{' '}
            <div className="chicago-promise-card">
              {' '}
              <h3>Proactive Support</h3>{' '}
              <p>
                {' '}
                We don’t just fix what’s broken. We look into the future, addressing small issues before they have the
                opportunity to cause major problems.{' '}
              </p>{' '}
            </div>{' '}
            <div className="chicago-promise-card">
              {' '}
              <h3>Real, Human Partnership</h3>{' '}
              <p>
                {' '}
                You’ll be placed with a team that gets to know your systems and staff - not a revolving door of
                unfamiliar faces.{' '}
              </p>{' '}
            </div>{' '}
          </div>{' '}
          <div className="chicago-partners-strip">
            {' '}
            <h4>Certified Technology Stack &amp; Platform Partners</h4>{' '}
            <div className="chicago-partners-logos">
              {' '}
              <img
                src={asset('images/partner-quickbooks.webp')}
                alt="Intuit QuickBooks"
                width="223"
                height="70"
                loading="lazy"
              />{' '}
              <img
                src={asset('images/partner-intune.webp')}
                alt="Microsoft Intune"
                width="168"
                height="84"
                loading="lazy"
              />{' '}
              <img
                src={asset('images/partner-sonicwall.webp')}
                alt="SonicWall"
                width="269"
                height="86"
                loading="lazy"
              />{' '}
              <img src={asset('images/partner-windows.webp')} alt="Windows 11" width="187" height="55" loading="lazy" />{' '}
              <img
                src={asset('images/partner-defender.webp')}
                alt="Microsoft Defender"
                width="137"
                height="67"
                loading="lazy"
              />{' '}
              <img
                className="apple-logo"
                src={asset('images/partner-apple.webp')}
                alt="Apple"
                width="48"
                height="58"
                loading="lazy"
              />{' '}
            </div>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="chicago-headache-section" id="charlotte-office" aria-labelledby="charlotte-headache-title">
        {' '}
        <div className="container">
          {' '}
          <div className="chicago-headache-grid">
            {' '}
            <div className="chicago-headache-copy">
              {' '}
              <p className="eyebrow">Get Started</p>{' '}
              <h2 id="charlotte-headache-title"> Steady IT Starts with SkyView </h2>{' '}
              <p>
                {' '}
                You deserve an IT partner who truly understands your business - not one who’s just going through the
                motions.{' '}
              </p>{' '}
              <p>
                {' '}
                When businesses look for IT support in Charlotte NC, they are usually seeking more than technical fixes.
                They want dependable customer service, thoughtful technology solutions, and a partner who helps keep the
                business running smoothly every day.{' '}
              </p>{' '}
              <p>
                {' '}
                Not convinced? Let us prove it. Schedule an assessment today. We’ll show you exactly where your biggest
                weaknesses lie, and explain how to address them.{' '}
              </p>{' '}
              <div className="chicago-office-card">
                {' '}
                <h3>Charlotte Office</h3>{' '}
                <ul>
                  {' '}
                  <li>
                    {' '}
                    <svg className="icon">
                      <use href="#pin" />
                    </svg>{' '}
                    <span>10130 Perimeter Pkwy, Suite 200, Charlotte, NC 28216</span>{' '}
                  </li>{' '}
                  <li>
                    {' '}
                    <svg className="icon">
                      <use href="#phone" />
                    </svg>{' '}
                    <a href="tel:+18778183247">(877) 818-3247</a>{' '}
                  </li>{' '}
                  <li>
                    {' '}
                    <svg className="icon">
                      <use href="#clock" />
                    </svg>{' '}
                    <span>Monday – Friday: 8:30 AM – 5:00 PM</span>{' '}
                  </li>{' '}
                </ul>{' '}
              </div>{' '}
              <Link to="/appointment" className="button button-blue">
                {' '}
                Schedule an Assessment{' '}
              </Link>{' '}
            </div>{' '}
            <div className="chicago-headache-media">
              {' '}
              <img
                src={asset('images/webp/boardroom-skyline.webp')}
                alt="Modern Charlotte office workstation environment"
                width="640"
                height="450"
                loading="lazy"
              />{' '}
            </div>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="faq-section section" id="faq" aria-labelledby="faq-title">
        {' '}
        <div className="container faq-grid">
          {' '}
          <div>
            {' '}
            <p className="eyebrow">Frequently Asked Questions</p>{' '}
            <h2 id="faq-title">
              {' '}
              Charlotte IT Support:
              <br />
              Frequently
              <br />
              Asked Questions{' '}
            </h2>{' '}
          </div>{' '}
          <div className="faq-list">
            {' '}
            <details>
              {' '}
              <summary>
                {' '}
                What are the benefits of IT assistance for businesses in Charlotte?
                <span className="faq-plus" aria-hidden="true" />{' '}
              </summary>{' '}
              <div className="faq-answer">
                {' '}
                <p>
                  {' '}
                  Professional Charlotte IT support helps minimize downtime, strengthen data security, and create
                  predictable technology costs. Instead of reacting to problems, proactive monitoring keeps systems
                  stable and reduces daily disruption.{' '}
                </p>{' '}
                <p>
                  {' '}
                  For many local businesses in the Charlotte area, the biggest benefit is peace of mind. With structured
                  data backup, clear reporting, and responsive customer service, leadership can keep the business
                  running smoothly.{' '}
                </p>{' '}
              </div>{' '}
            </details>{' '}
            <details>
              {' '}
              <summary>
                {' '}
                What types of IT services are available for small enterprises in Charlotte?
                <span className="faq-plus" aria-hidden="true" />{' '}
              </summary>{' '}
              <div className="faq-answer">
                {' '}
                <p>
                  {' '}
                  Small business IT support in Charlotte typically includes managed IT services, cybersecurity
                  protection, cloud solutions, and network management.{' '}
                </p>{' '}
                <p>
                  {' '}
                  At SkyView, services including helpdesk support, proactive monitoring, automated backup, Microsoft 365
                  management, and vCIO guidance work together as a complete support structure. This ensures small
                  businesses have access to enterprise-level expertise.{' '}
                </p>{' '}
              </div>{' '}
            </details>{' '}
            <details>
              {' '}
              <summary>
                {' '}
                How do I choose the right IT support provider for my small business in Charlotte?
                <span className="faq-plus" aria-hidden="true" />{' '}
              </summary>{' '}
              <div className="faq-answer">
                {' '}
                <p>
                  {' '}
                  Start by looking for an IT support company in Charlotte NC that prioritizes transparency and
                  accountability. You should understand what you are paying for, how your data backup is handled, and
                  what security measures are in place to protect your business.{' '}
                </p>{' '}
                <p>
                  {' '}
                  Ask how they minimize downtime, how often they review your systems, and whether they offer tailored
                  solutions. The right partner will explain their approach in plain language and show how their
                  technology solutions support your specific operations.{' '}
                </p>{' '}
              </div>{' '}
            </details>{' '}
            <details>
              {' '}
              <summary>
                {' '}
                What should I expect from a professional IT support service in Charlotte?
                <span className="faq-plus" aria-hidden="true" />{' '}
              </summary>{' '}
              <div className="faq-answer">
                {' '}
                <p>
                  {' '}
                  A professional IT support provider in Charlotte, NC, should deliver proactive monitoring, fast
                  response times, and clear communication. You should not have to chase updates or decode technical
                  language.{' '}
                </p>{' '}
                <p>
                  {' '}
                  Expect structured reporting, reliable automated backup systems, ongoing network management, and
                  practical cloud solutions that support daily productivity. Most importantly, you should feel that your
                  provider understands your business and takes responsibility for keeping it protected and stable.{' '}
                </p>{' '}
              </div>{' '}
            </details>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="mountain-support-section" aria-labelledby="mountain-support-title">
        {' '}
        <div className="container">
          {' '}
          <div className="mountain-support-copy">
            {' '}
            <h2 id="mountain-support-title">
              {' '}
              We All Know that Success Requires
              <br />a Strong Support System{' '}
            </h2>{' '}
            <p>
              {' '}
              SkyView Technology works with many businesses across many different vertical markets. Call us today to
              discuss how our Computer Networking expertise can help your business thrive.{' '}
            </p>{' '}
            <Link to="/appointment" className="button button-blue">
              {' '}
              Talk to the Team{' '}
              <svg className="icon">
                <use href="#arrow" />
              </svg>{' '}
            </Link>{' '}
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
