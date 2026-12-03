import { asset } from '../utils/asset.js';
const sliderCharlotte = asset('images/optimized/slider-charlotte.webp');
const sliderCharleston = asset('images/optimized/slider-charleston.webp');
const sliderChicago = asset('images/optimized/slider-chicago.webp');
const sliderBeyond = asset('images/optimized/slider-and-beyond.webp');

const losAngelesTimes = asset('images/los-angeles-times.webp');
const foxNews = asset('images/fox-news.webp');
const awardChannel = asset('images/award-channel.webp');
const awardMsp = asset('images/award-msp.webp');
const award2025 = asset('images/award-2025.webp');
const clutch = asset('images/clutch.webp');
const chicagoTribune = asset('images/chicago-tribune.webp');

const iconYears = asset('images/icon-years.webp');
const customerService = asset('images/customer-service.webp');
const iconManaged = asset('images/icon-managed.webp');
const iconSecurity = asset('images/icon-security.webp');
const iconCloud = asset('images/icon-cloud.webp');
const iconVcio = asset('images/icon-vcio.webp');
const iconBackup = asset('images/icon-backup.webp');
const iconOnsite = asset('images/icon-onsite.webp');

const valueProductivity = asset('images/value-productivity.webp');
const valueGrowth = asset('images/value-growth.webp');
const valueSolutions = asset('images/value-solutions.webp');
const valueProactive = asset('images/value-proactive.webp');
const valueCommunication = asset('images/value-communication.webp');

const clientGary = asset('images/optimized/client-gary-latest.webp');
const clientMarion = asset('images/optimized/client-marion-latest.webp');
const clientVernon = asset('images/optimized/client-vernon-latest.webp');
const clientDennis = asset('images/optimized/client-dennis-latest.webp');
const clientRobert = asset('images/optimized/client-robert-latest.webp');

const partnerQuickbooks = asset('images/partner-quickbooks.webp');
const partnerIntune = asset('images/partner-intune.webp');
const partnerSonicwall = asset('images/partner-sonicwall.webp');
const partnerWindows = asset('images/partner-windows.webp');
const partnerDefender = asset('images/partner-defender.webp');
const partnerApple = asset('images/partner-apple.webp');

const articleInHouse = asset('images/article-in-house.webp');
const articleCosts = asset('images/article-costs.webp');
const articleAi = asset('images/webp/article-ai.webp');

export const citySlides = [
  { id: 'charlotte', name: 'Charlotte', image: sliderCharlotte, alt: 'Charlotte skyline - Local Roots. A Wider Reach.', width: 744, height: 493 },
  { id: 'charleston', name: 'Charleston', image: sliderCharleston, alt: 'Charleston waterfront - Local Roots. A Wider Reach.', width: 743, height: 493 },
  { id: 'chicago', name: 'Chicago', image: sliderChicago, alt: 'Chicago skyline - Local Roots. A Wider Reach.', width: 743, height: 492 },
  { id: 'and-beyond', name: 'And Beyond', image: sliderBeyond, alt: 'SkyView national reach and beyond - Local Roots. A Wider Reach.', width: 743, height: 492 },
];

export const recognitionLogos = [
  { className: 'press-logo', src: losAngelesTimes, alt: 'Los Angeles Times', width: 310, height: 57 },
  { className: 'fox-logo', src: foxNews, alt: 'Fox News Channel', width: 132, height: 132 },
  { className: 'award-logo', src: awardChannel, alt: 'Channel Futures top provider award', width: 106, height: 151 },
  { className: 'award-logo', src: awardMsp, alt: 'Top managed service provider award', width: 106, height: 151 },
  { className: 'award-logo', src: award2025, alt: '2025 managed service provider award', width: 106, height: 151 },
  { className: 'clutch-logo', src: clutch, alt: 'Clutch top IT services company', width: 149, height: 154 },
  { className: 'press-logo tribune-logo', src: chicagoTribune, alt: 'Chicago Tribune', width: 274, height: 58 },
];

export const stats = [
  { icon: iconYears, value: '25+', label: 'Years Experience' },
  { icon: customerService, value: '15+', label: 'Years with Clients' },
  { icon: iconManaged, value: '3', label: 'Markets' },
  { icon: iconSecurity, value: 'Nationwide', label: 'Support', valueClass: 'stat-national' },
];

// `lines` lets a title break onto two lines on wide screens; on phones the
// breaks are hidden and the words are still separated by a space.
export const services = [
  {
    id: 'managed-it',
    icon: iconManaged,
    lines: ['Managed IT Services'],
    text: 'We provide day-to-day support, proactive monitoring, and remote management to keep systems stable and predictable. Users have direct access to a familiar team who understand their setup and business.',
    to: '/managed-it-services',
  },
  {
    id: 'cybersecurity',
    icon: iconSecurity,
    lines: ['Cybersecurity Services'],
    text: 'Our security service approach focuses on what genuinely reduces exposure. Endpoint protection, access controls, monitoring, and structured policies that leadership teams can understand.',
    to: '/cybersecurity',
  },
  {
    id: 'cloud',
    icon: iconCloud,
    lines: ['Cloud Services'],
    text: 'We design and manage cloud computing environments that allow teams to collaborate securely across locations. This includes Microsoft 365, hybrid infrastructure, secure networking, and application services.',
    to: '/cloud-services',
  },
  {
    id: 'vcio',
    icon: iconVcio,
    lines: ['vCIO Services'],
    text: 'Many organizations need guidance at leadership level but do not require a full-time internal IT director. Through our vCIO service, we provide structured planning, budgeting support, vendor oversight, and strategic guidance.',
    to: '/vcio-services',
  },
  {
    id: 'backup',
    icon: iconBackup,
    lines: ['Backup & Disaster', 'Recovery'],
    text: 'We design disaster recovery solutions for any unforeseen incident. Backups are monitored. Recovery processes are documented and reviewed. Business continuity plans are built around your operations.',
    to: '/backup-and-disaster-recovery-services',
  },
  {
    id: 'onsite',
    icon: iconOnsite,
    lines: ['Onsite IT Support'],
    text: 'While remote management resolves most issues quickly, some situations require hands-on assistance. For businesses located in Chicago, Charleston, and Charlotte, we provide on-site IT support services.',
    // No dedicated page: "Learn More" opens the details dialog instead.
    to: null,
  },
];

export const values = [
  { icon: valueProductivity, width: 67, height: 72, lines: ['We Prioritize', 'Productivity'], text: 'If IT does not make daily work smoother, it is not doing its job. Our role as a managed IT service provider is to support steady, reliable business operations.' },
  { icon: valueGrowth, width: 67, height: 72, lines: ['We Support', 'Growth'], text: 'As your managed IT provider, we plan for where your business is headed. Systems, cloud services, and security service decisions are made with your long-term growth in mind.' },
  { icon: valueSolutions, width: 70, height: 72, lines: ['We Tailor', 'Solutions'], text: 'No generic bundles, no unnecessary costs. We design managed IT services around your structure, your team, and your budget.' },
  { icon: valueProactive, width: 70, height: 70, lines: ['We Stay', 'Proactive'], text: 'Through structured monitoring, remote management, and regular reviews, we address issues early and reduce disruption before it affects your team.' },
  { icon: valueCommunication, width: 70, height: 70, lines: ['We Communicate', 'Clearly'], text: 'You will always understand what is being delivered, how it supports business continuity, and how pricing models are structured.' },
];

export const processPoints = [
  'Reliable managed IT services with defined service level agreements',
  'Transparent reporting that links IT activity to business goals',
  'Cloud computing and cloud services that support secure collaboration',
  'Application services and infrastructure support for growing teams',
  'Clear cost comparisons versus hiring internal IT',
];

// Portrait pairing follows the original site, where Dennis T. and Robert B.
// use each other's file names.
export const testimonials = [
  {
    name: 'Gary A.',
    photo: clientGary,
    quote: '“With limited internal IT capabilities, we count on Skyview to keep us up and running. Response time is impeccable. Skyview provides reliable and well-planned solutions. Choose Skyview for a dependable, highly competent firm for your IT solutions.”',
  },
  {
    name: 'Marion A.',
    photo: clientMarion,
    quote: '“It is a pleasure and a relief knowing that I can rely on Skyview 100%. Availability and dedication put forth for clients is immeasurable! Always a consistent level of performance from highly qualified technicians, an absolute understanding of our unique network and the ability to find ways to solve all requests quickly.”',
  },
  {
    name: 'Vernon K.',
    photo: clientVernon,
    quote: '“Their attentiveness, diligence and personal dedication has always been reliable. The CEO of the company, with no hesitation, makes time for his clients to visit or happily discuss any issues and oversees projects personally. It is always a pleasure and a relief knowing that I can rely on them 100% for every IT issue that may arise.”',
  },
  {
    name: 'Dennis T.',
    photo: clientRobert,
    quote: '“While serving as the CEO of a small business, we had the opportunity to utilize the services of SkyView Technology. Michael and his entire team of IT experts were fantastic. They made suggestions and recommendations that saved us hundreds of thousands of dollars.”',
  },
  {
    name: 'Robert B.',
    photo: clientDennis,
    quote: '“We are running smoothly because of the service we receive. I don’t need to worry about something going wrong because SkyView has awareness of our company and knows what is going on with our system daily.”',
  },
];

export const partners = [
  { src: partnerQuickbooks, alt: 'Intuit QuickBooks', width: 223, height: 70 },
  { src: partnerIntune, alt: 'Microsoft Intune', width: 168, height: 84 },
  { src: partnerSonicwall, alt: 'SonicWall', width: 269, height: 86 },
  { src: partnerWindows, alt: 'Windows 11', width: 187, height: 55 },
  { src: partnerDefender, alt: 'Microsoft Defender', width: 137, height: 67 },
  { src: partnerApple, alt: 'Apple', width: 48, height: 58, className: 'apple-logo' },
];

export const faqs = [
  {
    question: 'What are the benefits of hiring a managed IT service provider?',
    answer: [
      'Hiring a managed service provider (MSP) gives your business structured, predictable support without the cost of building a full internal department.',
      'You gain consistent response times, proactive monitoring, and access to a broader range of technical skills than most in-house teams can provide alone. Managed IT services also bring clearer budgeting through defined pricing models and service level agreements (SLAs).',
      'Most importantly, your systems are actively maintained rather than only fixed when something breaks. That reduces downtime, protects business continuity, and allows leadership to make informed technology decisions with proper guidance.',
    ],
  },
  {
    question: 'How do I choose the right IT support company for my business?',
    answer: [
      'Start by looking beyond the service list.',
      'A reliable managed IT provider should take time to understand how your business operates before recommending changes. They should explain costs clearly, outline what is included in their managed IT services, and define response times in writing.',
      'Ask how long clients typically stay with them. Ask how they handle disaster recovery and business continuity. Ask who makes decisions inside the company.',
      'The right partner will answer directly, avoid unnecessary technical language, and focus on how IT supports your business goals rather than promoting products.',
    ],
  },
  {
    question: 'How can managed services improve my company’s cybersecurity?',
    answer: [
      'Managed IT services improve cybersecurity by introducing structure and oversight.',
      'This typically includes endpoint protection, access controls, monitoring, backup management, and regular reviews. A managed IT service provider ensures these controls are maintained and updated, not left unattended.',
      'You also receive reporting that helps leadership understand risk levels and areas for improvement. Over time, this reduces exposure, strengthens disaster recovery readiness, and protects daily business operations without requiring internal teams to manage everything alone.',
    ],
  },
  {
    question: 'What should I look for in a reliable IT management company?',
    answer: [
      'Look for consistency, transparency, and accountability.',
      'A dependable managed IT provider will offer clear service level agreements, defined real-time responses, and pricing models that are easy to understand. They should demonstrate experience with businesses similar to yours and show a long-term client base.',
      'You should feel comfortable asking direct questions about cost, risk, and limitations. A reliable IT management company will answer honestly, even if that means advising against unnecessary work.',
      'Above all, choose a partner who sees IT as part of your wider business operations, not a separate technical function.',
    ],
  },
];

export const articles = [
  {
    image: articleInHouse,
    alt: 'IT professionals collaborating in an office',
    category: 'IT Support',
    title: 'Do You Really Need In-House IT Support?',
    date: '2026-07-23',
    dateLabel: 'Jul 23, 2026',
    to: '/blog/do-you-really-need-in-house-it-support',
  },
  {
    image: articleCosts,
    alt: 'A team discussing their technology support',
    category: 'IT Support',
    title: 'The Hidden Costs of “Good Enough” IT Support Services',
    date: '2026-07-05',
    dateLabel: 'Jul 5, 2026',
    to: '/blog/hidden-cost-of-good-enough-it-support',
  },
  {
    image: articleAi,
    alt: 'A technology professional exploring machine learning',
    category: 'AI, Machine Learning',
    title: 'How Can Machine Learning (ML) Enhance Business Operations?',
    date: '2025-12-09',
    dateLabel: 'Dec 9, 2025',
    to: '/blog/machine-learning-business-efficiency',
  },
];
