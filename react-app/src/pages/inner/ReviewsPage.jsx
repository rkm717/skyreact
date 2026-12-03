// Client Reviews & Testimonials | SkyView Technology
// Converted from html/reviews.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';
import { asset, publicUrl } from '../../utils/asset.js';
import ConsultationSection from '../../components/home/ConsultationSection.jsx';
import TestimonialsSection from '../../components/home/TestimonialsSection.jsx';

export default function ReviewsPage() {
  return (
    <>
      <svg className="icon-definitions" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <symbol id="arrow" viewBox="0 0 20 20">
            {' '}
            <path
              d="M4.167 10h11.666m0 0-5-5m5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />{' '}
          </symbol>
          <symbol id="chevron" viewBox="0 0 24 24">
            {' '}
            <path
              d="m9 18 6-6-6-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />{' '}
          </symbol>
          <symbol id="phone" viewBox="0 0 24 24">
            {' '}
            <path
              d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />{' '}
          </symbol>
        </defs>
      </svg>{' '}
      <section className="reviews-hero" aria-labelledby="reviews-hero-title">
        {' '}
        <img
          className="reviews-hero-bg"
          src={asset('images/webp/reviews-banner.webp')}
          alt=""
          fetchpriority="high"
          width="1919"
          height="676"
        />{' '}
        <div className="container">
          {' '}
          <div className="reviews-hero-content">
            {' '}
            <h1 id="reviews-hero-title">
              {' '}
              Proof That IT Can
              <br /> <span className="color-cyan">Run Better</span>{' '}
            </h1>{' '}
            <p>
              {' '}
              At SkyView, our role is simple. We help businesses ensure that their technology is stable, understandable,
              and aligned with their daily operations.{' '}
            </p>{' '}
            <p> But don’t take our word for it. Find out what some of our clients have to say. </p>{' '}
            <Link to="/appointment" className="button button-primary hero-button">
              {' '}
              Talk to the Team{' '}
            </Link>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="making-it-section" aria-labelledby="making-it-title">
        {' '}
        <div className="container">
          {' '}
          <div className="making-it-grid">
            {' '}
            <div className="making-it-copy">
              {' '}
              <p className="eyebrow">TRUSTED SKYVIEW</p>{' '}
              <h2 id="making-it-title"> Making IT Work the Way It Should </h2>{' '}
              <p>
                {' '}
                When it comes to your IT, having a reliable team that understands your business makes all the
                difference. We believe in providing solutions that are clear, transparent, and built around your actual
                needs.{' '}
              </p>{' '}
              <p>
                {' '}
                From day-to-day desktop support to strategic network architecture and cloud management, we ensure your
                technology runs without disruption.{' '}
              </p>{' '}
              <p>
                {' '}
                Our hands-on approach means less downtime, fewer headaches, and a partner you can actually trust to get
                things done right.{' '}
              </p>{' '}
            </div>{' '}
            <div className="making-it-media">
              {' '}
              <img
                src={asset('images/webp/trusted-image.webp')}
                alt="SkyView technology team discussing business operations"
                width="783"
                height="542"
                loading="lazy"
              />{' '}
            </div>{' '}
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
      <section className="review-locations-section" aria-labelledby="review-locations-title">
        {' '}
        <div className="container">
          {' '}
          <p className="eyebrow">Google reviews</p> <h2 id="review-locations-title">What Our Google Clients Say</h2>{' '}
          <p className="reviews-source-note">
            Recent feedback from clients who trust SkyView Technology with their IT.
          </p>{' '}
          <div className="review-location-tabs" role="tablist" aria-label="Reviews by location">
            {' '}
            <button
              className="review-location-tab is-active"
              type="button"
              role="tab"
              aria-selected="true"
              aria-controls="reviews-charlotte"
              data-review-tab="charlotte"
            >
              Charlotte
            </button>{' '}
            <button
              className="review-location-tab"
              type="button"
              role="tab"
              aria-selected="false"
              aria-controls="reviews-chicago"
              data-review-tab="chicago"
            >
              Chicago
            </button>{' '}
            <button
              className="review-location-tab"
              type="button"
              role="tab"
              aria-selected="false"
              aria-controls="reviews-charleston"
              data-review-tab="charleston"
            >
              Charleston
            </button>{' '}
          </div>{' '}
          <div
            className="review-location-panel is-active"
            id="reviews-charlotte"
            role="tabpanel"
            data-review-panel="charlotte"
          >
            {' '}
            <div className="review-locations-grid">
              {' '}
              <article className="review-location-card">
                <header className="google-review-header">
                  <span className="google-mark" aria-hidden="true">
                    G
                  </span>
                  <div>
                    <strong>Kate</strong>
                    <span>a year ago</span>
                  </div>
                </header>
                <div className="google-review-rating" aria-label="5 out of 5 stars">
                  ★★★★★ <span>5.0</span>
                </div>
                <p className="google-review-text">
                  We’ve had an amazing experience working with SkyView Technology! From the very beginning, their team
                  was responsive, knowledgeable, and incredibly easy to work with. They took the time to understand our
                  business needs and delivered a solution that was both efficient and scalable. Whether it was network
                  setup, cybersecurity, or day-to-day IT support, their service has been consistently reliable. We
                  especially appreciate how proactive they are; issues are addressed quickly, and they always keep us
                  informed. It truly feels like they’re an extension of our own team. Highly recommend SkyView to any
                  business looking for a dependable and forward-thinking IT partner!
                </p>
                <footer>
                  <span className="review-avatar">K</span>
                  <span>
                    <small>7 reviews · Review source: Google</small>
                  </span>
                </footer>
                <a
                  className="review-source-link"
                  href="https://www.google.com/maps/contrib/103039351309819156151/reviews?hl=en-GB"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Google review
                </a>
              </article>{' '}
              <article className="review-location-card">
                <header className="google-review-header">
                  <span className="google-mark" aria-hidden="true">
                    G
                  </span>
                  <div>
                    <strong>Aaron</strong>
                    <span>a year ago</span>
                  </div>
                </header>
                <div className="google-review-rating" aria-label="5 out of 5 stars">
                  ★★★★★ <span>5.0</span>
                </div>
                <p className="google-review-text">
                  I’ve worked with SkyView for many years. Their team takes the time to understand our needs and deliver
                  tailored solutions. More importantly, they are always quick to respond to my support requests and help
                  with our cybersecurity. Highly recommend!
                </p>
                <footer>
                  <span className="review-avatar">A</span>
                  <span>
                    <small>9 reviews · Review source: Google</small>
                  </span>
                </footer>
                <a
                  className="review-source-link"
                  href="https://www.google.com/maps/contrib/117807494076385482317/reviews?hl=en-GB"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Google review
                </a>
              </article>{' '}
              <article className="review-location-card">
                <header className="google-review-header">
                  <span className="google-mark" aria-hidden="true">
                    G
                  </span>
                  <div>
                    <strong>Dennis</strong>
                    <span>a year ago</span>
                  </div>
                </header>
                <div className="google-review-rating" aria-label="5 out of 5 stars">
                  ★★★★★ <span>5.0</span>
                </div>
                <p className="google-review-text">
                  While serving as the CEO of a small business, we had the opportunity to utilize the services of
                  SkyView Technology. Michael and his entire team of IT experts were fantastic. They made suggestions
                  and recommendations that saved us hundreds of thousands of dollars. They were extremely responsive to
                  IT issues that could have cost our organization significantly in terms of revenue and customer
                  satisfaction. Their advice and guidance on selection of software vendors was excellent. My only regret
                  was that we did not engage them sooner.
                </p>
                <footer>
                  <span className="review-avatar">D</span>
                  <span>
                    <small>10 reviews · Review source: Google</small>
                  </span>
                </footer>
                <a
                  className="review-source-link"
                  href="https://www.google.com/maps/contrib/105265654787143984604/reviews?hl=en-GB"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Google review
                </a>
              </article>{' '}
              <article className="review-location-card">
                <header className="google-review-header">
                  <span className="google-mark" aria-hidden="true">
                    G
                  </span>
                  <div>
                    <strong>Michael</strong>
                    <span>a year ago</span>
                  </div>
                </header>
                <div className="google-review-rating" aria-label="5 out of 5 stars">
                  ★★★★★ <span>5.0</span>
                </div>
                <p className="google-review-text">
                  The folks at SkyView Technology are extremely responsive and go out of their way to help. We use them
                  for many IT services and highly recommend them!
                </p>
                <footer>
                  <span className="review-avatar">M</span>
                  <span>
                    <small>8 reviews · Review source: Google</small>
                  </span>
                </footer>
                <a
                  className="review-source-link"
                  href="https://www.google.com/maps/contrib/104085147704529142812/reviews?hl=en-GB"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Google review
                </a>
              </article>{' '}
            </div>{' '}
          </div>{' '}
          <div
            className="review-location-panel"
            id="reviews-chicago"
            role="tabpanel"
            data-review-panel="chicago"
            hidden
          >
            {' '}
            <div className="review-locations-grid">
              {' '}
              <article className="review-location-card">
                <header className="google-review-header">
                  <span className="google-mark" aria-hidden="true">
                    G
                  </span>
                  <div>
                    <strong>Ken</strong>
                    <span>a year ago</span>
                  </div>
                </header>
                <div className="google-review-rating" aria-label="5 out of 5 stars">
                  ★★★★★ <span>5.0</span>
                </div>
                <p className="google-review-text">
                  Lincoln Auto Insurance has been collaborating with SkyView for several years, and they have
                  consistently delivered exceptional service for all our PC systems, hardware, and software. We are
                  profoundly grateful for their outstanding support and team expertise. Carlos, our designated PC
                  specialist, has demonstrated unwavering dedication, providing assistance at all hours of the day.
                  Having a company that offers 24/7 support is paramount, and it is reassuring to have a partner we can
                  trust implicitly, one that consistently exceeds expectations. As the president of my company, I can
                  confidently rely on SkyView without any reservations. Their exceptional service makes them an
                  outstanding choice, and I highly recommend them.
                </p>
                <footer>
                  <span className="review-avatar">K</span>
                  <span>
                    <small>7 reviews · Review source: Google</small>
                  </span>
                </footer>
                <a
                  className="review-source-link"
                  href="https://www.google.com/maps/contrib/105066469339721849785/reviews?hl=en-IN"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Google review
                </a>
              </article>{' '}
              <article className="review-location-card">
                <header className="google-review-header">
                  <span className="google-mark" aria-hidden="true">
                    G
                  </span>
                  <div>
                    <strong>Josue</strong>
                    <span>a year ago</span>
                  </div>
                </header>
                <div className="google-review-rating" aria-label="5 out of 5 stars">
                  ★★★★★ <span>5.0</span>
                </div>
                <p className="google-review-text">
                  I have been a customer of Skyview for over 10 years, and I have had a fantastic experience with them.
                  I was so impressed that I requested their services at my new job to handle our IT needs. Michael
                  Camodeca, the CEO, is always available to listen to clients and offers solutions tailored to their
                  specific requirements. This is a significant advantage, as it makes you feel valued from the top down.
                  Skyview works within your budget and avoids pushing unnecessary services. I highly recommend them to
                  anyone who appreciates the personalized attention of a small business combined with the
                  professionalism of a larger company.
                </p>
                <footer>
                  <span className="review-avatar">J</span>
                  <span>
                    <small>1 review · Review source: Google</small>
                  </span>
                </footer>
                <a
                  className="review-source-link"
                  href="https://www.google.com/maps/contrib/101458132888119328006/reviews?hl=en-IN"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Google review
                </a>
              </article>{' '}
            </div>{' '}
          </div>{' '}
          <div
            className="review-location-panel"
            id="reviews-charleston"
            role="tabpanel"
            data-review-panel="charleston"
            hidden
          >
            {' '}
            <div className="review-locations-grid">
              {' '}
              <article className="review-location-card">
                {' '}
                <header className="google-review-header">
                  {' '}
                  <span className="google-mark" aria-hidden="true">
                    G
                  </span>{' '}
                  <div>
                    <strong>Aaron</strong>
                    <span>10 years ago</span>
                  </div>{' '}
                  <span className="google-review-menu" aria-hidden="true">
                    •••
                  </span>{' '}
                </header>{' '}
                <div className="google-review-rating" aria-label="5 out of 5 stars">
                  ★★★★★ <span>5.0</span>
                </div>{' '}
                <p className="google-review-text">
                  I am still amazed at the quality of customer service that Michael and his team provide. They are
                  reliable in a pinch and they are great at communicating. We owe a lot of success to Michael, not to
                  mention I stress a little less knowing that I can call them at anytime for assistance.
                </p>{' '}
                <footer>
                  <span className="review-avatar">A</span>
                  <span>
                    <small>9 reviews · Review source: Google</small>
                  </span>
                </footer>{' '}
                <a
                  className="review-source-link"
                  href="https://www.google.com/maps/contrib/117807494076385482317/reviews?hl=en-US"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Google review
                </a>
              </article>{' '}
              <article className="review-location-card">
                {' '}
                <header className="google-review-header">
                  {' '}
                  <span className="google-mark" aria-hidden="true">
                    G
                  </span>{' '}
                  <div>
                    <strong>Sara</strong>
                    <span>10 years ago</span>
                  </div>{' '}
                  <span className="google-review-menu" aria-hidden="true">
                    •••
                  </span>{' '}
                </header>{' '}
                <div className="google-review-rating" aria-label="5 out of 5 stars">
                  ★★★★★ <span>5.0</span>
                </div>{' '}
                <p className="google-review-text">
                  Skyview Technology was wonderful in assisting us to move our company forward with installing new
                  software. They are available any time I have a question. Wonderful people to work with!
                </p>{' '}
                <footer>
                  <span className="review-avatar">S</span>
                  <span>
                    <small>1 review · Review source: Google</small>
                  </span>
                </footer>{' '}
                <a
                  className="review-source-link"
                  href="https://www.google.com/maps/contrib/118098778307048452269/reviews?hl=en-US"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Google review
                </a>
              </article>{' '}
              <article className="review-location-card">
                {' '}
                <header className="google-review-header">
                  {' '}
                  <span className="google-mark" aria-hidden="true">
                    G
                  </span>{' '}
                  <div>
                    <strong>Sarah</strong>
                    <span>10 years ago</span>
                  </div>{' '}
                  <span className="google-review-menu" aria-hidden="true">
                    •••
                  </span>{' '}
                </header>{' '}
                <div className="google-review-rating" aria-label="5 out of 5 stars">
                  ★★★★★ <span>5.0</span>
                </div>{' '}
                <p className="google-review-text">Did a great job for us and our company. Will definitely use again.</p>{' '}
                <footer>
                  <span className="review-avatar">S</span>
                  <span>
                    <small>2 reviews · Review source: Google</small>
                  </span>
                </footer>{' '}
                <a
                  className="review-source-link"
                  href="https://www.google.com/maps/contrib/110169597764689300679/reviews?hl=en-US"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Google review
                </a>
              </article>{' '}
            </div>
          </div>{' '}
          <div className="clutch-review-callout">
            {' '}
            <div>
              {' '}
              <p className="eyebrow">Clutch reviews</p> <h3>Independent feedback from businesses we support</h3>{' '}
              <p>
                Read verified client feedback and learn how SkyView helps businesses build dependable, secure technology
                environments.
              </p>{' '}
              <a
                className="button button-outline"
                href="https://clutch.co/profile/skyview-technology"
                target="_blank"
                rel="noopener noreferrer"
              >
                View our Clutch profile{' '}
                <svg className="icon" aria-hidden="true">
                  <use href="#arrow" />
                </svg>
              </a>{' '}
            </div>{' '}
            <img
              src={asset('images/clutch.webp')}
              width="149"
              height="154"
              alt="Clutch top IT services company"
              loading="lazy"
            />{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="review-stats-section" aria-label="SkyView at a glance">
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
        title={'Listen to What Our Clients Have to Say'}
        subtitle={'Here is why our clients love working with us and how we’ve helped their business.'}
      />{' '}
      <section className="outcomes-section" aria-labelledby="outcomes-title">
        {' '}
        <div className="container">
          {' '}
          <p className="eyebrow">What Matters Most</p> <h2 id="outcomes-title">The Outcomes We Focus On</h2>{' '}
          <div className="outcomes-grid">
            {' '}
            <div className="outcome-card">
              {' '}
              <div className="outcome-icon" aria-hidden="true">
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
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /> <path d="M13.73 21a2 2 0 0 1-3.46 0" />{' '}
                </svg>{' '}
              </div>{' '}
              <h3>Reliable Systems</h3> <p> Keep your business running with solid, maintainable technology. </p>{' '}
            </div>{' '}
            <div className="outcome-card">
              {' '}
              <div className="outcome-icon" aria-hidden="true">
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
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /> <circle cx="9" cy="7" r="4" />{' '}
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" /> <path d="M16 3.13a4 4 0 0 1 0 7.75" />{' '}
                </svg>{' '}
              </div>{' '}
              <h3>Clear Guidance</h3> <p> Straightforward expertise for your business-driven decisions. </p>{' '}
            </div>{' '}
            <div className="outcome-card">
              {' '}
              <div className="outcome-icon" aria-hidden="true">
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
              <h3>Practical Security</h3> <p> Protect your data and systems without unnecessary friction. </p>{' '}
            </div>{' '}
            <div className="outcome-card">
              {' '}
              <div className="outcome-icon" aria-hidden="true">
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
                  <line x1="18" y1="20" x2="18" y2="10" /> <line x1="12" y1="20" x2="12" y2="4" />{' '}
                  <line x1="6" y1="20" x2="6" y2="14" />{' '}
                </svg>{' '}
              </div>{' '}
              <h3>Transparent Costs</h3> <p> Predictable IT investment without unexpected surprises. </p>{' '}
            </div>{' '}
            <div className="outcome-card">
              {' '}
              <div className="outcome-icon" aria-hidden="true">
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
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <circle cx="9" cy="7" r="4" />{' '}
                  <polyline points="16 11 18 13 22 9" />{' '}
                </svg>{' '}
              </div>{' '}
              <h3>Familiar Team</h3> <p> Consistent people who know your systems and your team. </p>{' '}
            </div>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="letstalk-section" aria-labelledby="letstalk-title">
        {' '}
        <div className="container">
          {' '}
          <div className="letstalk-copy">
            {' '}
            <h2 id="letstalk-title">Let’s Talk About Your IT</h2>{' '}
            <p>
              {' '}
              Open communication makes all the difference when it comes to managing the technology that keeps your
              business running every single day.{' '}
            </p>{' '}
            <p>
              {' '}
              An outsourced partner should feel like an extension of your own team, giving you clear answers and
              immediate support whenever issues arise.{' '}
            </p>{' '}
            <p> When you're ready to improve your IT, we're ready to listen and help. </p>{' '}
            <Link to="/get-a-quote" className="button button-blue">
              {' '}
              Get in Touch{' '}
            </Link>{' '}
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
              SkyView Technology works with many businesses across many different vertical markets. We have worked with
              several Medical Practices, Legal Practices and Non-Profit Businesses as well as Technology companies,
              Service Companies and companies like yours.{' '}
            </p>{' '}
            <p> Call us today to discuss how our Computer Networking expertise can help your business thrive </p>{' '}
            <Link to="/get-a-quote" className="button button-blue">
              {' '}
              Get in touch today{' '}
              <svg className="icon">
                <use href="#arrow" />
              </svg>{' '}
            </Link>{' '}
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
              Useful Before the First
              <br />
              Conversation{' '}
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
                alt="IT professionals in a conference meeting"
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
