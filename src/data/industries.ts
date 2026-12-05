/**
 * Industry pages: /industries/ and /industries/<slug>/.
 * Facts come from the old site: quarto-erp, codea-oxive, quiq-scm, retail-erp-software-solutions, quiq-pharma,
 * hospitality-management-pos-softwares, codea-treat, fleet-management-softwares, case-study-smart-safe (Smart Audit),
 * the COFIS menu blurb and the FR8 pages. Automotive has its own page (pages/industries/automotive.astro): the old
 * site has no content for it beyond client logos.
 * The screens are illustrations, not client data.
 */
import type { Screen } from './fr8';
import { fr8Modules } from './fr8-modules';

export type Product = {
  name: string;
  tagline: string;
  text: string;
  /** Module groups, or a flat list under one empty-titled group. */
  modules: { title: string; items: string[] }[];
  facts?: string[];
  href?: string;
  cta?: string;
  /** a module of a suite rather than a named product: left out of the product chips on /industries/ */
  generic?: boolean;
};

export type IndustryPage = {
  slug: string;
  name: string;
  short: string;
  icon: string;
  card: string;
  photo: string;           // card photo on /industries/ (path under src/assets/images/), same as the homepage card
  seoTitle: string;
  description: string;
  title: string;
  lead: string;
  topic: 'fr8' | 'products' | 'software' | 'security';
  primary: string;
  screen: Screen;
  needs: { icon: string; title: string; text: string }[];
  products: Product[];
  services: { icon: string; title: string; text: string; href: string }[];
  caseIndustry?: string[];
  faq?: { q: string; a: string }[];
  journey?: Journey;        // an interactive app walkthrough (components/industry/AppJourney.astro)
};

/** A phone screen in an app walkthrough. Everything shown is an illustration with sample data. */
export type PhoneScreen = {
  title: string;
  sub?: string;
  big?: { value: string; label: string; progress?: number }; // a large figure, with an optional progress bar (0–1)
  video?: { initials: string; caption: string };              // a video call area
  items: { k: string; v?: string; chip?: { tone: 'ok' | 'info' | 'warn' | 'gray'; text: string } }[];
  cta?: string;
};
export type Journey = {
  id: string;
  app: string;
  device?: 'phone' | 'browser'; // phone (default) shows each step's `screen`; browser shows its `window` in an app window
  eyebrow: string;
  title: string;
  lead: string;
  steps: { id: string; icon: string; label: string; title: string; text: string; screen?: PhoneScreen; window?: Screen }[];
};

const svc = {
  custom: { icon: 'code', title: 'Custom software', text: 'Software built around the way you work, when a product doesn’t fit.', href: '/services/custom-software-development/' },
  mobile: { icon: 'smartphone', title: 'Mobile apps', text: 'iOS and Android apps for customers, staff and field teams.', href: '/services/mobile-app-development/' },
  cloud: { icon: 'cloud', title: 'Cloud and hosting', text: 'Run your systems in the cloud, with support and monitoring.', href: '/services/cloud-consulting/' },
  security: { icon: 'shield-check', title: 'Cybersecurity', text: 'Penetration testing, monitoring and compliance for the systems you rely on.', href: '/services/cybersecurity/' },
  modern: { icon: 'refresh-cw', title: 'Modernization', text: 'Move legacy systems to a modern platform without stopping the business.', href: '/services/application-modernization/' },
  ai: { icon: 'sparkles', title: 'AI and data', text: 'Analytics, automation and AI on top of your operational data.', href: '/services/ai-development/' },
};

export const industryPages: IndustryPage[] = [
  /* ------------------------------------------------------------------ logistics */
  {
    slug: 'logistics',
    name: 'Logistics & supply chain',
    short: 'Logistics',
    icon: 'ship',
    card: 'Forwarding, warehousing, transport, CFS, fleet and ports.',
    photo: 'photos/logistics-port.jpg',
    seoTitle: 'Logistics & supply chain software: ERP, WMS, TMS, fleet and ports',
    description: 'Codea software for freight forwarders, NVOCCs, customs brokers, CFS operators, warehouses, transport companies, fleets and ports: Codea FR8, iFleet, PMIS and Quiq SCM.',
    title: 'Software for logistics and supply chain businesses',
    lead: 'Logistics is where Codea started. Codea FR8 runs forwarding, warehousing, transport, CFS and accounting in one system, with products for fleets, ports and supply chain planning alongside it.',
    topic: 'fr8',
    primary: 'Request an FR8 demo',
    screen: fr8Modules[0].hero,
    needs: [
      { icon: 'layers', title: 'One system, not ten', text: 'Bookings, documents, warehouse, transport and billing in one place, so nothing is typed twice.' },
      { icon: 'map-pin', title: 'Visibility for customers', text: 'Customers track their own cargo online instead of calling your team.' },
      { icon: 'file-check', title: 'Compliance built in', text: 'Customs filings and bonded cargo handled in the same workflow as the shipment.' },
      { icon: 'receipt', title: 'Billing that doesn’t leak', text: 'Every charge captured from the operation and invoiced on time.' },
    ],
    products: [
      {
        name: 'Codea FR8',
        tagline: 'The logistics ERP',
        text: 'Air and sea freight, customs, warehousing, transport, container freight stations and foreign trade zones, with accounting and a cargo tracking website, in one cloud or self-hosted system.',
        modules: [{ title: '', items: ['Freight forwarding', 'Customs clearance', 'Warehouse management', 'Transport & dispatch', 'Container freight station', 'Foreign trade zones', 'Cargo tracking website', 'Accounting & billing'] }],
        href: '/solutions/logistics-erp/',
        cta: 'Explore Codea FR8',
      },
      {
        name: 'Codea iFleet',
        tagline: 'Fleet management',
        text: 'Manage and maintain 10 or 10,000 vehicles and assets from anywhere: documents and renewals, assignments, maintenance, parts, fuel and costs, with a full history for every asset.',
        modules: [{ title: '', items: ['Vehicle records & renewals', 'Asset assignment', 'Preventive maintenance', 'Parts inventory', 'Fuel & expenses', 'Utilization'] }],
        href: '/solutions/fleet-management-software/',
        cta: 'See Codea iFleet',
      },
      {
        name: 'Codea PMIS',
        tagline: 'Port management',
        text: 'A port management information system that replaces manual, paper-based port processes.',
        modules: [],
        href: '/solutions/port-management-system/',
        cta: 'See Codea PMIS',
      },
      {
        name: 'Codea Quiq SCM',
        tagline: 'Supply chain management',
        text: 'Demand and resource planning, inventory and delivery for direct materials, with total demand visibility and accounts kept in sync.',
        modules: [{ title: '', items: ['Demand planning', 'Resource planning', 'Inventory', 'Delivery tracking', 'Credit control'] }],
        href: '/solutions/supply-chain-management-software/',
        cta: 'See Quiq SCM',
      },
    ],
    services: [svc.mobile, svc.custom, svc.security],
    caseIndustry: ['logistics'],
    faq: [
      { q: 'Who is Codea FR8 for?', a: 'Freight forwarders, NVOCCs, customs brokers, container freight stations, warehouses, transport companies and courier businesses. Each uses the modules it needs, in one system.' },
      { q: 'Can we run Codea FR8 on our own servers?', a: 'Yes. Codea FR8 runs in Codea’s cloud or on your own servers.' },
      { q: 'Do you build custom logistics apps too?', a: 'Yes. For example, Codea built Turud, an on-demand delivery app for WGA Logistics in Doha that compares carriers’ prices, delivery times and ratings.' },
    ],
  },

  /* -------------------------------------------------------------- manufacturing */
  {
    slug: 'manufacturing',
    name: 'Manufacturing & distribution',
    short: 'Manufacturing',
    icon: 'factory',
    card: 'Production, purchase, inventory and multi-branch distribution.',
    photo: 'photos/manufacturing-plant.jpg',
    seoTitle: 'ERP for manufacturing and distribution: Codea Quarto ERP',
    description: 'Codea Quarto ERP for small and medium manufacturers and distributors with multiple branches or warehouses: production, purchase, inventory, sales, accounting, payroll, CRM and offline sync. Plus Codea Oxive for ready-mix plants.',
    title: 'ERP for manufacturers and distributors',
    lead: 'Codea Quarto ERP runs production, purchasing, inventory, sales and accounts for small and medium manufacturers and distributors with several branches or warehouses. It has supported businesses in India, the Middle East and Africa for nearly two decades.',
    topic: 'products',
    primary: 'Book a Quarto ERP demo',
    screen: {
      url: 'Quarto ERP · branches',
      title: 'Branch summary',
      meta: 'Today · all branches',
      kpis: [
        { label: 'Sales today', value: '₹18.4L', note: '+6% vs last week' },
        { label: 'Purchase orders', value: '27', note: '5 awaiting GRN' },
        { label: 'Stock alerts', value: '9', note: 'Below reorder level', down: true },
      ],
      head: ['Branch', 'Sales', 'Receivables', 'Sync'],
      rows: [
        ['Kochi HO', '₹7.2L', '₹21.6L', 'ok:Synced'],
        ['Coimbatore', '₹4.9L', '₹12.3L', 'ok:Synced'],
        ['Calicut warehouse', '₹3.1L', '₹8.8L', 'warn:Offline · queued'],
        ['Madurai', '₹3.2L', '₹6.4L', 'ok:Synced'],
      ],
    },
    needs: [
      { icon: 'git-branch', title: 'Many branches, one view', text: 'Branch-wise and consolidated sales, stock, cash and accounts.' },
      { icon: 'wifi-off', title: 'Work without the internet', text: 'Keep billing and recording when the connection drops, then sync.' },
      { icon: 'settings-2', title: 'Fits your process', text: 'Workflows, documents, reports and user rights set up by configuration, not custom code.' },
      { icon: 'wallet', title: 'Affordable to run', text: 'Quick to implement and cost-effective to own.' },
    ],
    products: [
      {
        name: 'Codea Quarto ERP',
        tagline: 'ERP for manufacturing, distribution, retail and services',
        text: 'A complete ERP for small and medium businesses, available as a web app, a Windows desktop app and an Android app on a cloud server. Its strength is flexibility: workflows, document designs, reports and user rights are configured rather than coded.',
        modules: [
          { title: 'Operations', items: ['Purchase & goods receipt', 'Production & bill of materials', 'Inventory & stock transfers', 'Sales & billing', 'Import & export', 'Distribution'] },
          { title: 'Finance & people', items: ['Financial accounting', 'GST accounting', 'Payroll & attendance', 'Biometric attendance'] },
          { title: 'Customers & documents', items: ['CRM (QCRM)', 'E-commerce', 'Document management (QDMS)', 'Retail POS (optional)'] },
          { title: 'Control', items: ['Head office & branch management', 'Offline sync (Quarto Sync)', 'Configurable reports', 'Barcode, scales & POS hardware'] },
        ],
        facts: ['Web, Windows desktop and Android', 'India, Middle East and Africa for nearly two decades', 'Best for SMEs with several branches or warehouses'],
      },
      {
        name: 'Codea Oxive',
        tagline: 'ERP for ready-mix concrete',
        text: 'A cloud or standalone ERP built for ready-mix plants, managing several locations and plants from raw materials to dispatch.',
        modules: [{ title: '', items: ['Raw materials', 'Production', 'Quality control', 'Sales & CRM', 'Dispatch & GPS tracking', 'Plant, vehicles & machinery', 'Accounts & assets', 'HR & payroll', 'Costing & budgets', 'MIS & reports'] }],
      },
      {
        name: 'Codea Quiq SCM',
        tagline: 'Supply chain management',
        text: 'Demand and resource planning for direct materials, with one demand stream from forecasts and sales orders.',
        modules: [],
        href: '/solutions/supply-chain-management-software/',
        cta: 'See Quiq SCM',
      },
    ],
    services: [svc.custom, svc.cloud, svc.modern],
    caseIndustry: ['energy', 'distribution'],
    faq: [
      { q: 'Who is Quarto ERP for?', a: 'Small and medium manufacturers and distributors, especially those with several branches or warehouses. It also suits retail and service companies.' },
      { q: 'Does Quarto ERP work when the internet is down?', a: 'Yes. Quarto Sync lets branches keep working when the connection is lost and synchronizes with the cloud server when it returns.' },
      { q: 'Which devices does it run on?', a: 'It runs as a web app in the browser, as Windows desktop software and as an Android app.' },
      { q: 'Can it handle GST?', a: 'Yes. Purchase and sales GST accounting and GST registers are built in.' },
    ],
  },

  /* --------------------------------------------------------------------- retail */
  {
    slug: 'retail',
    name: 'Retail',
    short: 'Retail',
    icon: 'shopping-bag',
    card: 'Multi-store POS, loyalty, payments and stocktake.',
    photo: 'photos/retail-store.jpg',
    seoTitle: 'Retail software: POS, loyalty and retail ERP',
    description: 'Codea retail software for supermarkets, chains, franchises and online stores: Codea Quiq Retail cloud POS with loyalty, integrated payments, inventory, WMS and stocktake, plus retail ERP and e-commerce.',
    title: 'Retail software for stores, chains and franchises',
    lead: 'From a single shop to a retail chain or franchise, Codea’s retail software runs the store, the stock and the customer relationship, and turns your data into decisions.',
    topic: 'products',
    primary: 'Book a retail demo',
    screen: {
      url: 'Quiq Retail · stores',
      title: 'Store performance',
      meta: 'Today',
      kpis: [
        { label: 'Sales', value: '$48,210', note: '+9% vs last Sat' },
        { label: 'Transactions', value: '1,842', note: 'Avg basket $26' },
        { label: 'Loyalty sales', value: '41%', note: 'Of revenue' },
      ],
      head: ['Store', 'Sales', 'Basket', 'Stock'],
      rows: [
        ['Downtown', '$16,940', '$31.20', 'ok:Healthy'],
        ['Riverside mall', '$13,415', '$24.10', 'warn:6 low items'],
        ['Airport kiosk', '$6,880', '$18.70', 'ok:Healthy'],
        ['Online', '$10,975', '$42.60', 'info:Stocktake due'],
      ],
    },
    needs: [
      { icon: 'store', title: 'Every store in one system', text: 'Multi-store, chain and franchise operations from one platform.' },
      { icon: 'heart', title: 'Loyal customers', text: 'Know your best customers and give them reasons to come back.' },
      { icon: 'boxes', title: 'Stock you can trust', text: 'Inventory, warehouse and stocktake in step with every sale.' },
      { icon: 'bar-chart-3', title: 'Decisions from data', text: 'Analytics that show what sells, where and to whom.' },
    ],
    products: [
      {
        name: 'Codea Quiq Retail',
        tagline: 'Multi-store, retail chain and franchise POS',
        text: 'A cloud point-of-sale platform for supermarkets, high-street shops, e-commerce stores and service businesses, with everything a growing retailer needs around it.',
        modules: [{ title: '', items: ['Cloud POS', 'Loyalty', 'Integrated payments', 'Inventory', 'Warehouse management', 'Stocktake', 'Integrations'] }],
      },
      {
        name: 'Codea Quarto ERP',
        tagline: 'Retail ERP',
        text: 'For retailers that also buy, hold and distribute stock across branches: purchase, inventory, sales, accounting and an optional retail POS module, with a built-in online store.',
        modules: [{ title: '', items: ['Purchase', 'Inventory', 'Sales & billing', 'Accounting', 'Retail POS', 'E-commerce', 'Loyalty'] }],
        href: '/industries/manufacturing/',
        cta: 'See Quarto ERP',
      },
    ],
    services: [
      { icon: 'shopping-cart', title: 'E-commerce', text: 'Online stores and B2B ordering connected to your ERP, as we built for HyGreen.', href: '/case-studies/hygreen/' },
      svc.ai,
      svc.mobile,
    ],
    caseIndustry: ['distribution', 'hospitality'],
    faq: [
      { q: 'Which retailers is Quiq Retail for?', a: 'Retailers of every size: supermarkets, brick-and-mortar shops, e-commerce stores, service businesses, retail chains and franchises.' },
      { q: 'Which retail sectors do you work with?', a: 'Our retail solutions can be tailored to grocery, luxury, apparel, restaurants, and travel and leisure.' },
      { q: 'Can the POS take card payments?', a: 'Yes. Quiq Retail includes integrated payments, alongside loyalty, inventory and stocktake.' },
    ],
  },

  /* ---------------------------------------------------------------- hospitality */
  {
    slug: 'hospitality',
    name: 'Hospitality',
    short: 'Hospitality',
    icon: 'hotel',
    card: 'Restaurant POS, lodging management and reservations.',
    photo: 'photos/hospitality.jpg',
    seoTitle: 'Hospitality software: hotel, restaurant POS and lodging management',
    description: 'Codea hospitality software for hotels, resorts, casinos, restaurants and food service: point of sale, lodging management, commission-free online booking, inventory and procurement, and restaurant management.',
    title: 'Hospitality software for hotels, restaurants and food service',
    lead: 'Guests expect a smooth experience from booking to checkout. Codea’s hospitality suite covers point of sale, lodging, reservations, inventory and procurement, so every department works from the same system.',
    topic: 'products',
    primary: 'Book a hospitality demo',
    screen: {
      url: 'Codea LMS · front desk',
      title: 'Front desk',
      meta: 'Today',
      kpis: [
        { label: 'Occupancy', value: '86%', note: '172 of 200 rooms' },
        { label: 'Arrivals', value: '48', note: '12 checked in' },
        { label: 'Direct bookings', value: '38%', note: 'Commission-free' },
      ],
      head: ['Booking', 'Room type', 'Channel', 'Status'],
      rows: [
        ['BK-20418', 'Deluxe king', 'MyGuest Book', 'ok:Checked in'],
        ['BK-20422', 'Twin', 'Travel agent', 'info:Arriving 14:00'],
        ['BK-20425', 'Suite', 'MyGuest Book', 'info:Arriving 16:30'],
        ['BK-20431', 'Deluxe king', 'Walk-in', 'warn:Room not ready'],
      ],
    },
    needs: [
      { icon: 'smile', title: 'A smooth guest journey', text: 'Personal, preferred service from booking to checkout.' },
      { icon: 'calendar-check', title: 'More direct bookings', text: 'A commission-free online booking engine of your own.' },
      { icon: 'utensils', title: 'Profitable food and beverage', text: 'Point of sale, inventory and procurement that keep costs under control.' },
      { icon: 'building', title: 'One property or many', text: 'From a single hotel to an enterprise chain or high-traffic casino.' },
    ],
    products: [
      {
        name: 'Codea POS',
        tagline: 'Hospitality point of sale',
        text: 'Enterprise-class point of sale for food and beverage in resorts, hotels, casinos, restaurants and food service counters. Works on mobile and tablet, in the cloud or on-premise.',
        modules: [],
      },
      {
        name: 'Codea Lodging Management System',
        tagline: 'Hotel and lodging management',
        text: 'Runs the day-to-day of a single property, an enterprise chain or a high-traffic hotel and casino, and helps open new revenue channels. Available as a mobile solution.',
        modules: [],
      },
      {
        name: 'MyGuest Book',
        tagline: 'Online room booking',
        text: 'An easy reservation system that gives guests a fast, commission-free way to book direct, with clear instructions and quick tracking.',
        modules: [],
      },
      {
        name: 'Inventory & procurement',
        generic: true,
        tagline: 'For hotels, casinos, resorts, restaurants and campuses',
        text: 'Manages food service and supply inventory and purchasing to cut food and labour costs, shorten procurement cycles, reduce stock-outs and improve delivery times.',
        modules: [],
      },
      {
        name: 'Restaurant management',
        generic: true,
        tagline: 'For restaurant chains and operators',
        text: 'Reduces guest wait times, speeds up food delivery and streamlines operations.',
        modules: [{ title: '', items: ['Reservations', 'Point of sale', 'Payment gateway', 'Insights & analytics', 'Chat desk'] }],
      },
    ],
    services: [svc.modern, svc.cloud, svc.mobile],
    caseIndustry: ['hospitality'],
    faq: [
      { q: 'Can the POS run in the cloud?', a: 'Yes. Codea’s hospitality POS can be deployed in the cloud or installed on-premise, and runs on mobile and tablet devices.' },
      { q: 'Is it suitable for a hotel chain?', a: 'Yes. The Lodging Management System handles anything from a single property to an enterprise chain or a high-traffic hotel and casino.' },
      { q: 'Do you build custom hospitality software?', a: 'Yes. For example, we built a cloud contract catering system for a multinational hospitality company, and modernized Triune’s restaurant operations platform.' },
    ],
  },

  /* ----------------------------------------------------------------- healthcare */
  {
    slug: 'healthcare',
    name: 'Healthcare',
    short: 'Healthcare',
    icon: 'stethoscope',
    card: 'Clinic workflows, appointments, labs and billing.',
    photo: 'photos/healthcare.jpg',
    seoTitle: 'Clinic management software: Codea Treat and Quiq Pharma',
    description: 'Codea Treat clinic management software with smart token appointments, digital prescriptions, lab, pharmacy, video consultation and a patient app. Plus Codea Quiq Pharma for pharmacies, clinics and small hospitals.',
    title: 'Clinic and pharmacy management software',
    lead: 'Codea Treat takes a clinic paperless, from appointments and smart tokens to prescriptions, lab, pharmacy and billing, with an app that keeps patients informed. Codea Quiq Pharma runs pharmacies, clinics and small hospitals.',
    topic: 'products',
    primary: 'Book a Codea Treat demo',
    screen: {
      url: 'Codea Treat · appointments',
      title: 'Today’s appointments',
      meta: 'General medicine · Dental',
      kpis: [
        { label: 'Appointments', value: '64', note: '41 online' },
        { label: 'Waiting now', value: '7', note: 'Avg 9 min' },
        { label: 'Lab reports', value: '18', note: 'Sent to app' },
      ],
      head: ['Token', 'Department', 'Time', 'Status'],
      rows: [
        ['T-14', 'General medicine', '10:20', 'ok:Consulting'],
        ['T-15', 'General medicine', '10:30', 'info:Next'],
        ['D-06', 'Dental', '10:35', 'info:Waiting'],
        ['V-03', 'Video consultation', '10:45', 'gray:Scheduled'],
      ],
    },
    needs: [
      { icon: 'file-x', title: 'Less paperwork', text: 'A paperless clinic with fewer manual errors and lower running costs.' },
      { icon: 'clock', title: 'Shorter queues', text: 'Smart tokens and live updates, so patients arrive when the doctor is ready.' },
      { icon: 'link', title: 'Connected departments', text: 'Prescriptions flow straight to the lab, pharmacy and billing.' },
      { icon: 'lock', title: 'Patient data kept safe', text: 'Secure records that patients can see in their own app.' },
    ],
    products: [
      {
        name: 'Codea Treat',
        tagline: 'Cloud clinic management',
        text: 'Integrated, plug-and-play clinic software that works like a compact hospital management system, for allopathy, dental, Ayurveda and homeopathy clinics.',
        modules: [
          { title: 'Front desk', items: ['Clinic & facility setup', 'Patient registration', 'Appointments & smart tokens', 'SMS & email updates'] },
          { title: 'Clinical', items: ['Consultation & digital prescriptions', 'Laboratory', 'Pharmacy', 'Video consultation'] },
          { title: 'Back office', items: ['Inventory', 'Supplier management', 'Billing & payments', 'MIS reports & dashboard'] },
          { title: 'For patients', items: ['Smart Consult app: book, track token, reports, bills'] },
        ],
        facts: ['Cloud-based', 'Allopathy, dental, Ayurveda and homeopathy', 'Patient app included'],
      },
      {
        name: 'Codea Quiq Pharma',
        tagline: 'Pharmacy and clinic management',
        text: 'For a single pharmacy, a chain of pharmacies, clinics and small hospitals, with head-office purchasing and location-wise and combined reporting.',
        modules: [{ title: '', items: ['Pharmacy sales & returns', 'Head-office purchasing', 'Barcode & QR by batch', 'Lab', 'Electronic medical records', 'Accounting', 'Reports & dashboards'] }],
        href: '/solutions/pharmacy-management-software/',
        cta: 'See Quiq Pharma',
      },
    ],
    services: [
      { icon: 'shield-check', title: 'HIPAA compliance', text: 'Readiness, gap analysis and controls for protecting patient data.', href: '/services/cybersecurity/compliance/' },
      svc.mobile,
      svc.custom,
    ],
    // The Smart Consult patient app, from the old Codea Treat page (its five-step "Codea SMART CONSULT App" strip)
    journey: {
      id: 'patient-app',
      app: 'Smart Consult',
      eyebrow: 'Codea Smart Consult',
      title: 'The patient app, from booking to video consultation',
      lead: 'No more calling clinics, standing in long queues or waiting rooms. With Codea Treat’s Smart Consult app, patients book, follow their token live, and get prescriptions, reports and bills on their phone.',
      steps: [
        { id: 'book', icon: 'calendar-plus', label: 'Book or cancel',
          title: 'Book and cancel appointments for the whole family',
          text: 'Patients find the right clinic, see its doctors, their experience and availability, and book, schedule or cancel appointments for themselves and their family. No double bookings, online or at the desk.',
          screen: { title: 'Book an appointment', sub: 'City Clinic · General medicine', items: [
            { k: 'Dr. A. Menon', v: '10:30', chip: { tone: 'ok', text: 'Available' } },
            { k: 'Dr. S. Rao', v: '11:15', chip: { tone: 'ok', text: 'Available' } },
            { k: 'Dr. K. Iyer', v: '12:00', chip: { tone: 'gray', text: 'Full' } },
            { k: 'Booking for', v: 'Anna (daughter)' } ], cta: 'Book the 10:30 slot' } },
        { id: 'token', icon: 'bell-ring', label: 'Live token alerts',
          title: 'A smart token, and its progress live',
          text: 'Patients get a token number and an estimated time to be at the clinic, then follow the token’s progress on their phone, so they arrive when the doctor is ready. Next-visit reminders and alerts, such as a doctor on leave, arrive the same way.',
          screen: { title: 'Your token', sub: 'Dr. A. Menon · today', big: { value: 'T-15', label: 'Now serving T-12 · be at the clinic by 10:42', progress: 0.72 }, items: [
            { k: 'Estimated time', v: '10:42' },
            { k: 'Next visit', v: '18 Dec' },
            { k: 'Reminders', chip: { tone: 'info', text: 'On' } } ] } },
        { id: 'records', icon: 'file-text', label: 'Prescriptions & reports',
          title: 'Prescriptions and lab reports on the phone',
          text: 'The doctor’s digitally signed prescription, with diagnosis, medicines, dosage and the next consultation date, reaches the patient’s app. Lab reports follow as soon as the lab finalises them. No paper to lose.',
          screen: { title: 'My records', sub: 'Anna · 2 new', items: [
            { k: 'Prescription · Dr. A. Menon', v: 'Today', chip: { tone: 'ok', text: 'New' } },
            { k: 'Lab report · Blood count', v: 'Today', chip: { tone: 'ok', text: 'Ready' } },
            { k: 'Prescription · Dr. S. Rao', v: '12 Nov' },
            { k: 'Lab report · HbA1c', v: '12 Nov' } ] } },
        { id: 'pay', icon: 'credit-card', label: 'Bills & payments',
          title: 'Every bill in one place, paid securely online',
          text: 'Registration and consultation fees, lab and pharmacy bills appear in the app and can be paid securely online, or at the clinic’s billing desk. Medicines are ready to collect once paid, so queues stay short.',
          screen: { title: 'Bills', sub: 'Visit · today', items: [
            { k: 'Consultation', v: '₹400' },
            { k: 'Lab tests', v: '₹650' },
            { k: 'Pharmacy', v: '₹312' },
            { k: 'Total', v: '₹1,362' } ], cta: 'Pay ₹1,362 securely' } },
        { id: 'video', icon: 'video', label: 'Video consultation',
          title: 'See a specialist from anywhere',
          text: 'Managed video consultations use the same token system, with scheduled slots and advance online payment. The e-prescription reaches the patient and the clinic’s pharmacy, which can deliver the medicines home.',
          screen: { title: 'Video consultation', sub: 'Token V-03 · 6:30 pm', video: { initials: 'AM', caption: 'Dr. A. Menon' }, items: [
            { k: 'Payment', chip: { tone: 'ok', text: 'Paid online' } },
            { k: 'Prescription', v: 'To pharmacy' } ] } },
      ],
    },
    faq: [
      { q: 'Which clinics is Codea Treat for?', a: 'Allopathy, dental, Ayurveda and homeopathy clinics. It offers almost everything a hospital management system does, sized for a clinic.' },
      { q: 'Can patients book and see reports on their phone?', a: 'Yes. With the Smart Consult app patients book and cancel appointments, follow their token live, get next-visit reminders, and see prescriptions, lab reports and bills.' },
      { q: 'Does it support video consultations?', a: 'Yes. Video consultations use the token system with scheduled slots and advance online payment, and e-prescriptions go to the clinic pharmacy for home delivery if the patient wants.' },
      { q: 'What about a pharmacy chain?', a: 'Codea Quiq Pharma is built for single pharmacies, pharmacy chains, clinics and small hospitals, with central purchasing and combined reporting.' },
    ],
  },

  /* ------------------------------------------------------------ financial services */
  {
    slug: 'financial-services',
    name: 'Financial services',
    short: 'Financial services',
    icon: 'landmark',
    card: 'Insurance, eWallet and audit management.',
    photo: 'photos/finance-coins.jpg',
    seoTitle: 'Financial services software: COFIS and Smart Audit',
    description: 'Codea software for banks, insurers, NBFCs and fintechs: the COFIS suite for insurance and eWallets, Smart Audit for audit management, and cybersecurity compliance for RBI, PCI DSS and SOC 2.',
    title: 'Software for banks, insurers and fintechs',
    lead: 'COFIS, Codea’s fintech suite, covers insurance, eWallets and audit management. Our security team helps financial institutions stay secure and compliant.',
    topic: 'products',
    primary: 'Talk to us about COFIS',
    screen: {
      url: 'Smart Audit · audit plan',
      title: 'Audit plan',
      meta: 'This year',
      kpis: [
        { label: 'Audits planned', value: '36', note: '22 completed' },
        { label: 'Open findings', value: '14', note: '3 overdue', down: true },
        { label: 'CAPA closed', value: '58', note: 'This year' },
      ],
      head: ['Audit', 'Type', 'Findings', 'Status'],
      rows: [
        ['Branch operations Q3', 'Process', '4', 'info:Responses due'],
        ['IT access review', 'Compliance', '2', 'warn:Overdue'],
        ['Loan documentation', 'Internal', '6', 'ok:Closed'],
        ['Vendor payments', 'Financial', '0', 'gray:Scheduled'],
      ],
    },
    needs: [
      { icon: 'shield', title: 'Security and compliance', text: 'Regulators and customers expect strong controls, and proof of them.' },
      { icon: 'clipboard-list', title: 'Audits without the hassle', text: 'Plan, run and close audits on one platform instead of spreadsheets.' },
      { icon: 'wallet', title: 'Digital products', text: 'Wallets and digital services that customers trust.' },
    ],
    products: [
      {
        name: 'COFIS',
        tagline: 'Codea fintech software suite',
        text: 'A suite for financial institutions covering insurance, eWallets and audit management.',
        modules: [{ title: '', items: ['Insurance', 'eWallet', 'Audit management'] }],
      },
      {
        name: 'Smart Audit',
        tagline: 'Audit management system',
        text: 'Takes the hassle out of auditing by bringing every step onto one secure, modular platform, supporting a risk-based approach.',
        modules: [{ title: '', items: ['Plan & schedule', 'Define & build checklists', 'Conduct & document', 'Resolve findings', 'Review & follow-up', 'Corrective & preventive action (CAPA)', 'Reports & dashboards'] }],
        facts: ['Process, financial, compliance, safety, product and system audits', 'Internal and external audits', 'Cloud-based'],
      },
    ],
    // Smart Audit's audit cycle, from the old Smart Safe case study page (case-study-smart-safe.php)
    journey: {
      id: 'audit-cycle',
      app: 'Smart Audit',
      device: 'browser',
      eyebrow: 'Smart Audit',
      title: 'Every step of an audit, on one platform',
      lead: 'Smart Audit takes the hassle out of traditional audit management. Planning, checklists, fieldwork, findings, corrective actions and reports are digital, on one secure, modular platform that supports a risk-based approach.',
      steps: [
        { id: 'plan', icon: 'calendar-range', label: 'Plan & schedule',
          title: 'Plan and schedule the year’s audits',
          text: 'Keep track of your auditors and their qualifications, plan the year’s audits and allocate them. Checklists go out automatically as each audit falls due.',
          window: { url: 'Smart Audit · audit plan', title: 'Audit plan', meta: '2026', head: ['Audit', 'Auditor', 'Due', 'Status'], rows: [
            ['Branch operations Q4', 'R. Nair', '12 Dec', 'info:Checklist sent'], ['IT access review', 'S. Kumar', '18 Dec', 'gray:Scheduled'],
            ['Vendor payments', 'A. Thomas', '09 Jan', 'gray:Scheduled'], ['Loan documentation', 'R. Nair', '28 Nov', 'ok:Completed'] ] } },
        { id: 'define', icon: 'list-checks', label: 'Define & build',
          title: 'Checklists that fit each audit',
          text: 'No two audits are alike. Build checklists that suit the audit and the organisation: process, financial, manufacturing, product, safety, system and compliance audits, internal or external.',
          window: { url: 'Smart Audit · checklist builder', title: 'Branch operations checklist', meta: '24 items', head: ['Item', 'Section', 'Weight', 'Type'], rows: [
            ['Cash vault dual control', 'Cash', 'High', 'info:Yes / No'], ['KYC files complete', 'Accounts', 'High', 'info:Sample 20'],
            ['Daily balancing signed', 'Operations', 'Medium', 'info:Yes / No'], ['Fire safety drill logged', 'Safety', 'Low', 'info:Evidence'] ] } },
        { id: 'conduct', icon: 'clipboard-pen', label: 'Conduct & document',
          title: 'One shared space for the audit team',
          text: 'Enter results directly, or import results gathered offline. Auditors record observations, findings and corrective actions in one place, so nothing is duplicated.',
          window: { url: 'Smart Audit · fieldwork', title: 'Branch operations Q4', meta: '18 of 24 done', kpis: [
            { label: 'Completed', value: '18', note: 'of 24 items' }, { label: 'Observations', value: '6', note: '2 auditors' }, { label: 'Findings', value: '3', note: 'to raise', down: true } ],
            head: ['Item', 'Result', 'Auditor', 'Status'], rows: [
            ['Cash vault dual control', 'Compliant', 'R. Nair', 'ok:Done'], ['KYC files complete', '3 of 20 missing', 'S. Kumar', 'warn:Finding'], ['Daily balancing signed', 'Compliant', 'R. Nair', 'ok:Done'] ] } },
        { id: 'resolve', icon: 'user-check', label: 'Resolve findings',
          title: 'Findings assigned and tracked to closure',
          text: 'Findings are assigned to the right people automatically, with email notifications. Everyone knows what they own, and every action item is tracked until it is complete.',
          window: { url: 'Smart Audit · findings', title: 'Open findings', meta: 'Branch operations Q4', head: ['Finding', 'Owner', 'Due', 'Status'], rows: [
            ['F-112 · KYC files incomplete', 'Branch manager', '20 Dec', 'info:Responding'], ['F-113 · Key register not signed', 'Operations', '15 Dec', 'warn:Due soon'],
            ['F-109 · Backup test overdue', 'IT', '30 Nov', 'ok:Resolved'] ] } },
        { id: 'review', icon: 'search-check', label: 'Review & follow-up',
          title: 'Review responses and spot trends',
          text: 'Auditors are notified to review each response. Charts and reports show compliance status over time, so recurring issues stand out.',
          window: { url: 'Smart Audit · review', title: 'Compliance trend', meta: 'Last 4 quarters', kpis: [
            { label: 'Compliance', value: '94%', note: '+3 pts' }, { label: 'Repeat findings', value: '2', note: 'down from 5' }, { label: 'To review', value: '4', note: 'responses' } ],
            head: ['Area', 'Q1', 'Q4', 'Trend'], rows: [
            ['Cash handling', '89%', '97%', 'ok:Improving'], ['KYC', '92%', '85%', 'warn:Worse'], ['IT controls', '90%', '95%', 'ok:Improving'] ] } },
        { id: 'capa', icon: 'shield-alert', label: 'Corrective actions',
          title: 'Corrective and preventive action, built in',
          text: 'When a finding needs it, a corrective and preventive action (CAPA) process starts automatically, with clear oversight of activities, performance and trends.',
          window: { url: 'Smart Audit · CAPA', title: 'Corrective & preventive actions', meta: 'Open', head: ['CAPA', 'Root cause', 'Action', 'Status'], rows: [
            ['CAPA-41', 'No KYC checklist', 'Add checklist to onboarding', 'info:In progress'], ['CAPA-42', 'Training gap', 'Refresher for branch staff', 'gray:Planned'],
            ['CAPA-38', 'Manual backups', 'Automate nightly backup', 'ok:Verified'] ] } },
        { id: 'report', icon: 'chart-pie', label: 'Final reports',
          title: 'Reports and a dashboard to share',
          text: 'Generate audit reports, and see progress and results on a customisable dashboard. The visual format makes results easy to share with managers and stakeholders, and brings audit trends to life.',
          window: { url: 'Smart Audit · dashboard', title: 'Audit dashboard', meta: '2026', kpis: [
            { label: 'Audits completed', value: '31', note: 'of 36' }, { label: 'Findings closed', value: '88%', note: '+6 pts' }, { label: 'CAPA closed', value: '58', note: 'this year' } ],
            head: ['Audit type', 'Audits', 'Findings', 'Status'], rows: [
            ['Process', '12', '9', 'ok:On track'], ['Compliance', '8', '11', 'warn:Watch'], ['Financial', '11', '4', 'ok:On track'] ] } },
      ],
    },
    services: [
      { icon: 'clipboard-check', title: 'RBI, PCI DSS and SOC 2', text: 'Compliance readiness, controls and audit support for financial institutions.', href: '/services/cybersecurity/compliance/' },
      { icon: 'bug', title: 'Penetration testing', text: 'Test banking apps, APIs and payment flows the way attackers would.', href: '/services/cybersecurity/vapt/' },
      { icon: 'radar', title: 'Managed SOC', text: '24/7 monitoring and response for systems that never sleep.', href: '/services/cybersecurity/soc/' },
    ],
  },
];

export const industryBySlug = (slug: string) => {
  const p = industryPages.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown industry: ${slug}`);
  return p;
};
