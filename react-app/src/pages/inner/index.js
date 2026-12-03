// Inner pages: path, document title/description, <body> classes and the page's
// stylesheets (from public/css, applied in this order).
import { lazy } from 'react';

const innerPages = [
  {
    path: '/about-us',
    title: 'About Us | A Different Kind of IT Company | SkyView Technology',
    description:
      'Get to know SkyView Technology: more than 25 years of personal, practical IT support, led by people and built on relationships.',
    bodyClass: 'site-consistency',
    css: ['style.css', 'it-help-desk.css', 'locations.css', 'about-us.css', 'site-consistency.css'],
    Component: lazy(() => import('./AboutUsPage.jsx')),
  },
  {
    path: '/appointment',
    title: 'Schedule an Appointment | SkyView Technology',
    description:
      'Schedule an appointment with SkyView Technology. Whether you need immediate help with an IT issue or want to discuss your long-term IT strategy, our expert team is here to help.',
    bodyClass: 'appointment-page site-consistency',
    css: ['style.css', 'appointment.css', 'locations.css', 'site-consistency.css'],
    Component: lazy(() => import('./AppointmentPage.jsx')),
  },
  {
    path: '/area-we-serve',
    title: 'Areas We Serve | Local IT Support & Managed Services | SkyView Technology',
    description:
      'Local IT Support You Can Count On. SkyView Technology provides comprehensive managed IT services across Chicago, Charlotte, and Charleston.',
    bodyClass: 'site-consistency',
    css: ['style.css', 'locations.css', 'area-we-serve.css', 'site-consistency.css'],
    Component: lazy(() => import('./AreaWeServePage.jsx')),
  },
  {
    path: '/backup-and-disaster-recovery-services',
    title: 'Backup and Disaster Recovery Services | SkyView Technology',
    description:
      'Backup and disaster recovery services with secure tested backups, practical recovery planning, cloud recovery, regular testing, and continuity support.',
    bodyClass: 'service-page backup-recovery-page',
    css: ['style.css', 'it-help-desk.css', 'locations.css'],
    Component: lazy(() => import('./BackupAndDisasterRecoveryServicesPage.jsx')),
  },
  {
    path: '/blog',
    title: 'IT Insights & Resources | SkyView Technology',
    description:
      'Practical IT insights, expert perspectives, technology news, and resources for growing businesses from SkyView Technology.',
    bodyClass: 'site-consistency',
    css: ['style.css', 'blog.css', 'locations.css', 'site-consistency.css', 'blog-system.css'],
    Component: lazy(() => import('./BlogPage.jsx')),
  },
  {
    path: '/charleston',
    title: 'IT Support Charleston SC | SkyView Technology',
    description:
      'We provide IT support to Charleston SC businesses. Managed IT services, cybersecurity, and cloud solutions for local companies.',
    bodyClass: 'site-consistency',
    css: ['style.css', 'locations.css', 'chicago.css', 'site-consistency.css'],
    Component: lazy(() => import('./CharlestonPage.jsx')),
  },
  {
    path: '/charlotte',
    title: 'IT Support Charlotte NC | SkyView Technology',
    description:
      'We provide small business IT support in Charlotte, including proactive monitoring, cybersecurity, cloud solutions, and as-needed on-site support.',
    bodyClass: 'site-consistency',
    css: ['style.css', 'locations.css', 'chicago.css', 'site-consistency.css'],
    Component: lazy(() => import('./CharlottePage.jsx')),
  },
  {
    path: '/chicago',
    title: 'Chicago Managed IT Services | SkyView Technology',
    description:
      'Reduce risk, improve efficiency, and achieve peace of mind with our specialized Chicago managed IT services.',
    bodyClass: 'site-consistency',
    css: ['style.css', 'locations.css', 'chicago.css', 'site-consistency.css'],
    Component: lazy(() => import('./ChicagoPage.jsx')),
  },
  {
    path: '/cloud-services',
    title: 'Cloud Services | SkyView Technology',
    description:
      'Cloud services from SkyView Technology: cloud management, consulting, migration, cost optimization, backup and disaster recovery, and cloud security for growing businesses.',
    bodyClass: 'service-page',
    css: ['style.css', 'it-help-desk.css', 'locations.css'],
    Component: lazy(() => import('./CloudServicesPage.jsx')),
  },
  {
    path: '/co-managed-it-services',
    title: 'Co-Managed IT Services | SkyView Technology',
    description:
      'Co-managed IT services that strengthen your internal team with flexible support, monitoring, projects, and specialist skills while you retain control.',
    bodyClass: 'service-page',
    css: ['style.css', 'it-help-desk.css', 'locations.css'],
    Component: lazy(() => import('./CoManagedItServicesPage.jsx')),
  },
  {
    path: '/compliance-services',
    title: 'IT & Cybersecurity Compliance Services | SkyView Technology',
    description:
      'IT and cybersecurity compliance services for framework mapping, risk assessments, policies, audit evidence, continuous monitoring, training, and incident planning.',
    bodyClass: 'service-page compliance-services-page',
    css: ['style.css', 'it-help-desk.css', 'locations.css', 'style.css'],
    Component: lazy(() => import('./ComplianceServicesPage.jsx')),
  },
  {
    path: '/cto-and-strategic-it-consulting',
    title: 'CTO and Strategic IT Consulting | SkyView Technology',
    description:
      'CTO and strategic IT consulting from SkyView Technology: virtual CTO services, IT roadmapping, technology assessments, and digital transformation strategies aligned with your business goals.',
    bodyClass: 'service-page cto-strategic-page',
    css: ['style.css', 'it-help-desk.css', 'locations.css'],
    Component: lazy(() => import('./CtoAndStrategicItConsultingPage.jsx')),
  },
  {
    path: '/cybersecurity',
    title: 'Managed Cybersecurity Services | SkyView Technology',
    description:
      'Managed cybersecurity services for small and mid-sized businesses, including network security, risk assessments, incident response, and data protection.',
    bodyClass: 'service-page cybersecurity-page',
    css: ['style.css', 'it-help-desk.css', 'locations.css'],
    Component: lazy(() => import('./CybersecurityPage.jsx')),
  },
  {
    path: '/get-a-quote',
    title: 'Get a Quote | SkyView Technology',
    description:
      'Get a quote for dependable managed IT, IT support, cybersecurity, and cloud services from SkyView Technology. Serving Chicago, Charlotte, Charleston, and nationwide.',
    bodyClass: 'site-consistency',
    css: ['style.css', 'locations.css', 'get-a-quote.css', 'site-consistency.css'],
    Component: lazy(() => import('./GetAQuotePage.jsx')),
  },
  {
    path: '/it-help-desk',
    title: 'IT Help Desk Support | SkyView Technology',
    description:
      'Responsive, reliable IT help desk support from SkyView Technology. Remote and on-site assistance for businesses in Charlotte, Charleston, and Chicago.',
    bodyClass: 'service-page it-help-desk-page',
    css: ['style.css', 'it-help-desk.css', 'locations.css'],
    Component: lazy(() => import('./ItHelpDeskPage.jsx')),
  },
  {
    path: '/it-projects',
    title: 'IT Project Management Services | SkyView Technology',
    description:
      'IT project management services from SkyView Technology: structured planning, a dedicated project lead, and upgrades, migrations, and deployments aligned with your business priorities.',
    bodyClass: 'service-page it-projects-page',
    css: ['style.css', 'it-help-desk.css', 'locations.css'],
    Component: lazy(() => import('./ItProjectsPage.jsx')),
  },
  {
    path: '/job-application',
    title: 'Job Application | SkyView Technology',
    description:
      'Apply to join SkyView Technology. Complete the job application with your contact details, position, education, employment history, references and signature.',
    bodyClass: 'job-application-page site-consistency',
    css: ['style.css', 'locations.css', 'privacy-terms.css', 'site-consistency.css', 'job-application.css'],
    Component: lazy(() => import('./JobApplicationPage.jsx')),
  },
  {
    path: '/managed-it-services',
    title: 'Managed IT Services | SkyView Technology',
    description:
      'Structured managed IT services that combine help desk support, monitoring, cybersecurity, cloud management, backup, and long-term planning.',
    bodyClass: 'service-page managed-it-services-page',
    css: ['style.css', 'it-help-desk.css', 'locations.css'],
    Component: lazy(() => import('./ManagedItServicesPage.jsx')),
  },
  {
    path: '/network-monitoring-and-management',
    title: 'Network Monitoring and Management | SkyView Technology',
    description:
      'Network monitoring and management with around-the-clock visibility, optimization, security monitoring, and plain-language reporting.',
    bodyClass: 'service-page network-monitoring-page',
    css: ['style.css', 'it-help-desk.css', 'locations.css'],
    Component: lazy(() => import('./NetworkMonitoringAndManagementPage.jsx')),
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | SkyView Technology',
    description:
      'Your privacy is important to us. This Privacy Policy explains how SkyView Technology collects, uses, protects, and manages your information.',
    bodyClass: 'privacy-page site-consistency',
    css: ['style.css', 'locations.css', 'privacy-terms.css', 'site-consistency.css'],
    Component: lazy(() => import('./PrivacyPolicyPage.jsx')),
  },
  {
    path: '/proactive-technology-assessments',
    title: 'Proactive Technology Assessments | SkyView Technology',
    description:
      'Proactive technology assessments from SkyView Technology: evaluate your IT infrastructure, identify risks, and optimize systems for performance, security, and scalability.',
    bodyClass: 'service-page proactive-assessment-page',
    css: ['style.css', 'it-help-desk.css', 'locations.css'],
    Component: lazy(() => import('./ProactiveTechnologyAssessmentsPage.jsx')),
  },
  {
    path: '/reviews',
    title: 'Client Reviews & Testimonials | SkyView Technology',
    description:
      'Read real client reviews and testimonials for SkyView Technology. Discover why businesses trust our managed IT, cybersecurity, and cloud solutions.',
    bodyClass: 'site-consistency reviews-page',
    css: ['style.css', 'locations.css', 'reviews.css', 'site-consistency.css'],
    Component: lazy(() => import('./ReviewsPage.jsx')),
  },
  {
    path: '/terms-conditions',
    title: 'Terms & Conditions | SkyView Technology',
    description:
      'These Terms & Conditions govern your use of the SkyView Technology website and services. Review our terms of use, intellectual property, and disclaimers.',
    bodyClass: 'terms-page site-consistency',
    css: ['style.css', 'locations.css', 'privacy-terms.css', 'site-consistency.css'],
    Component: lazy(() => import('./TermsConditionsPage.jsx')),
  },
  {
    path: '/vcio-services',
    title: 'Virtual CIO Services | SkyView Technology',
    description:
      'Virtual CIO (vCIO) services from SkyView Technology: technology roadmaps, IT budget forecasts, risk and security summaries, vendor guidance, and leadership-level reporting.',
    bodyClass: 'service-page vcio-services-page',
    css: ['style.css', 'it-help-desk.css', 'locations.css'],
    Component: lazy(() => import('./VcioServicesPage.jsx')),
  },
  {
    path: '/vendor-management',
    title: 'IT Vendor Management | SkyView Technology',
    description:
      'IT vendor management for contract reviews, renewals, performance, compliance, risk, and technology procurement.',
    bodyClass: 'service-page vendor-management-page',
    css: ['style.css', 'it-help-desk.css', 'locations.css', 'style.css'],
    Component: lazy(() => import('./VendorManagementPage.jsx')),
  },
  {
    path: '/work-from-home-support',
    title: 'Work From Home IT Support | SkyView Technology',
    description:
      'Reliable IT support for remote and hybrid teams, including secure access, cybersecurity, collaboration tools, monitoring, and day-to-day help.',
    bodyClass: 'service-page work-from-home-support-page',
    css: ['style.css', 'it-help-desk.css', 'locations.css'],
    Component: lazy(() => import('./WorkFromHomeSupportPage.jsx')),
  },
];

export default innerPages;
