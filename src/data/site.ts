/**
 * Single source of truth for site-wide content: navigation, offices, proof points.
 * Anything marked TODO_CONFIRM is shown on the site as a visible [TO CONFIRM] flag in dev
 * and listed in CONTENT-TODO.md until Codea supplies the real value.
 */

import type { ImageMetadata } from 'astro';

/** Every image in src/assets/images, keyed by path below that folder, e.g. 'clients/hyundai.png'. */
const imageFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/images/**/*.{png,jpg,jpeg,webp,avif,svg}', { eager: true });
export const img = (path: string): ImageMetadata => {
  const file = imageFiles[`../assets/images/${path}`];
  if (!file) throw new Error(`Missing image: src/assets/images/${path}`);
  return file.default;
};

export const FOUNDED_YEAR = 2008; // India 2008; US and UK from 2009 (confirmed)
export const yearsInBusiness = () => new Date().getFullYear() - FOUNDED_YEAR;

export const company = {
  name: 'Codea Technologies',
  legalUS: 'Codea Technologies Inc.',
  tagline: 'Logistics ERP and enterprise software engineering',
  email: 'info@codeatech.com', // TODO_CONFIRM: keep this domain?
  phone: '+1 213 322 0400', // TODO_CONFIRM: two new US numbers coming
  logo: img('brand/codea_technologies.png'), // TODO: vector logo
  logoUrl: '/codea-logo.png', // stable URL for structured data
};

export type NavLink = { label: string; desc?: string; href: string };
export type NavGroup = { group: string; items: NavLink[] };
export type Menu = {
  id: string;
  label: string;
  href: string;
  groups: NavGroup[];
  feature: { tag: string; title: string; text: string; cta: string; href: string };
};

export const menus: Menu[] = [
  {
    id: 'solutions', label: 'Solutions', href: '/solutions/logistics-erp/',
    groups: [
      { group: 'Codea FR8 platform', items: [
        { label: 'Logistics ERP', desc: 'The complete Codea FR8 platform', href: '/solutions/logistics-erp/' },
        { label: 'Freight forwarding', desc: 'Air and sea freight, NVOCC', href: '/solutions/freight-forwarding-software/' },
        { label: 'Warehouse management', desc: 'Codea FR8 WMS', href: '/solutions/warehouse-management-system/' },
        { label: 'Transportation & dispatch', desc: 'Trips, drivers, routes and delivery', href: '/solutions/transportation-management-system/' },
        { label: 'Container freight station', desc: 'Codea FR8 CFS', href: '/solutions/container-freight-station-software/' },
      ]},
      { group: 'Fleet & ports', items: [
        { label: 'Fleet management', desc: 'Codea iFleet', href: '/solutions/fleet-management-software/' },
        { label: 'Port management system', desc: 'Codea PMIS', href: '/solutions/port-management-system/' },
      ]},
      { group: 'Codea Quiq business apps', items: [
        { label: 'Supply chain management', desc: 'Codea Quiq SCM', href: '/solutions/supply-chain-management-software/' },
        { label: 'HR & payroll', desc: 'Codea Quiq HRMS', href: '/solutions/hrms-software/' },
        { label: 'Office automation', desc: 'Codea Quiq Office', href: '/solutions/office-automation-software/' },
        { label: 'Pharmacy & clinic', desc: 'Codea Quiq Pharma', href: '/solutions/pharmacy-management-software/' },
      ]},
    ],
    feature: { tag: 'Flagship product', title: 'Codea FR8, the logistics ERP', text: 'Forwarding, warehousing, transport, CFS and accounting in one system.', cta: 'Explore Codea FR8', href: '/solutions/logistics-erp/' },
  },
  {
    id: 'industries', label: 'Industries', href: '/industries/',
    groups: [
      { group: 'Supply chain', items: [
        { label: 'Logistics & supply chain', desc: 'Forwarders, CFS, warehouses, ports', href: '/industries/logistics/' },
        { label: 'Manufacturing & distribution', desc: 'Codea Quarto ERP', href: '/industries/manufacturing/' },
        { label: 'Automotive', desc: 'Brands, dealers and service networks', href: '/industries/automotive/' },
      ]},
      { group: 'Commerce', items: [
        { label: 'Retail', desc: 'Codea Retail ERP suite', href: '/industries/retail/' },
        { label: 'Hospitality', desc: 'Codea Hospitality suite', href: '/industries/hospitality/' },
      ]},
      { group: 'Regulated', items: [
        { label: 'Healthcare', desc: 'Codea Treat', href: '/industries/healthcare/' },
        { label: 'Financial services', desc: 'COFIS', href: '/industries/financial-services/' },
      ]},
    ],
    feature: { tag: 'Manufacturing', title: 'Codea Quarto ERP', text: 'Production to finance for multi-branch manufacturers and distributors.', cta: 'See Quarto ERP', href: '/industries/manufacturing/' },
  },
  {
    id: 'services', label: 'Services', href: '/services/',
    groups: [
      { group: 'Build', items: [
        { label: 'Custom software development', desc: 'Software built around your process', href: '/services/custom-software-development/' },
        { label: 'Enterprise application development', desc: 'Large, integrated business systems', href: '/services/enterprise-application-development/' },
        { label: 'AI & data development', desc: 'AI, analytics and automation', href: '/services/ai-development/' },
        { label: 'Mobile app development', desc: 'iOS and Android', href: '/services/mobile-app-development/' },
      ]},
      { group: 'Modernize & scale', items: [
        { label: 'Application modernization', desc: 'Re-engineer legacy systems', href: '/services/application-modernization/' },
        { label: 'Cloud consulting & support', desc: 'AWS migration and managed cloud', href: '/services/cloud-consulting/' },
        { label: 'DevOps', desc: 'CI/CD and automation', href: '/services/devops/' },
      ]},
      { group: 'Assure & support', items: [
        { label: 'Cybersecurity', desc: 'VAPT, SOC, SIEM and compliance', href: '/services/cybersecurity/' },
        { label: 'Software testing & QA', desc: 'Manual and automated testing', href: '/services/software-testing/' },
        { label: 'Application maintenance', desc: 'Long-term support', href: '/services/application-maintenance/' },
        { label: 'Staff augmentation', desc: 'Dedicated engineers, 1-month trial', href: '/services/staff-augmentation/' },
      ]},
    ],
    feature: { tag: 'Cybersecurity', title: 'Penetration testing (VAPT)', text: 'Find and fix exploitable weaknesses before attackers do.', cta: 'See VAPT services', href: '/services/cybersecurity/vapt/' },
  },
  {
    id: 'cases', label: 'Case studies', href: '/case-studies/',
    groups: [
      { group: 'Featured', items: [
        { label: 'Nova Container Freight Station', desc: 'Freight, warehouse, FTZ and CFS on Codea FR8', href: '/case-studies/nova-cfs/' },
        { label: 'WGA Logistics', desc: "A logistics group's digital ecosystem, Doha", href: '/case-studies/wga-logistics/' },
        { label: 'Kochi Salem Pipeline', desc: 'ERP for an IOCL and BPCL joint venture', href: '/case-studies/ksppl/' },
      ]},
      { group: 'Browse', items: [
        { label: 'All case studies', desc: 'Filter by industry and service', href: '/case-studies/' },
      ]},
    ],
    feature: { tag: 'Logistics', title: 'Nova Container Freight Station', text: 'Air and sea freight, transport, warehouse, FTZ and CFS on Codea FR8.', cta: 'Read the case study', href: '/case-studies/nova-cfs/' },
  },
  {
    id: 'insights', label: 'Insights', href: '/insights/blog/',
    groups: [
      { group: 'Insights', items: [
        { label: 'Blog', desc: 'ERP, logistics and security articles', href: '/insights/blog/' },
        { label: 'News & events', desc: 'Announcements and exhibitions', href: '/insights/news/' },
      ]},
    ],
    feature: { tag: 'Latest article', title: 'ERP vs accounting software: when to upgrade from Tally or QuickBooks', text: 'A 12-sign checklist for growing businesses.', cta: 'Read the article', href: '/insights/blog/' },
  },
  {
    id: 'company', label: 'Company', href: '/company/about/',
    groups: [
      { group: 'Codea', items: [
        { label: 'About Codea', desc: `Since ${FOUNDED_YEAR}, with our delivery hub in Kochi`, href: '/company/about/' },
        { label: 'Leadership', desc: 'The team behind Codea', href: '/company/leadership/' },
        { label: 'CSR & diversity', desc: 'Community, environment, inclusion', href: '/company/csr-diversity/' },
      ]},
      { group: 'Work with us', items: [
        { label: 'Partners', desc: 'Strategic, business and development', href: '/company/partners/' },
        { label: 'Careers', desc: 'Open roles', href: '/careers/' },
        { label: 'Contact', desc: 'USA · UK · Australia · India', href: '/contact/' },
      ]},
    ],
    feature: { tag: 'Careers', title: 'Build enterprise software with us', text: 'See open roles across our offices.', cta: 'View openings', href: '/careers/' },
  },
];

export const offices = [
  { city: 'New York', country: 'United States', tz: 'America/New_York', entity: 'Codea Technologies Inc.', role: 'Head office', addr: '719 Carmans Road, Massapequa Park, NY 11762', phone: '+1 213 322 0400' },
  { city: 'London', country: 'United Kingdom', tz: 'Europe/London', entity: 'Codea Solutions Ltd.', role: '', addr: '64 Park Hill Road, Wallington, London SM6 0RZ', phone: '+44 784 344 6587' },
  { city: 'Adelaide', country: 'Australia', tz: 'Australia/Adelaide', entity: 'Codea Technologies', role: '', addr: 'Level 24, 91 King William Street, Adelaide SA 5000', phone: '+61 4935 92999' },
  { city: 'Kochi', country: 'India', tz: 'Asia/Kolkata', entity: 'Codea Technologies Pvt. Ltd.', role: 'Delivery hub', addr: '2nd Floor, Athulya, Infopark, Kochi, Kerala', phone: '+91 8921 468923' },
];

const C = (f: string) => img('clients/' + f);
export const clients: { name: string; src: ImageMetadata }[] = [
  { name: 'Hyundai', src: C('hyundai.png') },
  { name: 'Mitsubishi', src: C('mistubishi.png') },
  { name: 'Suzuki', src: C('suzuki-new.png') },
  { name: 'Würth', src: C('wurth.png') },
  { name: 'CASE Construction', src: C('case.png') },
  { name: 'BAIC', src: C('baic.png') },
  { name: 'CNN', src: C('cnn-logo.png') },
  { name: "McDonald's", src: C('mac-donalds.png') },
  { name: 'Maxus', src: C('maxus.png') },
  { name: 'Tangent', src: C('tangent-new.png') },
  { name: 'iPayout', src: C('iPayout.png') },
  { name: 'Ziebart', src: C('ziebert.png') },
  { name: 'Nestlé', src: C('nestle.jpg') },
  { name: 'Godrej', src: C('godrej.jpg') },
  { name: 'Apollo Tyres', src: C('apollo-tyres.jpg') },
  { name: 'O/E/N India', src: C('oen-india.jpg') },
  { name: 'Johnson Enterprises', src: C('johnson-enterprises.jpg') },
  // TODO: Nova CFS logo file; a larger Quiq logo (old site only has 62×30)
];

export const stats = [
  { value: 500, suffix: '+', label: 'Clients served' },
  { value: yearsInBusiness(), suffix: '', label: `Years in software, since ${FOUNDED_YEAR}` },
  { value: 6, suffix: '', label: 'Countries we operate in' },
  { value: 200, suffix: '+', label: 'Client teams augmented' },
];

export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  org: string;
  logo?: ImageMetadata;
  /** Photo of the person. Only add one the client has agreed to. */
  photo?: ImageMetadata;
  /** Short fact shown beside the quote, e.g. how long they have worked with Codea. */
  highlight: { value: string; label: string };
  /** Where the review was published, if not given to Codea directly. */
  source?: { label: string; href: string };
};

/**
 * Client testimonials. Tangent's is from the old site's "Client Speak" block (Codea confirmed it may be used).
 * Chainbooks' is a verified GoodFirms review (Jan 2020), shortened, linked to the original.
 * Searched 2026-12-04: no other verifiable reviews of this Codea were found (Thumbtack and the old testimonials
 * subdomain could not be checked; a second GoodFirms review is from a small sound studio and was left out).
 */
export const testimonials: Testimonial[] = [
  {
    quote: 'I have been working with Codea for the last 10 years and I would highly recommend them to anyone who wants to outsource their software projects. I always have a responsive point of contact who is easy to get hold of. My project turnaround times are short and I rarely have to send anything back for a quality review.',
    name: 'Nelli Nosrati',
    org: 'Tangent Inc',
    logo: C('tangent-new.png'),
    photo: img('testimonials/nelli-nosrati.jpg'), // from the old site; Codea confirmed it is her (2026-12-04)
    highlight: { value: '10 years', label: 'working with Codea' },
  },
  {
    quote: '…we have been tremendously pleased with both their professional quality and responsiveness. Couldn’t ask for a better partner!',
    name: 'Gregory Humphrey',
    role: 'President and Founder',
    org: 'Chainbooks',
    highlight: { value: '8 years', label: '5 websites built and updated' },
    source: { label: 'Verified review on GoodFirms', href: 'https://www.goodfirms.co/company/codea-technologies' },
  },
];

/* Case studies live in src/data/cases.ts. */

const B = (f: string) => img('blog/' + f);
export const latestPosts = [
  { tag: 'Logistics', date: '2026-11-04', read: 7, title: 'Container freight station management: 9 features that cut demurrage risk and billing leaks', img: B('cfs-management-system-1.jpg'), href: '/insights/blog/' },
  { tag: 'ERP', date: '2026-11-28', read: 8, title: 'ERP vs accounting software: when is it time to upgrade from Tally, QuickBooks and spreadsheets?', img: B('erp-vs-accounting-software.webp'), href: '/insights/blog/' },
  { tag: 'Security', date: '2026-10-13', read: 6, title: 'Advanced cyber security solutions: what they are and why your business needs them', img: B('advanced-cyber-security-solutions-3.jpg'), href: '/insights/blog/' },
];
