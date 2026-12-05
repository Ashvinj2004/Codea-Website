/**
 * Case studies: /case-studies/ and /case-studies/<slug>/.
 * Facts come from the old site's case study pages (case-study-nova, -ksppl, -logistics-enterprise, -hygreen,
 * -restaurant-industry, -hospitality-industry, -mobile-operations, -travel-solutions, -ai). Clients the old site
 * left unnamed stay unnamed. TODO_CONFIRM: real results figures (none of the old pages had numbers we can verify).
 */
import type { ImageMetadata } from 'astro';
import { img } from './site';

export const industries = {
  logistics: 'Logistics',
  energy: 'Oil & gas',
  distribution: 'Distribution',
  hospitality: 'Hospitality & restaurants',
  industrial: 'Industrial automation',
  travel: 'Travel',
  education: 'Education',
} as const;

export const serviceLabels = {
  fr8: 'Codea FR8',
  erp: 'ERP',
  product: 'Product development',
  mobile: 'Mobile apps',
  ecommerce: 'E-commerce',
  modernization: 'Modernization',
  cloud: 'Cloud',
  ai: 'AI',
} as const;

export type Industry = keyof typeof industries;
export type ServiceKey = keyof typeof serviceLabels;

export type Case = {
  slug: string;
  client: string;
  named: boolean;
  industry: Industry;
  services: ServiceKey[];
  title: string;
  /** Short line for cards. */
  text: string;
  /** Tag shown on cards elsewhere on the site. */
  tag: string;
  img: ImageMetadata;
  facts: { location?: string; period?: string; team?: string };
  about: string;
  challenge: { text: string; points: string[] };
  solution: { text: string; points: string[] };
  results: { text?: string; points: string[] };
  features: string[];
  tech: string[];
  related?: { label: string; href: string }[];
  /** Optional picture for "What we built": a solution architecture diagram, or a real app screenshot. */
  figure?: { kind: 'architecture'; d: Architecture } | { kind: 'shot'; src: string; alt: string; caption: string };
  /** Contact topic for "start a similar project". */
  topic: 'fr8' | 'software' | 'products';
  description: string;
};

/** A solution architecture (components/cases/ArchitectureDiagram.astro): client apps and on-premise systems
 *  connected to a cloud platform made of service layers, with a tool attached on top. */
export type Architecture = {
  platform: string;
  layers: string[];
  top: { icon: string; label: string };
  clients: { icon: string; label: string }[];
  onprem: { icon: string; label: string }[];
  link: string;
  caption: string;
};

const banner = (f: string) => img(`case-studies/banners/${f}.jpg`);

export const cases: Case[] = [
  {
    slug: 'nova-cfs',
    client: 'Nova Container Freight Station',
    named: true,
    industry: 'logistics',
    services: ['fr8'],
    tag: 'Logistics · Codea FR8',
    title: 'One platform for Nova Container Freight Station',
    text: 'Air and sea freight, transport, warehouse, foreign trade zone and CFS operations run on Codea FR8.',
    description: 'How Nova Container Freight Station in Carson, California runs air and sea freight, transport, warehouse, foreign trade zone and CFS operations on Codea FR8.',
    img: banner('nova-cfs'),
    facts: { location: 'Carson, California, USA', period: 'April 2023 – May 2025' },
    about: 'Founded in 1969, Nova CFS has grown from a small freight service into a leading provider of ocean and air container freight services. It specializes in export loading, harbor drayage, inland distribution and overweight or over-dimensional cargo, from more than 460,000 sq ft of facilities in Carson, California. The site is close to the ports of Los Angeles and Long Beach, 17 miles from LAX, and is fully bonded, licensed, insured and C-TPAT compliant.',
    challenge: {
      text: 'Speed is Nova’s advantage, and its systems had to keep up. It needed one platform for every part of the operation, with the controls a bonded facility requires.',
      points: [
        'Faster recovery of ocean and air shipments',
        'Simpler storage, tracking and handling in the warehouse',
        'Security and compliance for every shipment',
        'Easier communication and approvals with vendors and customers',
      ],
    },
    solution: {
      text: 'Codea rolled out Codea FR8 across Nova’s operations, so every team works in the same system, from the first booking to the CFS.',
      points: [
        'Air and sea freight, transport, warehouse, foreign trade zone and container freight station operations in one system',
        'Warehouse management with real-time tracking',
        'Dashboards and daily reports for faster, better-informed decisions',
        'A vendor portal for communication and approvals',
        'Document management, secured with SSL',
        'Built on ASP.NET and SQL Server, and deployable on AWS, Azure or NxtGen',
      ],
    },
    results: {
      points: [
        'Faster container and air freight handling, with less manual work',
        'Accurate tracking and reporting across all operations',
        'Documents and records kept secure and easy to find',
        'Smoother coordination with vendors and customers',
      ],
    },
    features: ['Air & sea freight', 'Transport', 'Warehouse management', 'Foreign trade zone', 'Container freight station', 'Vendor portal', 'Document management', 'Dashboards & daily reports'],
    tech: ['ASP.NET', '.NET Core', 'Microsoft SQL Server'],
    related: [
      { label: 'Codea FR8 logistics ERP', href: '/solutions/logistics-erp/' },
      { label: 'Container freight station software', href: '/solutions/container-freight-station-software/' },
    ],
    topic: 'fr8',
  },
  {
    slug: 'ksppl',
    client: 'Kochi Salem Pipeline Pvt. Ltd.',
    named: true,
    industry: 'energy',
    services: ['erp'],
    tag: 'Oil & gas · ERP',
    title: 'Digital transformation for Kochi Salem Pipeline',
    text: 'ERP for a joint venture of Indian Oil Corporation and Bharat Petroleum.',
    description: 'How Codea built an ERP for Kochi Salem Pipeline (KSPPL), a joint venture of Indian Oil Corporation and Bharat Petroleum, covering procurement, inventory, maintenance, documents and approvals.',
    img: banner('ksppl'),
    facts: { location: 'Kerala, India', period: 'June 2024 – 2025' },
    about: 'Kochi Salem Pipeline (KSPPL) is a joint venture of Indian Oil Corporation and Bharat Petroleum. It brings together the strengths of India’s oil and energy industries to help meet the country’s rising energy needs in a way that is sustainable, reliable and affordable.',
    challenge: {
      text: 'KSPPL needed one central system to run its growing operations across departments. Manual and semi-digital processes were holding it back.',
      points: [
        'Procurement was hard to track and inventory hard to keep accurate',
        'Maintenance and renewals risked slipping',
        'Documents and approvals were slow, causing communication gaps and delays',
        'Vendors, compliance documents and emergencies needed a better way to be managed',
      ],
    },
    solution: {
      text: 'Codea designed and built an ERP that automates KSPPL’s key processes and brings them into one platform.',
      points: [
        'Purchases and procurement, for efficient sourcing and vendor management',
        'Inventory management with real-time stock tracking',
        'Maintenance and renewals tracking for assets and contracts',
        'Document management for secure storage and quick retrieval',
        'Approval workflows for transparency and accountability',
        'A vendor portal and emergency notifications',
        'Daily reports for management',
      ],
    },
    results: {
      text: 'The ERP has significantly improved KSPPL’s operational efficiency and governance.',
      points: [
        'Less manual effort in procurement, and better coordination with vendors',
        'Real-time visibility and control of materials',
        'Fewer missed renewals and less downtime',
        'Faster, more transparent decisions through digital approvals',
        'Prompt communication in critical situations',
      ],
    },
    features: ['Procurement', 'Inventory', 'Maintenance & renewals', 'Document management', 'Approvals', 'Vendor portal', 'Emergency notifications', 'Daily reports'],
    tech: ['ASP.NET MVC', 'Microsoft SQL Server'],
    topic: 'software',
  },
  {
    slug: 'wga-logistics',
    client: 'WGA Logistics',
    named: true,
    industry: 'logistics',
    services: ['product', 'mobile'],
    tag: 'Logistics · Mobile app',
    title: 'Building an on-demand logistics app for WGA Logistics',
    text: 'Turud, a Doha logistics group’s app for comparing and booking FedEx, Aramex, UPS, DHL and other carriers.',
    description: 'How Codea designed and built Turud, an on-demand logistics app for WGA Logistics in Doha that compares carriers’ prices, delivery times and ratings.',
    img: banner('wga-logistics'),
    facts: { location: 'Doha, Qatar', period: 'From 2015' },
    about: 'WGA Logistics is a disruptive leader in global logistics and transportation, headquartered in Doha. It follows an asset-light business model and sees technology and innovation as its key differentiators and growth enablers.',
    challenge: {
      text: 'WGA invests continually in its own digital products, but found its fast-paced projects hard to staff locally. In late 2015 it looked for a technology partner for its whole order and delivery process.',
      points: [
        'Expertise in data science, UX design, business analysis and R&D',
        'A partner that would contribute to design and ideas, not just write code under close supervision',
        'A team that could scale quickly with the project',
      ],
    },
    solution: {
      text: 'WGA chose Codea for the balance of cost and value, its mobile UX, data science and R&D expertise, and its culture of innovation. Codea delivered the consumer-facing and operational mobile and web apps in parallel. The result was Turud, an on-demand logistics app.',
      points: [
        'Customers enter origin, destination and parcel size to see prices from carriers including FedEx, Aramex, UPS, DHL and Blue Dart',
        'Delivery times, reviews and ratings side by side',
        'Payment, order tracking and service ratings in the app',
        'Full-cycle delivery: business analysis, product design, architecture, data science, development, QA and implementation',
        'User research and interviews during four on-site discovery visits to WGA in Doha',
      ],
    },
    results: {
      text: 'WGA valued Codea acting as a technology consultant, contributing ideas and challenging requirements rather than following the usual outsourcing model.',
      points: [
        'Consumer and operations apps delivered in parallel',
        'The team scaled to the project’s needs at short notice',
        'A way of working that matched WGA’s fast pace of innovation',
      ],
    },
    features: ['Price aggregation', 'Carrier API integration', 'Order tracking', 'Planning', 'Management reporting'],
    tech: ['Swift', 'Kotlin', 'Yii 2', 'MySQL', 'REST APIs'],
    figure: { kind: 'shot', src: 'services/app-turud.png', alt: 'The Turud app home screen with courier, automobile and shipping services', caption: 'Turud, the on-demand logistics app Codea built for WGA Logistics.' },
    related: [{ label: 'Mobile app development', href: '/services/mobile-app-development/' }],
    topic: 'software',
  },
  {
    slug: 'hygreen',
    client: 'HyGreen',
    named: true,
    industry: 'distribution',
    services: ['ecommerce'],
    tag: 'Distribution · E-commerce',
    title: 'B2B e-commerce for HyGreen',
    text: 'Self-service ordering for 2,500+ products, connected to Microsoft Dynamics AX.',
    description: 'How Codea built a B2B e-commerce site for HyGreen in Qatar, handling 2,500+ products and integrated with its Microsoft Dynamics AX ERP.',
    img: banner('hygreen'),
    facts: { location: 'Qatar', period: 'March 2016 – 2019' },
    about: 'HyGreen brings world-class infection control, healthcare and facility management products to Qatar. It is the exclusive distributor of several globally renowned brands, supplying hospitals, hotels, offices and public spaces with medical and dental supplies, infection control and eco-friendly cleaning products.',
    challenge: {
      text: 'HyGreen wanted its business customers to order for themselves, quickly, without relying on phone calls and manual order entry.',
      points: [
        'A fast B2B site where customers can browse and place orders',
        'Integration with its core ERP for order processing',
        'Capacity for large order volumes and more than 2,500 distinct products',
      ],
    },
    solution: {
      text: 'Codea built an e-commerce site on its own e-commerce platform, giving HyGreen’s customers a self-service way to order.',
      points: [
        'Order management with B2B pricing and delivery schedule rules',
        'A fast, easy-to-use site for customers and the call centre',
        'Integration with HyGreen’s Microsoft Dynamics AX ERP for processing and fulfilment',
        'A catalogue built for high volumes and a wide product range',
      ],
    },
    results: {
      points: [
        'Customers place orders directly, online',
        'High order volumes and a wide product range handled with ease',
        'Orders flow straight into the ERP for processing',
      ],
    },
    features: ['B2B ordering', 'Customer-specific pricing', 'Delivery scheduling', 'Dynamics AX integration'],
    tech: ['Microsoft Dynamics AX', 'ASP.NET Web API', 'Yii 2', 'JavaScript', 'Microsoft SQL Server'],
    topic: 'software',
  },
  {
    slug: 'triune',
    client: 'Triune',
    named: true,
    industry: 'hospitality',
    services: ['modernization', 'mobile'],
    tag: 'Restaurants · Modernization',
    title: 'Modernizing a restaurant operations platform for Triune',
    text: 'A dedicated team of 18 moving a decade-old platform to a modern architecture, releasing every two weeks.',
    description: 'How a dedicated Codea team of 18 modernized Triune’s restaurant and catering operations platform, moving it from ASP to a REST architecture with new web and mobile apps.',
    img: banner('triune'),
    facts: { period: 'February 2016 – 2019', team: '18 people' },
    about: 'Triune provides mobile and cloud tools for the restaurant, retail and hospitality industries, covering purchasing, inventory, costing, HR and point of sale. Its solutions automate production scheduling, business intelligence, shift communication, labour and inventory management for thousands of customers across five countries.',
    challenge: {
      text: 'For more than a decade, Triune had been one of the most trusted restaurant and catering platforms, used by thousands of restaurants and fast-food chains. But it was built on ASP, and it needed modernizing without slowing the business down.',
      points: [
        'Move the platform from ASP to a modern architecture',
        'Keep shipping: a release every two weeks',
        'High load and high quality expectations',
      ],
    },
    solution: {
      text: 'Codea set up a dedicated team of more than a dozen developers and four QA specialists to transform the platform, moving it from ASP to REST and Backbone.',
      points: [
        'Triune Labor for web, iOS and Android',
        'Above Store Console for web',
        'Seasoned for web, iOS and Android',
        'Purchasing, inventory, invoice processing, revenue, planning and reporting',
      ],
    },
    results: {
      points: [
        'The platform moved off legacy ASP to a modern REST architecture',
        'New web and mobile apps across the product range',
        'New features kept shipping on a two-week release cycle throughout',
      ],
    },
    features: ['Purchasing & inventory', 'Invoice processing', 'Revenue', 'Planning', 'Management reporting'],
    tech: ['Angular', 'Backbone.js', '.NET', 'WPF', 'WCF', 'Microsoft SQL Server'],
    related: [{ label: 'Application modernization', href: '/services/application-modernization/' }],
    topic: 'software',
  },
  {
    slug: 'contract-catering',
    client: 'A multinational hospitality company',
    named: false,
    industry: 'hospitality',
    services: ['erp', 'cloud'],
    tag: 'Hospitality · Cloud ERP',
    title: 'Cloud material management for a contract caterer',
    text: 'Central control of purchasing, stock and consumption across catering units worldwide.',
    description: 'How Codea built a cloud contract catering management system for a multinational hospitality company, controlling purchasing, inventory and consumption from head office.',
    img: banner('contract-catering'),
    facts: {},
    about: 'The client is a multinational hospitality company providing contract catering services to clients through catering units around the world.',
    challenge: {
      text: 'As part of its digitization program, the client needed a cloud system to manage its contract catering services and control material costs from its corporate office.',
      points: [
        'Control material costs across catering units worldwide',
        'Manage purchasing, inventory and consumption in one place',
        'Revenue, planning and reporting tailored to its business',
      ],
    },
    solution: {
      text: 'Codea built a cloud contract catering management system, using Codea Quiq, with tight controls at each step.',
      points: [
        'Indents raised by storekeepers from kitchen requirements, then converted to purchase orders',
        'Approval tracking, with approvals possible directly from email',
        'Approved purchase orders emailed to suppliers automatically',
        'Goods receipt notes matched against orders and supplier invoices',
        'Short deliveries reordered automatically, and management alerted by email when a supplier’s price changes',
        'Purchase invoices and debit notes for returns',
        'Daily consumption and wastage entries approved by the chef, costed automatically on a FIFO basis',
        'Stock transfers between stores and branches, stock adjustments and physical stock checks with variance reports',
        'A daily purchasing and inventory dashboard, with opening and closing stock calculated automatically',
        'Daily revenue entry for every point of sale, and planning that forecasts sales, raw material cost and profit',
        'Controls on back-dated and late edits, with administrator overrides',
        'A web portal and mobile app where staff at the companies it caters for order food, with loyalty benefits and several payment options',
      ],
    },
    results: {
      points: [
        'Material costs controlled from the corporate office',
        'One consistent process for every catering unit',
        'Costs and stock levels calculated automatically, with approvals tracked',
      ],
    },
    features: ['Indents', 'Purchase orders', 'Email approvals', 'Goods receipt', 'Inventory', 'Consumption', 'Revenue & planning', 'Reporting', 'Mobile ordering app'],
    tech: [],
    // the old page's solution architecture image, rebuilt
    figure: {
      kind: 'architecture',
      d: {
        platform: 'Codea Quiq cloud platform',
        layers: ['Security and encryption', 'Notification service', 'Location service', 'User management', 'Database services', 'Web services', 'Lists and forms'],
        top: { icon: 'pencil-ruler', label: 'WYSIWYG visual editor' },
        clients: [{ icon: 'smartphone', label: 'iOS app' }, { icon: 'tablet-smartphone', label: 'Android app' }, { icon: 'globe', label: 'Web app (HTML5)' }],
        onprem: [{ icon: 'server', label: 'On-premise server' }, { icon: 'monitor-smartphone', label: 'Point of sale' }],
        link: 'REST API',
        caption: 'Solution architecture: iOS, Android and web apps connect to the Codea Quiq cloud platform through REST APIs. The platform syncs with an on-premise server and point-of-sale terminals, and a visual editor works on top of it.',
      },
    },
    related: [{ label: 'Codea Quiq business apps', href: '/solutions/supply-chain-management-software/' }],
    topic: 'products',
  },
  {
    slug: 'industrial-maintenance',
    client: 'A New York industrial automation company',
    named: false,
    industry: 'industrial',
    services: ['product', 'mobile'],
    tag: 'Industrial · Product development',
    title: 'Mobile maintenance for automated systems',
    text: 'Putting live equipment data and work orders on technicians’ phones.',
    description: 'How a dedicated Codea team built an enterprise asset maintenance product that sends live equipment data and work orders to technicians’ mobile devices.',
    img: banner('industrial-maintenance'),
    facts: { location: 'New York, USA' },
    about: 'The client, based in New York, develops a standard for operating, controlling and maintaining automated systems from an ordinary mobile device. Its customers include airports, warehouses, distribution centres, factories, power stations, water treatment plants and renewable energy farms: places where downtime is critical.',
    challenge: {
      text: 'The client wanted to enhance its enterprise asset management solutions and launch a new product that brings real-time equipment data into maintenance teams’ daily work.',
      points: [
        'Integrate with many different maintenance (CMMS and EAM) systems',
        'Turn sensor data into a clear picture of asset health',
        'A flexible, highly customizable mobile app for technicians',
      ],
    },
    solution: {
      text: 'A dedicated Codea team built the new product end to end, server side and mobile, and improved the client’s existing solutions.',
      points: [
        'Full life cycle: design, development, testing and deployment',
        'An integration platform, built on industry standards, connecting to various CMMS systems',
        'An asset health dashboard using PLC and SCADA sensor data such as runtime hours, temperature and pressure',
        'Alarms combined with work orders, asset history and spare parts, sent to technicians’ devices',
        'Plugins and a highly customizable mobile interface',
        'Research into technologies to match business needs, and new test case design',
      ],
    },
    results: {
      points: [
        'Maintenance teams can act on faults while on the move',
        'Better planning and coordination of maintenance',
        'Less unplanned downtime and faster response to failures',
        'Alarms and work orders sent straight to technicians’ devices, which the client says can cut unplanned downtime by as much as 65%',
      ],
    },
    features: ['Asset management', 'Asset health dashboard', 'IoT and sensor data', 'Preventive maintenance', 'Planning', 'Reporting'],
    tech: ['Kotlin', 'Swift', '.NET', 'ASP.NET Web API', 'Apache Solr', 'DevExpress', 'JavaScript', 'WCF', 'Microsoft SQL Server'],
    topic: 'software',
  },
  {
    slug: 'travel-platform',
    client: 'A Paris-based travel platform',
    named: false,
    industry: 'travel',
    services: ['cloud', 'product'],
    tag: 'Travel · Cloud platform',
    title: 'Scaling a travel platform into new markets',
    text: 'Backend and cloud infrastructure for expansion into Central and Eastern Europe and the Nordics.',
    description: 'How Codea engineers helped a Paris-based multi-modal travel platform expand into Central and Eastern Europe and the Nordic countries.',
    img: banner('travel-platform'),
    facts: { location: 'Paris, France' },
    about: 'The client is a Paris-based travel company with specialists from 20 countries. Its platform brings trains, buses, cars and flights together in one search, helping travellers find the fastest, cheapest and most comfortable way to any city, town or village in Europe.',
    challenge: {
      text: 'With new funding, the client set out to expand into Central and Eastern Europe and the Nordic countries. Its cloud platform had to scale to new destinations and new local travel partners.',
      points: [
        'Scale the cloud platform for new markets',
        'Connect new rail, bus and air partners',
        'A partner to take responsibility for the technical side of the expansion',
      ],
    },
    solution: {
      text: 'Codea engineers worked alongside the client’s team on the backend, and built and now maintain the cloud infrastructure behind its Central European and Nordic markets.',
      points: [
        'Search and booking of multi-mode journeys across air, rail and public transport',
        'Booking and refunds extended to the new markets',
        'New railways, airports and bus stations added at the client’s request',
        'Analytics and marketing automation for a smooth search and booking experience',
        'Full-cycle integration of new travel providers: requirements analysis, implementation, continuous monitoring and testing',
      ],
    },
    results: {
      points: [
        'The platform runs successfully in its new Central European, Eastern European and Nordic markets',
        'Minimal downtime during the expansion',
        'Continuous delivery of new features',
        'Integration success in the markets Codea handled has measured 100% from the start, against 55% and 60% in the client’s other markets',
      ],
    },
    features: ['Multi-modal search', 'Booking & refunds', 'Partner integrations', 'Analytics', 'Cloud infrastructure'],
    tech: ['Microsoft Azure', 'React', 'Node.js', 'Java Spring'],
    related: [{ label: 'Cloud consulting & support', href: '/services/cloud-consulting/' }],
    topic: 'software',
  },
  {
    slug: 'language-learning-ai',
    client: 'A European edtech company',
    named: false,
    industry: 'education',
    services: ['ai', 'mobile'],
    tag: 'Education · AI',
    title: 'An AI vocabulary app for a European edtech company',
    text: 'iOS, Android and web apps that use natural language processing to teach English vocabulary.',
    description: 'How a Codea team of 12 built AI-powered iOS, Android and web apps that use natural language processing to help people learn English vocabulary.',
    img: banner('language-learning-ai'),
    facts: { location: 'London, UK', period: '2017 – 2019', team: '12 people' },
    about: 'The client is an education technology company serving several European countries, building next-generation vocabulary learning products for business clients.',
    challenge: {
      text: 'The client wanted an AI app that would change how fast people learn English vocabulary, building on the latest research in teaching, natural language processing (NLP) and gamification. It needed a partner with both the domain and the technical expertise.',
      points: [
        'Apply NLP to give learners automated feedback',
        'One product across iOS, Android and web',
        'Design and development from first requirements to post-launch support',
      ],
    },
    solution: {
      text: 'Codea worked with the client’s product teams through every stage, from requirements to release and support, and built the apps on the Leitner learning method.',
      points: [
        'Drafts, sketches and prototypes to shape a viable product',
        'Android, iOS and web apps with an AI backend',
        'A prototype that evaluates students’ writing and analyses grammar mistakes',
        'A server-side component that analyses answers using NLP',
        'A parsed and redesigned multilingual dictionary with many exercise types',
        'Continuous manual and automated testing',
      ],
    },
    results: {
      text: 'The updated engine and interface have been bought by well-known Spanish and English educational publishers.',
      points: [
        'An audience of hundreds of thousands of English learners',
        'Recognition from leading publishing houses',
        'Multilingual support that opened new markets',
        'A UX process for adapting the product for each publisher',
      ],
    },
    features: ['Natural language processing', 'iOS & Android apps', 'Web app', 'Branded interfaces'],
    tech: ['Java', 'Scala', 'C#', 'Objective-C', 'Python'],
    related: [{ label: 'AI & data development', href: '/services/ai-development/' }],
    topic: 'software',
  },
];

export const caseBySlug = (slug: string) => {
  const c = cases.find((x) => x.slug === slug);
  if (!c) throw new Error(`Unknown case study: ${slug}`);
  return c;
};

/** The three case studies featured on the homepage and in the menu. */
export const caseStudies = ['nova-cfs', 'wga-logistics', 'ksppl'].map(caseBySlug);
