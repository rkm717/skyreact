// Route paths mirror the original .html file names without the extension
// (it-help-desk.html -> /it-help-desk).

export const servicesMenu = [
  {
    label: 'IT Services',
    to: '/it-help-desk',
    children: [
      { label: 'IT Help Desk Services', to: '/it-help-desk' },
      { label: 'Work From Home Support', to: '/work-from-home-support' },
      { label: 'Managed IT Services', to: '/managed-it-services' },
      { label: 'Co-Managed IT Services', to: '/co-managed-it-services' },
      { label: 'Network Monitoring and Management', to: '/network-monitoring-and-management' },
      { label: 'Backup and Disaster Recovery', to: '/backup-and-disaster-recovery-services' },
      { label: 'Vendor Management', to: '/vendor-management' },
    ],
  },
  {
    label: 'Cybersecurity',
    to: '/cybersecurity',
    children: [
      { label: 'Cybersecurity', to: '/cybersecurity' },
      { label: 'IT & Cybersecurity Compliance Services', to: '/compliance-services' },
    ],
  },
  {
    label: 'IT Consulting & Strategy',
    to: '/it-projects',
    children: [
      { label: 'IT Projects', to: '/it-projects' },
      { label: 'CTO and Strategic IT Consulting', to: '/cto-and-strategic-it-consulting' },
      { label: 'vCIO Services', to: '/vcio-services' },
    ],
  },
  { label: 'Cloud Computing Services', to: '/cloud-services' },
  { label: 'Proactive Technology Assessments', to: '/proactive-technology-assessments' },
];

export const mainLinks = [
  { label: 'About', to: '/about-us' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Blog', to: '/blog' },
];

export const footerServiceLinks = [
  { label: 'IT Help Desk Support', to: '/it-help-desk' },
  { label: 'Charlotte IT Support', to: '/charlotte' },
  { label: 'Charleston IT Support', to: '/charleston' },
  { label: 'Chicago Managed IT', to: '/chicago' },
  { label: 'Managed IT Services', to: '/managed-it-services' },
  { label: 'Cybersecurity', to: '/cybersecurity' },
  { label: 'Compliance Services', to: '/compliance-services' },
];

export const footerCompanyLinks = [
  { label: 'About Us', to: '/about-us' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Careers', to: '/job-application' },
  { label: 'Blog', to: '/blog' },
];

export const footerLegalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Service', to: '/terms-conditions' },
  { label: 'Tech Tips', to: '/blog' },
  { label: 'Areas We Serve', to: '/area-we-serve' },
];

/** Flat lookup used to title placeholder pages. */
export const pageTitles = Object.fromEntries(
  [
    ...servicesMenu.flatMap((item) => [item, ...(item.children || [])]),
    ...mainLinks,
    ...footerServiceLinks,
    ...footerCompanyLinks,
    ...footerLegalLinks,
    { label: 'Get in Touch', to: '/get-a-quote' },
    { label: 'Book an Appointment', to: '/appointment' },
  ].map((link) => [link.to, link.label])
);
