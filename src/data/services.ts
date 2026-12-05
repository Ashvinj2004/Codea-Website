/**
 * Services overview (/services/) and the ten software service pages (/services/<slug>/).
 * Cybersecurity has its own hub and data file (cyber.ts); it appears here only as a card.
 *
 * Facts come from the old site's service pages: software-development, e-commerce-development,
 * sap-implementation, internet-of-things, artificial-intelligence, data-science-consulting,
 * robotic-process-automation, mobile-app-development, system-reengineering, cloud-consulting,
 * it-infrastructure, devops, software-testing-services, software-application-maintenance,
 * staff-augmentation.
 * Codea agreed (2026-12-04) to use the old site's claims (AWS Consulting Partner, 1 million testing hours,
 * up to 50 engineers a month, Maskn +15% engagement, Jawhara +20% sales; 200+ augmented teams) and to keep the
 * drafted "How we work" steps and engagement models for now. Technology lists were brought up to date by us at
 * Codea's request: review them with the team. TODO_CONFIRM: naming Yoppo, Maskn and Jawhara.
 * The screens are illustrations, not real client data.
 */
import type { Screen } from './fr8';
import { FOUNDED_YEAR } from './site';

export type Item = { icon: string; title: string; text: string };
export type Step = { title: string; text: string };

/** Extra sections a service page can carry, in order, between "How we work" and the case studies. */
export type Block =
  | { kind: 'groups'; id: string; nav: string; eyebrow: string; title: string; lead?: string; groups: { title: string; items: string[] }[]; surface?: boolean; pipeline?: Pipeline; sensors?: { title: string; items: { icon: string; label: string }[] }; arc?: ArcModel }
  | { kind: 'cards'; id: string; nav: string; eyebrow: string; title: string; lead?: string; items: { name: string; tag?: string; text: string; photo?: string; alt?: string; feature?: boolean; points?: string[]; link?: { label: string; href: string } }[]; surface?: boolean; diagram?: SyncDiagram; paths?: MigrationPaths; showcase?: boolean }
  | { kind: 'features'; id: string; nav: string; eyebrow: string; title: string; lead?: string; surface?: boolean; rows: FeatureRow[] }
  | { kind: 'venn'; id: string; nav: string; eyebrow: string; title: string; lead?: string; surface?: boolean; venn: Venn }
  | { kind: 'tiers'; id: string; nav: string; eyebrow: string; title: string; lead?: string; surface?: boolean; tiers: Tier[] }
  | { kind: 'compare'; id: string; nav: string; eyebrow: string; title: string; lead?: string; cols: string[]; rows: { label: string; cells: string[] }[]; surface?: boolean;
      /** optional photo card per column, shown above the table; hovering one highlights its column */
      models?: { photo: string; alt: string; text: string }[] };

/**
 * An animated two-system sync diagram (components/services/SyncDiagram.astro): data flows between two systems along
 * lanes the visitor can pick, with optional planning steps underneath.
 */
export type SyncDiagram = {
  left: { icon: string; title: string; sub: string };
  right: { icon: string; title: string; sub: string };
  flows: { id: string; icon: string; label: string; to: 'left' | 'right'; text: string }[];
  stepsTitle?: string;
  steps?: Step[];
};

/**
 * Interactive migration paths (components/services/PathDiagram.astro): pick a path to see where your systems start
 * and watch them move into the target. Shown in place of a cards block's cards.
 */
export type MigrationPaths = {
  target: { title: string; sub: string };
  paths: { id: string; label: string; tag: string; from: string[]; text: string; example: string }[];
};

/** An animated architecture pipeline (components/services/PipelineDiagram.astro): stages left to right with data
 *  flowing between them, a shared layer underneath, and a description of the stage the visitor picks. */
export type Pipeline = {
  label: string;
  stages: { id: string; icon: string; label: string; text: string }[];
  base: { title: string; items: string[] };
};

/**
 * A model shown as a half-circle of segments (components/services/ArcDiagram.astro), e.g. the parts of managed IT.
 * Picking a segment lights it up and lists its services; `values` is a row of benefits shown with it.
 */
export type ArcModel = { label: string; segments: { id: string; icon: string; label: string; items: string[] }[]; values?: string[] };

/** A photo-and-text row (components/services/FeatureRows.astro); rows alternate sides. `photo` is under src/assets/images/. */
export type FeatureRow = { photo: string; alt: string; contain?: boolean; eyebrow: string; title: string; text: string[]; lists: { title: string; items: string[] }[] };

/** Three overlapping circles and what they make together (components/services/VennDiagram.astro). `parts` has
 *  the three circles then the centre; each has a short text and points. */
export type Venn = { label: string; parts: { id: string; label: string; text: string; items: string[] }[] };

/** One level of a tiered model (components/services/TiersDiagram.astro), e.g. Solve, Optimize, Grow. */
export type Tier = { id: string; icon: string; label: string; title: string; text: string; groups: { title?: string; items: string[] }[] };

export type Group = 'build' | 'modernize' | 'support';

export type SoftwareService = {
  slug: string;
  name: string;
  /** Short name for the form option and buttons. */
  short: string;
  icon: string;
  group: Group;
  /** Card text on the overview and related rows. */
  summary: string;
  seoTitle: string;
  description: string;
  title: string;
  lead: string;
  cta: string;
  screen: Screen;
  intro: { problem: string; whatTitle: string; what: string };
  offer: { title: string; lead: string; items: Item[] };
  steps: Step[];
  blocks?: Block[];
  benefits?: { title: string; items: string[] };
  /** Case study slugs from cases.ts. */
  cases: string[];
  /** A proof band with a counter and the client logo strip (components/services/ClientsBand.astro). */
  proof?: { value: number; suffix: string; label: string; text: string };
  /** Short client stories without a full case study (from the old service pages). */
  clients?: { name: string; text: string; quote?: { text: string; by: string; source?: { label: string; href: string } } }[];
  /** Related service slugs ('cybersecurity' links to the security hub). */
  related: string[];
  faq: { q: string; a: string }[];
};

/** Service groups on /services/. `photo` (under src/assets/images/) shows under each group's heading; old-site photos. */
export const groups: { id: Group; label: string; text: string; photo: string; alt: string }[] = [
  { id: 'build', label: 'Build', text: 'New software, designed around how your business works.', photo: 'photos/services-planning.jpg', alt: 'A developer sketching a system design on a whiteboard' },
  { id: 'modernize', label: 'Modernize & scale', text: 'Move legacy systems forward and run them on modern infrastructure.', photo: 'photos/services-servers.jpg', alt: 'Rows of servers in a data centre' },
  { id: 'support', label: 'Assure & support', text: 'Keep what you run secure, tested, maintained and staffed.', photo: 'photos/services-support.jpg', alt: 'A support engineer working at her laptop' },
];

export const services: SoftwareService[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'custom-software-development',
    name: 'Custom software development',
    short: 'Custom software',
    icon: 'code-xml',
    group: 'build',
    summary: 'Web applications, business systems and e-commerce built around your process, not the other way round.',
    seoTitle: 'Custom software development for enterprises',
    description: 'Codea builds custom enterprise software, web applications, BI and data visualization tools and e-commerce platforms, and integrates them with the systems you already run.',
    title: 'Custom software, built around the way you work',
    lead: 'When off-the-shelf software forces your team into workarounds, we build the system you actually need: web applications, business tools and e-commerce that connect to everything else you run.',
    cta: 'Discuss your project',
    screen: {
      url: 'Project portal',
      title: 'Order management system · release 2',
      meta: 'Web app and API · in build',
      kpis: [
        { label: 'Features done', value: '18/24', note: 'On plan' },
        { label: 'Open issues', value: '7', note: '2 high', down: true },
        { label: 'Next demo', value: 'Thu', note: 'Sprint review' },
      ],
      head: ['Feature', 'Area', 'Status'],
      rows: [
        ['Customer self-service orders', 'Portal', 'ok:Done'],
        ['Delivery slot booking', 'Portal', 'ok:Done'],
        ['ERP stock sync', 'Integration', 'info:In test'],
        ['Credit limit approvals', 'Back office', 'info:In build'],
        ['Sales dashboard', 'Reporting', 'warn:Next sprint'],
      ],
    },
    intro: {
      problem: 'Most growing businesses run on a patchwork: an ERP that does not quite fit, spreadsheets in between, and mobile apps that do not talk to each other. Every gap costs time and causes errors.',
      whatTitle: 'What we build',
      what: `We have been turning clients’ ideas into working software since ${FOUNDED_YEAR}: enterprise applications, business intelligence and data visualization tools, logistics software and online stores. We start by defining the requirements with you, then design, build, test and support the system.`,
    },
    offer: {
      title: 'What we do',
      lead: 'From a single internal tool to a platform your customers use every day.',
      items: [
        { icon: 'app-window', title: 'Custom enterprise software', text: 'Web applications built around your process: operations, approvals, customer portals and back-office tools.' },
        { icon: 'chart-column', title: 'BI and data visualization', text: 'Dashboards and reports that turn the data in your systems into decisions.' },
        { icon: 'plug', title: 'Software integration', text: 'One connected system in place of many, linked through APIs or devices (IoT). We help you decide between integrating and replacing.' },
        { icon: 'shopping-cart', title: 'E-commerce development', text: 'Online stores and marketplaces with payments, shipping, tax and promotions, connected to your ERP.' },
        { icon: 'arrow-right-left', title: 'Migration', text: 'Move applications to a standards-based environment with as little disruption to the business as possible.' },
        { icon: 'layers', title: 'Re-platforming', text: 'Move applications to newer, less expensive and more efficient technology platforms.' },
      ],
    },
    steps: [
      { title: 'Define requirements', text: 'We work through your process with you and agree what the system must do.' },
      { title: 'Design', text: 'Screens, data and integrations are designed and reviewed before we build.' },
      { title: 'Build in stages', text: 'Working software at each stage, so you see progress and can change course.' },
      { title: 'Test', text: 'Functional, performance and security testing before anything goes live.' },
      { title: 'Launch and support', text: 'Go-live, training and ongoing maintenance as your needs change.' },
    ],
    blocks: [
      {
        kind: 'cards', id: 'ecommerce', nav: 'E-commerce', eyebrow: 'E-commerce',
        title: 'Online stores connected to the rest of your business',
        lead: 'We build on popular e-commerce platforms or from scratch, and connect the store to your ERP, including Codea’s own retail ERP suite.',
        items: [
          { name: 'Platforms', text: 'Magento, Shopify, BigCommerce and SAP Hybris, or a custom build when none of them fit.' },
          { name: 'ERP integration', text: 'Plugins that keep products, stock, orders and customers in step between your store and your ERP.' },
          { name: 'Complex selling', text: 'Multiple payment channels, shipping modes, regional tax and promotional discounts.' },
          { name: 'Personalization', text: 'Recommendations based on browsing, search and purchase history.' },
        ],
        // from the old e-commerce page's two integration diagrams (Magento and ERP data flow, and planning steps)
        diagram: {
          left: { icon: 'shopping-cart', title: 'Your online store', sub: 'Magento, Shopify, BigCommerce, SAP Hybris or custom' },
          right: { icon: 'database', title: 'Your ERP', sub: 'Including Codea’s own retail ERP' },
          flows: [
            { id: 'orders', icon: 'shopping-bag', label: 'Orders', to: 'right', text: 'Orders placed online arrive in the ERP ready to fulfil and invoice, with no retyping.' },
            { id: 'customers', icon: 'users', label: 'Customers', to: 'right', text: 'A new customer is created once, and both systems share the same details.' },
            { id: 'inventory', icon: 'boxes', label: 'Inventory', to: 'left', text: 'Stock levels from your warehouses update the store, so you don’t sell what you don’t have.' },
            { id: 'products', icon: 'tag', label: 'Product data', to: 'left', text: 'Products, prices and descriptions are kept in one place and published to the store.' },
            { id: 'shipments', icon: 'truck', label: 'Shipments', to: 'left', text: 'Dispatch and tracking details flow back to the store, so customers can see where their order is.' },
          ],
          stepsTitle: 'How we plan an integration',
          steps: [
            { title: 'Understand the store', text: 'How orders are taken and managed on your e-commerce site.' },
            { title: 'Understand your ERP', text: 'What your ERP already manages, and how.' },
            { title: 'Decide what moves', text: 'Which data passes back and forth, and in which direction.' },
            { title: 'Budget and timeframe', text: 'What the integration should cost, and when it must be live.' },
            { title: 'Choose the integration', text: 'Custom, standard or tailored: whichever fits best.' },
          ],
        },
      },
      {
        kind: 'groups', id: 'technology', nav: 'Technology', eyebrow: 'Technology', surface: true,
        title: 'Technology we build with',
        lead: 'Current, widely supported technology, so your system is easy to hire for and maintain for years to come.',
        groups: [
          { title: 'Front end', items: ['React and Next.js', 'Angular', 'TypeScript', 'Responsive, accessible design'] },
          { title: 'Back end', items: ['.NET and C#', 'Java and Spring Boot', 'Node.js', 'Python'] },
          { title: 'Data', items: ['PostgreSQL, SQL Server, MySQL', 'MongoDB and Redis', 'Power BI and Tableau dashboards'] },
          { title: 'Cloud and AI', items: ['AWS, Microsoft Azure, Google Cloud', 'REST and GraphQL APIs', 'Docker and Kubernetes', 'Generative AI and machine learning'] },
        ],
      },
    ],
    benefits: {
      title: 'Why companies choose custom software',
      items: ['Fits your process instead of forcing workarounds', 'One system in place of disconnected apps and spreadsheets', 'You own the roadmap and decide what comes next', 'Scales and connects to other software as you grow'],
    },
    cases: ['hygreen', 'wga-logistics', 'industrial-maintenance'],
    // the old software-development page's "500 Loyal Clients" counter
    proof: { value: 500, suffix: '+', label: 'Loyal clients', text: 'Over a decade of software solutions for global brands and growing businesses.' },
    // from the old software-development page's "Client Success" block; the Chainbooks quote is a verified GoodFirms review
    clients: [
      { name: 'Chainbooks', text: 'A social network where authors of every level write short books together, one chapter at a time. Codea has built and updated its websites for years.',
        quote: { text: '…we have been tremendously pleased with both their professional quality and responsiveness. Couldn’t ask for a better partner!', by: 'Gregory Humphrey, President and Founder', source: { label: 'Verified review on GoodFirms', href: 'https://www.goodfirms.co/company/codea-technologies' } } },
      { name: 'Ezdan', text: 'One of the Middle East’s leading property developers. Codea built the Ezdan mobile app, which handles property maintenance requests for its customers.' },
    ],
    related: ['enterprise-application-development', 'mobile-app-development', 'application-modernization', 'software-testing'],
    faq: [
      { q: 'How much does custom software cost?', a: 'It depends on scope: the number of users, screens, integrations and how much data has to move. We agree the requirements with you first, then quote. You can start small and add to it.' },
      { q: 'Should we build custom software or buy a product?', a: 'If a product fits most of your process, it is usually faster and cheaper. Where it does not, custom software avoids years of workarounds. We sell our own products too (such as Codea FR8 and Quarto ERP), so we will tell you honestly which makes sense.' },
      { q: 'Can you work with our existing systems?', a: 'Yes. Integration is a large part of our work: connecting new software to your ERP, e-commerce, devices or legacy systems through APIs.' },
      { q: 'Who owns the software you build?', a: 'Ownership and licensing are agreed in the contract before work starts. Talk to us about what you need.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'enterprise-application-development',
    name: 'Enterprise application development',
    short: 'Enterprise / ERP / SAP',
    icon: 'building-2',
    group: 'build',
    summary: 'ERP and SAP implementation, S/4HANA migration, system integration and IoT for large organizations.',
    seoTitle: 'Enterprise application development, ERP and SAP services',
    description: 'Codea implements and supports ERP and SAP systems, migrates SAP ECC to S/4HANA, integrates enterprise applications and builds IoT solutions for large organizations.',
    title: 'Enterprise systems that hold the business together',
    lead: 'ERP and SAP implementation, S/4HANA migration, enterprise integration and IoT: the large, connected systems that every other part of the business depends on.',
    cta: 'Talk to an enterprise team',
    screen: {
      url: 'Integration hub',
      title: 'Enterprise systems · sync status',
      meta: 'ERP, e-commerce, WMS and devices',
      kpis: [
        { label: 'Connected systems', value: '9', note: 'All online' },
        { label: 'Messages today', value: '48,210', note: '0.02% retried' },
        { label: 'Sensors', value: '312', note: '4 offline', down: true },
      ],
      head: ['Interface', 'Direction', 'Last run', 'Status'],
      rows: [
        ['SAP S/4HANA ↔ online store', 'Both', '2 min ago', 'ok:Healthy'],
        ['ERP → warehouse (WMS)', 'Outbound', '5 min ago', 'ok:Healthy'],
        ['Plant sensors → maintenance', 'Inbound', 'Live', 'info:Streaming'],
        ['Payroll → finance', 'Outbound', 'Nightly', 'ok:Healthy'],
        ['Legacy billing → ERP', 'Inbound', '1 h ago', 'warn:Retrying'],
      ],
    },
    intro: {
      problem: 'Enterprise systems are hard to change. An ERP upgrade, a move to SAP S/4HANA or a new integration touches finance, operations and reporting at once, and mistakes are expensive.',
      whatTitle: 'What we do',
      what: 'Our consultants have worked on SAP projects from simple to complex, and we build and implement our own ERP products. We plan, implement, integrate and support enterprise applications with a structured approach, from analysis to change management.',
    },
    offer: {
      title: 'What we do',
      lead: 'Implementation, migration, integration and support for the systems at the center of your business.',
      items: [
        { icon: 'boxes', title: 'SAP implementation', text: 'Development and configuration support for SAP ECC and SAP S/4HANA, following ASAP methodology.' },
        { icon: 'arrow-up-right', title: 'S/4HANA migration', text: 'Move from SAP ECC or R/3 to S/4HANA on premise, in the cloud or hybrid, step by step.' },
        { icon: 'refresh-cw', title: 'SAP upgrades and rollout', text: 'Planning, technical and functional upgrades, and training on what has changed.' },
        { icon: 'workflow', title: 'Enterprise integration', text: 'Connect ERP, e-commerce, warehouse, payroll and legacy systems so data is entered once.' },
        { icon: 'cpu', title: 'IoT solutions', text: 'Architecture, modules, testing and support for connected devices and sensors.' },
        { icon: 'life-buoy', title: 'Maintenance and support', text: 'Incident fixes, patch updates, month and year-end support, and changes for new regulations.' },
      ],
    },
    steps: [
      { title: 'Analyze', text: 'Map your current landscape, business problems and goals for after the change.' },
      { title: 'Plan', text: 'Choose the transition approach, scope and order of work.' },
      { title: 'Implement', text: 'Configure, develop and integrate, with your team involved throughout.' },
      { title: 'Train and switch over', text: 'Train users on new functions and manage the change.' },
      { title: 'Support', text: 'Fix incidents, apply updates and keep the system ready for new requirements.' },
    ],
    blocks: [
      {
        kind: 'cards', id: 'sap', nav: 'SAP', eyebrow: 'SAP S/4HANA',
        title: 'Three ways to move to SAP S/4HANA',
        lead: 'S/4HANA migration moves you from SAP ECC or R/3 to SAP’s next-generation business suite. We help you pick the path that fits.',
        items: [
          { name: 'New implementation', tag: 'Start fresh', text: 'Implement S/4HANA processes on new infrastructure and retire the old landscape. Standardizes and simplifies.' },
          { name: 'System conversion', tag: 'Convert', text: 'Convert an existing SAP Business Suite system to S/4HANA and use the new data model to remove aggregates and batch processing.' },
          { name: 'Landscape transformation', tag: 'Consolidate', text: 'Consolidate regional SAP systems into one global S/4HANA system, or migrate data selectively.' },
        ],
        // the old SAP page's three transition-scenario diagrams, as an interactive diagram (replaces the cards)
        paths: {
          target: { title: 'SAP S/4HANA', sub: 'On premise, in the cloud or hybrid' },
          paths: [
            { id: 'new', label: 'New implementation', tag: 'Start fresh', from: ['ERP system', 'Non-SAP system'],
              text: 'Implement SAP S/4HANA processes on new infrastructure and retire the old landscape. It standardizes and simplifies what you run, lowering total cost of ownership and opening the door to the latest innovations.',
              example: 'a business moving off an ageing ERP and a separate non-SAP system onto one new S/4HANA system.' },
            { id: 'convert', label: 'System conversion', tag: 'Convert', from: ['SAP ECC or R/3'],
              text: 'A business-led migration: your existing SAP Business Suite system is converted to S/4HANA in full. The simpler landscape lowers total cost of ownership, and you can move step by step.',
              example: 'one SAP ECC system on a non-HANA database, converted to S/4HANA with its data and processes.' },
            { id: 'consolidate', label: 'Landscape transformation', tag: 'Consolidate', from: ['ERP · region A', 'ERP · region B', 'ERP · region C'],
              text: 'Bring regional SAP systems together on the new platform, or migrate data selectively. Use S/4HANA’s new data model to remove aggregates and batch processing, and rethink processes as you go.',
              example: 'three regional SAP Business Suite systems consolidated into one global S/4HANA system.' },
          ],
        },
      },
      {
        kind: 'groups', id: 'iot', nav: 'IoT', eyebrow: 'Internet of things', surface: true,
        title: 'IoT, from architecture to support',
        lead: 'We design a custom architecture for every IoT product, based on your requirements, environment, hardware and installation constraints.',
        groups: [
          { title: 'Services', items: ['IoT consulting', 'Architecture development', 'Module development', 'IoT testing', 'Support and maintenance'] },
          { title: 'Connectivity and protocols', items: ['4G LTE, GSM, Wi-Fi, Bluetooth, NFC, Ethernet', 'MQTT, CoAP, AMQP, HTTP(S)', 'Modbus, SNMP, TCP, UDP'] },
          { title: 'Platforms and hardware', items: ['AWS IoT Core, Azure IoT Hub', 'Raspberry Pi, Arduino, BeagleBone', 'C/C++, C#, Go, Python'] },
          { title: 'Data and analytics', items: ['Apache Kafka, Hadoop, Elasticsearch', 'Python, Spark ML, PyTorch', 'Grafana dashboards'] },
        ],
        // the old IoT page's architecture diagram and its ebook's five components, as an animated pipeline
        pipeline: {
          label: 'IoT architecture',
          stages: [
            { id: 'sensors', icon: 'radio', label: 'Sensors & devices', text: 'Sensors and actuators on machines, products and sites capture what is happening, from temperature and motion to pressure and power.' },
            { id: 'edge', icon: 'router', label: 'Gateways & edge', text: 'Field and cloud gateways connect devices securely. Edge computing filters and acts on data close to the source, so only what matters travels on.' },
            { id: 'stream', icon: 'activity', label: 'Stream processing', text: 'Data ingestion and stream processing handle readings as they arrive, so alerts and dashboards update in real time.' },
            { id: 'store', icon: 'database', label: 'Data lake & warehouse', text: 'Raw readings land in a data lake; cleaned data moves to a big data warehouse for cold-path analytics over months and years.' },
            { id: 'analytics', icon: 'brain-circuit', label: 'Analytics & ML', text: 'Data analytics and machine learning find patterns, predict failures and drive the business logic behind your product.' },
            { id: 'apps', icon: 'layout-dashboard', label: 'Apps & integration', text: 'Web and mobile apps for your users and teams, and integration with the enterprise systems you already run.' },
          ],
          base: { title: 'Across every stage', items: ['Device management', 'User administration', 'Security monitoring'] },
        },
        // the old IoT page's sensor list
        sensors: {
          title: 'Sensors we work with',
          items: [
            { icon: 'radar', label: 'Proximity and presence' }, { icon: 'thermometer', label: 'Temperature' },
            { icon: 'droplets', label: 'Humidity and moisture' }, { icon: 'waves', label: 'Water quality' },
            { icon: 'flame', label: 'Smoke detection' }, { icon: 'move', label: 'Motion and velocity' },
            { icon: 'flask-conical', label: 'Chemical and gas' }, { icon: 'sun', label: 'Infrared radiation' },
            { icon: 'audio-lines', label: 'Sound and vibration' }, { icon: 'weight', label: 'Force, load and pressure' },
            { icon: 'magnet', label: 'Electric and magnetic' }, { icon: 'scan-eye', label: 'Light and machine vision' },
          ],
        },
      },
    ],
    benefits: {
      title: 'What you get from a well-run enterprise project',
      items: ['Lower total cost of ownership through a simpler landscape', 'Data entered once and shared across systems', 'Users trained on what changed, not left to find out', 'A partner who stays for support after go-live'],
    },
    cases: ['ksppl', 'contract-catering', 'nova-cfs'],
    related: ['custom-software-development', 'cloud-consulting', 'application-modernization', 'application-maintenance'],
    faq: [
      { q: 'Do you only work with SAP?', a: 'No. We implement SAP, build our own ERP products (Codea FR8 for logistics and Quarto ERP for manufacturing and distribution) and build custom enterprise applications.' },
      { q: 'Which S/4HANA migration path is right for us?', a: 'It depends on how much of your current system you want to keep. A new implementation simplifies the most; a system conversion keeps your data and history; a landscape transformation consolidates several systems. We assess your landscape and recommend one.' },
      { q: 'Can you support an SAP system someone else implemented?', a: 'Yes. Our functional support covers incident fixes, patch updates, month and year-end activities, regulatory changes and monitoring for risks before they become critical errors.' },
      { q: 'Do you build IoT hardware?', a: 'We build the software, architecture and integration, and work with standard hardware platforms such as Raspberry Pi and Arduino and a wide range of sensors.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'ai-development',
    name: 'AI & data development',
    short: 'AI & data',
    icon: 'brain-circuit',
    group: 'build',
    summary: 'Machine learning, NLP, computer vision, chatbots, data engineering and robotic process automation.',
    seoTitle: 'AI development, data science and RPA services',
    description: 'Codea builds AI and data solutions: machine learning, natural language processing, computer vision, chatbots, data engineering and robotic process automation (RPA), integrated with your enterprise software.',
    title: 'AI and data that solve real business problems',
    lead: 'Machine learning, natural language processing, computer vision, chatbots and automation, built into the software your team already uses rather than left as an experiment.',
    cta: 'Discuss an AI project',
    screen: {
      url: 'Document AI',
      title: 'Invoice extraction · model monitor',
      meta: 'NLP parser · production',
      kpis: [
        { label: 'Documents today', value: '2,184', note: 'Auto-processed' },
        { label: 'Field accuracy', value: '97.6%', note: 'Above target' },
        { label: 'Sent for review', value: '41', note: 'Low confidence' },
      ],
      head: ['Field', 'Confidence', 'Status'],
      rows: [
        ['Supplier name', '99%', 'ok:Accepted'],
        ['Invoice number', '98%', 'ok:Accepted'],
        ['Line items', '95%', 'ok:Accepted'],
        ['Tax amount', '91%', 'info:Checked by rule'],
        ['Delivery address', '72%', 'warn:Needs review'],
      ],
    },
    intro: {
      problem: 'Many AI projects never leave the pilot stage. The model works in a demo, but nobody connected it to the systems and people who would use it.',
      whatTitle: 'How we approach AI',
      what: 'Our AI team was formed to find real problems and solve them with proven platforms and techniques. We build the data pipeline, the model and the integration into your enterprise software, so the result is used every day.',
    },
    offer: {
      title: 'What we do',
      lead: 'AI, data science and automation services, from proof of concept to production.',
      items: [
        { icon: 'message-square-text', title: 'Natural language processing', text: 'Document parsing, content extraction and text classification.' },
        { icon: 'scan-eye', title: 'Computer vision', text: 'Image recognition and facial recognition using deep learning.' },
        { icon: 'bot', title: 'Generative AI and chatbots', text: 'Assistants built on large language models (LLMs), answering from your own documents and data, integrated with your enterprise software.' },
        { icon: 'trending-up', title: 'Machine learning and analytics', text: 'Predictive models, predictive maintenance and retail analytics from your data.' },
        { icon: 'database', title: 'Data engineering', text: 'Data pipelines, ETL, migration, integration and modelling to get your data ready.' },
        { icon: 'repeat', title: 'Robotic process automation', text: 'Software robots that take over repetitive tasks and connect systems without expensive changes.' },
      ],
    },
    steps: [
      { title: 'Find the problem', text: 'Agree the business goal and the use cases worth automating, in order of value.' },
      { title: 'Prepare the data', text: 'Collect, clean, profile and transform the data the model needs.' },
      { title: 'Build and evaluate', text: 'Engineer features, train models and validate them against agreed measures.' },
      { title: 'Deploy', text: 'Serve the model inside your software through an API, with monitoring.' },
      { title: 'Monitor and improve', text: 'Track accuracy in production and retrain as data changes.' },
    ],
    blocks: [
      {
        kind: 'groups', id: 'capabilities', nav: 'Capabilities', eyebrow: 'Data science', surface: true,
        title: 'The full data science lifecycle',
        lead: 'Our data scientists explore your data and recommend actions that improve performance, customer engagement and profitability.',
        groups: [
          { title: 'Data collection', items: ['Structured, semi-structured and unstructured data', 'Relational databases and big data', 'Files, logs, emails, websites and web APIs'] },
          { title: 'Data processing', items: ['Cleansing and profiling', 'Normalization and text mining', 'Transformation and loading to a data warehouse'] },
          { title: 'Modelling', items: ['Regression and classification', 'Clustering and topic modelling', 'Feature engineering, PCA, TF-IDF'] },
          { title: 'Deployment', items: ['Model serving and pipelines', 'Managed deployment', 'Monitoring and evaluation'] },
        ],
      },
      // the old Natural Language Processing page: its custom solutions and its six-step project diagram
      {
        kind: 'groups', id: 'nlp', nav: 'NLP', eyebrow: 'Natural language processing',
        title: 'NLP, from first idea to production',
        lead: 'Algorithms that parse, analyze and understand human language are a large part of our AI work, from emotion analytics on text and voice to extracting meaning and context from documents.',
        pipeline: {
          label: 'How an NLP project runs',
          stages: [
            { id: 'initiation', icon: 'lightbulb', label: 'Initiation', text: 'Text analytics consulting: search and name matching needs, whiteboarding sessions and proofs of concept.' },
            { id: 'requirements', icon: 'clipboard-list', label: 'Requirements', text: 'Solution architecture: use case and data analysis, a review of your app workflow, performance strategies and integration paths.' },
            { id: 'design', icon: 'pencil-ruler', label: 'Design', text: 'Product adaptability: data collection and annotation, and the classifiers and extractors your domain needs.' },
            { id: 'build', icon: 'code', label: 'Implementation', text: 'Model training, custom classifiers, custom extractors and a custom knowledge base.' },
            { id: 'test', icon: 'gauge', label: 'Test', text: 'Accuracy and performance tuning, with error analysis and regression analysis.' },
            { id: 'deploy', icon: 'rocket', label: 'Deploy', text: 'Setup and maintenance: installation, configuration, security, scalability and migration.' },
          ],
          base: { title: 'Consulting at every stage', items: ['Solution architecting', 'System evaluation and tuning', 'Installation and integration'] },
        },
        groups: [
          { title: 'Entity recognition', items: ['Entity-level sentiment models', 'Custom extraction models', 'Custom pattern matching', 'Whitelists and blacklists'] },
          { title: 'Classification', items: ['Sentiment analysis', 'Language and dialect identification', 'Text categorization', 'Taxonomies and ontologies'] },
          { title: 'Search', items: ['Custom dictionaries', 'Custom term expansion', 'Tag sets and localization', 'Semantic search'] },
          { title: 'Knowledge', items: ['Custom relationship extraction', 'Knowledge base creation', 'Alias generation', 'Deep learning models'] },
        ],
      },
      {
        kind: 'cards', id: 'products', nav: 'AI products', eyebrow: 'Our AI products',
        title: 'AI solutions we have already built',
        lead: 'Starting from a working product is often faster than starting from scratch.',
        // photos are the old AI page's product images (Sporti's was a commercial game screenshot, so it uses the old
        // data science page's sports analytics graphic); Codea Data Science Studio is from the old transport data page
        items: [
          { name: 'Codea Data Science Studio', tag: 'Predictive analytics', feature: true, photo: 'services/ai-dss.jpg', alt: 'Diagram of vehicles sending data through cell towers to a map of road hazards',
            text: 'Our predictive analytics product. It connects to a wide range of data, cleans and prepares it with built-in ETL, and models it into predictive datasets with visualizations, tailored to your business scenario.',
            points: ['Connects to many data sources', 'ETL, data cleansing and handling', 'Predictive models you can customize', 'Visualizations and reports'] },
          { name: 'Document parser', tag: 'NLP', photo: 'services/ai-parser.jpg', alt: 'A spreadsheet of extracted data on a laptop', text: 'A document parser and content extractor with natural language processing built in.' },
          { name: 'Facial recognition', tag: 'Computer vision', photo: 'services/ai-facial.jpg', alt: 'A face mapped with recognition points', text: 'A facial recognition bot for identity and access.' },
          { name: 'Sales automation', tag: 'Machine learning', photo: 'services/ai-sales.jpg', alt: 'A sales dashboard on two monitors', text: 'Automated sales and marketing that finds prospective leads and customers.' },
          { name: 'Sporti', tag: 'Automation', photo: 'services/ai-sporti.jpg', alt: 'A sports field with player-tracking analytics', text: 'An AI-based solution for game automation.' },
        ],
      },
      {
        kind: 'cards', id: 'teams', nav: 'Working together', eyebrow: 'Working together',
        title: 'We fit around the team you already have', surface: true,
        items: [
          { name: 'Your engineering team', text: 'If machine learning is not your core skill, we provide a model behind an API your engineers can use, so they stay focused on their work.' },
          { name: 'Your data science team', text: 'We add depth in specific areas such as computer vision, predictive analytics and natural language processing.' },
          { name: 'Your business units', text: 'We start with a proof of concept, turn high-level goals into prioritized use cases and build the best solution for each.' },
        ],
      },
      {
        kind: 'groups', id: 'technology', nav: 'Technology', eyebrow: 'Technology',
        title: 'Technology we use',
        groups: [
          { title: 'Generative AI', items: ['OpenAI, Anthropic Claude, Google Gemini', 'Open models such as Llama and Mistral', 'Retrieval (RAG) with vector databases', 'LangChain and AI agents'] },
          { title: 'Machine learning', items: ['PyTorch and TensorFlow', 'scikit-learn and XGBoost', 'Computer vision with OpenCV', 'MLflow for model tracking'] },
          { title: 'Data platforms', items: ['Apache Spark and Databricks', 'Snowflake and BigQuery', 'Apache Kafka and Airflow', 'Power BI and Tableau'] },
          { title: 'Automation', items: ['UiPath', 'Microsoft Power Automate', 'Automation Anywhere', 'Python scripting and APIs'] },
        ],
      },
    ],
    benefits: {
      title: 'What AI and automation can do for you',
      items: ['Take repetitive, manual work off your team', 'Automate integrations without expensive system changes', 'Make decisions from data, not guesswork', 'Scale output without adding headcount'],
    },
    cases: ['language-learning-ai'],
    // the featured use case on the old transport data analysis and NLP pages (the client is not named there)
    clients: [
      { name: 'A US freight forwarder and NVOCC', text: 'A forwarder licensed by the Federal Maritime Commission as an NVOCC and ocean transportation intermediary, also offering international air freight, wanted more on-time deliveries at peak times. Working with Codea, it geo-aggregated historical delivery and parcel retrieval data into an app that gives every address an ease-of-delivery score, so risky deliveries are flagged early. Deliveries cost less, and the company could develop new commercial offers.' },
    ],
    related: ['custom-software-development', 'enterprise-application-development', 'cloud-consulting', 'mobile-app-development'],
    faq: [
      { q: 'We have no data science team. Can we still use AI?', a: 'Yes. We can deliver a working model behind an API that your engineers call like any other service, and run it for you.' },
      { q: 'How do we start?', a: 'Usually with a proof of concept on one well-defined use case, using a sample of your data. If it works, we take it to production.' },
      { q: 'What is robotic process automation (RPA)?', a: 'Software robots that mimic repetitive manual tasks, such as copying data between systems, and automate integrations between applications without changing them.' },
      { q: 'Which tools do you use?', a: 'It depends on the problem. For generative AI we work with models from OpenAI, Anthropic and Google and open models such as Llama; for machine learning, PyTorch, TensorFlow and scikit-learn; for data, Apache Spark, Databricks and Snowflake.' },
      { q: 'Is our data safe with generative AI?', a: 'We design for it: models can run in your own cloud account, documents stay in your systems, and access follows your existing permissions. Our cybersecurity team can review the set-up.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'mobile-app-development',
    name: 'Mobile app development',
    short: 'Mobile app',
    icon: 'smartphone',
    group: 'build',
    summary: 'iOS and Android apps for your customers and your workforce, connected to your business systems.',
    seoTitle: 'Mobile app development for iOS and Android',
    description: 'Codea designs and builds iOS and Android apps and enterprise mobility solutions: customer apps, field and workforce apps, and secure apps connected to your business systems.',
    title: 'Mobile apps for your customers and your team',
    lead: 'iOS and Android apps for customers on the move and for employees who work away from a desk, secure and connected to the systems behind them.',
    cta: 'Discuss your app',
    screen: {
      url: 'Release dashboard',
      title: 'Field service app · v3.2',
      meta: 'iOS and Android · rolling out',
      kpis: [
        { label: 'Active users', value: '1,940', note: '+12% this month' },
        { label: 'Crash-free', value: '99.8%', note: 'Last 7 days' },
        { label: 'Rollout', value: '50%', note: 'Staged release' },
      ],
      head: ['Build', 'Platform', 'Stage', 'Status'],
      rows: [
        ['3.2.0 (142)', 'iOS', 'App Store', 'ok:Live'],
        ['3.2.0 (142)', 'Android', 'Google Play', 'info:50% rollout'],
        ['3.2.1 (145)', 'iOS', 'TestFlight', 'info:In test'],
        ['3.2.1 (145)', 'Android', 'Internal test', 'info:In test'],
        ['Offline sync fix', 'Both', 'Code review', 'warn:Pending'],
      ],
    },
    intro: {
      problem: 'Employees and customers expect to do their work on a phone. An app that is slow, insecure or not connected to your systems does more harm than having none.',
      whatTitle: 'What we do',
      what: 'We work out what your organization needs, from platforms and app distribution to integrations and security, and build apps that are easy to use and right-sized for the job.',
    },
    offer: {
      title: 'What we do',
      lead: 'Strategy, design, build and security for customer and enterprise apps.',
      items: [
        { icon: 'users', title: 'Customer apps', text: 'Ordering, booking, shopping and self-service apps that improve the experience at every touchpoint.' },
        { icon: 'briefcase', title: 'Enterprise mobility', text: 'Apps for staff in the field, the warehouse or on the road, connected to your business systems.' },
        { icon: 'map', title: 'Strategy and roadmap', text: 'Platforms, app store, migrations, integrations and upgrades, planned around your users.' },
        { icon: 'package', title: 'Container apps', text: 'A common platform to hold and manage your enterprise apps and corporate assets.' },
        { icon: 'shield-check', title: 'Mobile security', text: 'Protection against device theft, data loss and malware.' },
        { icon: 'plug', title: 'Back-end and integration', text: 'APIs and integrations that connect the app to your ERP, CRM or custom systems.' },
      ],
    },
    steps: [
      { title: 'Understand users', text: 'Who uses the app, where, and what they need to get done.' },
      { title: 'Plan', text: 'Platforms, features, integrations and security, with risks assessed up front.' },
      { title: 'Design', text: 'Simple screens tested with real users before we build.' },
      { title: 'Build and test', text: 'iOS and Android builds tested on real devices.' },
      { title: 'Release and support', text: 'Store submission, staged rollout, updates and support.' },
    ],
    blocks: [
      {
        kind: 'cards', id: 'apps', nav: 'Apps we built', eyebrow: 'Apps we built', surface: true,
        title: 'A few apps we have built',
        // an interactive showcase with the old mobile page's app screenshots (components/services/AppShowcase.astro)
        showcase: true,
        items: [
          { name: 'Yoppo', tag: 'Retail', photo: 'services/app-yoppo.png', alt: 'The Yoppo app home screen, with grocery delivery offers and nearby shops',
            text: 'Lets small shops and supermarkets offer home delivery. Customers order ahead and collect their packed items from the store.' },
          { name: 'Maskn', tag: 'Real estate', photo: 'services/app-maskn.png', alt: 'The Maskn app splash screen with its logo',
            text: 'Property listings from homeowners and agents, with contact details so buyers and renters can enquire directly. Customer engagement rose by 15%.' },
          { name: 'Jawhara', tag: 'Jewellery', photo: 'services/app-jawhara.png', alt: 'The Jawhara app with jewellery offers and discounts',
            text: 'Online jewellery shopping with full product details, promotions and discounts, and tracking for high-value deliveries. The app increased sales by 20%.' },
          { name: 'Turud', tag: 'Logistics', photo: 'services/app-turud.png', alt: 'The Turud app with courier, automobile and shipping services',
            text: 'An on-demand delivery app for WGA Logistics in Doha that compares carriers’ prices, delivery times and ratings.',
            link: { label: 'Read the WGA Logistics case study', href: '/case-studies/wga-logistics/' } },
        ],
      },
      {
        kind: 'groups', id: 'technology', nav: 'Technology', eyebrow: 'Technology',
        title: 'Technology we use',
        groups: [
          { title: 'Native', items: ['Swift and SwiftUI (iOS)', 'Kotlin and Jetpack Compose (Android)'] },
          { title: 'Cross-platform', items: ['Flutter', 'React Native', 'One code base for iOS and Android'] },
          { title: 'Back end', items: ['Firebase', 'Node.js and .NET APIs', 'Push notifications and offline sync'] },
          { title: 'Release and quality', items: ['App Store and Google Play', 'TestFlight and staged rollouts', 'Crash reporting and analytics'] },
        ],
      },
    ],
    benefits: {
      title: 'What a good app gives you',
      items: ['Staff who can work anywhere, with the data they need', 'Customers who order and book without calling you', 'Stronger feedback loops with your customers', 'Security built in, not bolted on'],
    },
    cases: ['wga-logistics', 'industrial-maintenance', 'triune'],
    related: ['custom-software-development', 'ai-development', 'software-testing', 'application-maintenance'],
    faq: [
      { q: 'Do you build for both iOS and Android?', a: 'Yes. We build and release apps on both platforms.' },
      { q: 'Can the app work with our existing systems?', a: 'Yes. Most of our apps connect to an ERP, CRM or custom back end through APIs. We build the back end too if you need one.' },
      { q: 'How do you keep enterprise apps secure?', a: 'We plan security from the start: protection against device theft and data loss, secure connections to corporate systems and malware protection. We can also have the app penetration-tested by our security team.' },
      { q: 'Will you support the app after launch?', a: 'Yes. We handle store updates, operating system changes, fixes and new features through our application maintenance service.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'application-modernization',
    name: 'Application modernization',
    short: 'Modernization',
    icon: 'refresh-ccw',
    group: 'modernize',
    summary: 'Re-engineer legacy systems onto modern platforms without disrupting the business that runs on them.',
    seoTitle: 'Application modernization and legacy system re-engineering',
    description: 'Codea re-engineers legacy applications: re-architecting, platform and language migration, data migration, UI upgrades and integration, keeping the business running throughout.',
    title: 'Modernize legacy systems without stopping the business',
    lead: 'Re-architect, migrate or re-platform the applications your business depends on, keeping the logic that works and replacing what holds you back.',
    cta: 'Assess your system',
    screen: {
      url: 'Modernization plan',
      title: 'Legacy billing system · migration',
      meta: 'Phase 2 of 3 · on schedule',
      kpis: [
        { label: 'Modules moved', value: '11/17', note: 'On plan' },
        { label: 'Data migrated', value: '84%', note: 'Validated' },
        { label: 'Downtime', value: '0 h', note: 'Parallel run' },
      ],
      head: ['Module', 'From', 'To', 'Status'],
      rows: [
        ['Customer accounts', 'VB6 + Access', '.NET + SQL Server', 'ok:Live'],
        ['Invoicing', 'COBOL batch', '.NET service', 'ok:Live'],
        ['Payments', 'Desktop client', 'Web app', 'info:Parallel run'],
        ['Reports', 'Crystal Reports', 'Dashboard', 'info:In build'],
        ['Archive data', 'Flat files', 'SQL Server', 'warn:Planned'],
      ],
    },
    intro: {
      problem: 'Legacy systems keep the business running, but they are costly to maintain, poorly documented and hard to change. Replacing them outright is risky and expensive.',
      whatTitle: 'What re-engineering does',
      what: 'We assess your system, identify what to change, and give you a blueprint that fits into the existing system so the business keeps running. Our teams have long experience extracting business logic from legacy systems and moving it to modern platforms such as .NET and Java.',
    },
    offer: {
      title: 'What we do',
      lead: 'Every kind of modernization, from a new interface to a full re-architecture.',
      items: [
        { icon: 'network', title: 'Re-architecting', text: 'Restructure the application for scale, performance and maintainability.' },
        { icon: 'server', title: 'Platform transition', text: 'Move to a new platform or software delivery model, including the cloud.' },
        { icon: 'languages', title: 'Language conversion', text: 'Convert code to a modern language, retaining the business logic.' },
        { icon: 'database', title: 'Porting and data migration', text: 'Move code and data to new environments, validated at every step.' },
        { icon: 'monitor', title: 'Technology and UI upgrade', text: 'Modern, user-friendly interfaces on top of proven logic.' },
        { icon: 'workflow', title: 'Enterprise application integration', text: 'Connect the modernized system to the rest of your software.' },
      ],
    },
    steps: [
      { title: 'Assess', text: 'Assess the application, its problems and your goals after migration.' },
      { title: 'Transfer knowledge', text: 'Learn the system from your team and its code, and document it.' },
      { title: 'Choose the technology', text: 'Research and select the target platform and technology.' },
      { title: 'Specify and plan', text: 'Detailed specifications from the data domain, and a system plan.' },
      { title: 'Implement', text: 'Build, migrate and document the new system.' },
      { title: 'Optimize', text: 'Tune and optimize the new system after it goes live.' },
    ],
    blocks: [
      {
        kind: 'groups', id: 'considerations', nav: 'Before you start', eyebrow: 'Before you start', surface: true,
        title: 'What we look at before recommending a path',
        groups: [
          { title: 'Considerations', items: ['Business problems with the current way of working', 'Your goals after the migration', 'The processes the re-engineered application will serve', 'What stakeholders expect to gain'] },
          { title: 'Also part of the work', items: ['Code restructuring', 'Re-documentation', 'Legacy system and application re-engineering', 'Migration to a new software delivery model'] },
        ],
      },
      {
        kind: 'groups', id: 'targets', nav: 'Target technology', eyebrow: 'Target technology',
        title: 'What we modernize to',
        lead: 'Current platforms with long support lives, chosen to fit your team and your other systems.',
        groups: [
          { title: 'Platforms', items: ['.NET (current LTS)', 'Java and Spring Boot', 'Node.js and Python'] },
          { title: 'Architecture', items: ['Modular services and microservices', 'REST and GraphQL APIs', 'Event-driven integration with Kafka'] },
          { title: 'Interfaces', items: ['React and Angular web apps', 'Mobile apps with Flutter', 'Accessible, responsive design'] },
          { title: 'Infrastructure', items: ['Docker and Kubernetes', 'AWS, Azure and Google Cloud', 'CI/CD pipelines'] },
        ],
      },
    ],
    benefits: {
      title: 'What modernization helps you do',
      items: ['Avoid the cost of an entirely new system', 'Scale to a larger user base', 'Fix operational and performance issues', 'Make the system easier to maintain and change', 'Remove licensing and support problems with old technology', 'Lower the cost of a poorly documented legacy system'],
    },
    cases: ['triune'],
    related: ['cloud-consulting', 'custom-software-development', 'devops', 'application-maintenance'],
    faq: [
      { q: 'Should we modernize or replace our system?', a: 'If the business logic is sound, modernizing is usually cheaper and less risky than replacing. If the process itself has to change, a new system may be better. We assess both and recommend one.' },
      { q: 'Will the business be disrupted?', a: 'We plan for uninterrupted operation, for example by migrating module by module and running old and new in parallel before switching over.' },
      { q: 'Our system has no documentation. Can you still work on it?', a: 'Yes. Knowledge transfer and re-documentation are part of the work: we learn the system from your team and the code itself.' },
      { q: 'Which technologies do you modernize to?', a: 'Commonly .NET and Java, on premise or in the cloud. The target depends on your team, your other systems and your plans.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'cloud-consulting',
    name: 'Cloud consulting & support',
    short: 'Cloud',
    icon: 'cloud',
    group: 'modernize',
    summary: 'Cloud strategy, AWS migration, hybrid cloud, managed hosting and 24/7 infrastructure monitoring.',
    seoTitle: 'Cloud consulting, AWS migration and managed cloud support',
    description: 'Codea plans and runs cloud migrations to AWS and other platforms, builds hybrid cloud environments, and manages servers, hosting and infrastructure with 24/7 monitoring.',
    title: 'Move to the cloud, and keep it running well',
    lead: 'Cloud strategy, migration and day-to-day support: from choosing public, private or hybrid cloud to monitoring, backups and cost control once you are there.',
    cta: 'Plan your cloud move',
    screen: {
      url: 'Cloud operations',
      title: 'Production environment · AWS',
      meta: 'Managed by Codea · 24/7 monitoring',
      kpis: [
        { label: 'Uptime (30 days)', value: '99.98%', note: 'Within SLA' },
        { label: 'Monthly spend', value: '−18%', note: 'After rightsizing' },
        { label: 'Backups', value: 'OK', note: 'Last 02:00' },
      ],
      head: ['Resource', 'Check', 'Status'],
      rows: [
        ['Web servers (4)', 'CPU, memory, disk', 'ok:Healthy'],
        ['Database cluster', 'Replication lag', 'ok:Healthy'],
        ['Nightly backup', 'Restore test', 'ok:Passed'],
        ['Storage bucket', 'Unused volumes', 'warn:Review'],
        ['Security patches', '3 pending', 'info:Scheduled'],
      ],
    },
    intro: {
      problem: 'Moving to the cloud is not a single decision. Which model, which applications first, how to avoid downtime and how to stop costs creeping up all need answers.',
      whatTitle: 'What we do',
      what: 'We cover the full lifecycle, from the first assessment to running the infrastructure. As an AWS Consulting Partner, we have AWS-certified engineers for architecture, development, data migration and operations.',
    },
    offer: {
      title: 'What we do',
      lead: 'Consulting, migration and managed support for public, private and hybrid cloud.',
      items: [
        { icon: 'compass', title: 'Cloud strategy', text: 'Assess your infrastructure and choose public, private or hybrid cloud, and what to move first.' },
        { icon: 'cloud-upload', title: 'Cloud migration', text: 'Cloud-to-cloud moves, workload migration, validation and performance testing, with minimum downtime.' },
        { icon: 'boxes', title: 'SAP on AWS', text: 'SAP migrations to AWS from on premise, private or public cloud, plus SAP upgrades and release management.' },
        { icon: 'git-merge', title: 'Hybrid cloud', text: 'Hybrid deployments that cover security, compliance and policy, in step with your internal IT team.' },
        { icon: 'piggy-bank', title: 'Cost optimization', text: 'Licensing based on use, cost allocation by team, and removal of waste.' },
        { icon: 'activity', title: 'Managed cloud and IT', text: '24/7 monitoring, backups, patching, hardening and SLA-based support for servers and hosting.' },
      ],
    },
    steps: [
      { title: 'Assess', text: 'Review your current infrastructure and applications.' },
      { title: 'Design', text: 'Architecture, migration plan, redeployment steps and maintenance roadmap.' },
      { title: 'Migrate', text: 'Move workloads in the right order, validate and test performance.' },
      { title: 'Operate', text: 'Monitor, automate, back up and protect the environment day to day.' },
      { title: 'Optimize', text: 'Dashboards on usage and cost, and changes to cut waste.' },
    ],
    blocks: [
      // the old cloud consulting page's "Cloud migration" and "Hybrid cloud & product development" sections, with its photos
      {
        kind: 'features', id: 'migration', nav: 'Migration', eyebrow: 'Cloud migration and hybrid cloud',
        title: 'From the first move to a cloud that runs itself',
        rows: [
          { photo: 'services/cloud-migration.jpg', alt: 'A glowing cloud on a computer chip', eyebrow: 'Cloud migration',
            title: 'A move to the cloud with zero business impact',
            text: ['Public, private or hybrid? Our work often starts by finding out which suits you, and the order in which applications and environments should move. Using proven tools and templates designed for specific workloads, we deliver complex migrations in a coordinated way, cost-effectively and with minimum downtime.'],
            lists: [
              { title: 'Migration services', items: ['Cloud-to-cloud moves', 'Migration of workloads', 'Validation and performance testing', 'Operations run books', 'A migration factory, from assessment to application testing'] },
              { title: 'SAP on AWS', items: ['SAP heterogeneous migration', 'On-premise, private or public cloud to AWS', 'SAP release, version and EHP upgrades', 'Support package stack updates'] },
            ] },
          { photo: 'services/cloud-hybrid.png', contain: true, alt: 'An illustration of layered cloud platforms', eyebrow: 'Hybrid cloud and product development',
            title: 'Hybrid cloud, run in step with your IT team',
            text: ['Workload monitoring, process automation, logs, backup and disaster recovery keep the environment healthy and catch failures before they reach the business. Our hybrid deployments cover security, compliance and policy, and our AWS-certified team manages your infrastructure alongside your internal IT team.'],
            lists: [{ title: 'Hybrid cloud services', items: ['Workload monitoring', 'Process automation', 'Logs, backup and disaster recovery', 'Security, compliance and policy', 'A tailored cloud adoption roadmap', 'Products built for native or hybrid cloud'] }] },
        ],
      },
      {
        kind: 'groups', id: 'managed-it', nav: 'Managed support', eyebrow: 'Managed cloud and IT', surface: true,
        title: 'Day-to-day support for your infrastructure',
        lead: 'A predictable monthly fee for monitoring and support that complements your in-house IT team.',
        // the old IT infrastructure page's managed IT graphic and its list of benefits
        arc: {
          label: 'Managed IT services',
          segments: [
            { id: 'central', icon: 'server-cog', label: 'Centralized services', items: ['Patch management', 'Asset monitoring and remediation', 'Cloud services management', 'Antivirus and antimalware management', 'Backup management', 'Scripting and automation'] },
            { id: 'admin', icon: 'settings', label: 'System administration', items: ['Technology standards', 'Vendor best practices', 'Asset management', 'System documentation', 'Third-party vendor management', 'Scheduled technology check-ups'] },
            { id: 'reactive', icon: 'headset', label: 'Reactive support', items: ['Help desk', 'On-site support', 'Cloud services support', 'How-to documentation', 'Customer portal', 'Rapid remote support'] },
            { id: 'vcio', icon: 'compass', label: 'Virtual CIO', items: ['Quarterly business reviews', 'Technology roadmaps', 'IT budget planning', 'Business continuity planning', 'Vendor and application selection', 'Risk assessment'] },
          ],
          values: ['A predictable, fixed monthly fee', '24/7/365 monitoring', 'Enterprise-level support, cost-effectively', 'Less downtime', 'No more break-fix: problems prevented, not just fixed'],
        },
        groups: [
          { title: 'Cloud systems support', items: ['User and resource administration', 'Storage and network administration', 'System hardening and performance tuning', 'Backup management and upgrades'] },
          { title: 'Hosting and SaaS support', items: ['Provisioning and performance monitoring', 'Security and vulnerability monitoring, patching', 'SLA-based response and resolution', 'Disaster recovery and high availability'] },
          { title: '24/7 monitoring', items: ['Windows, Linux, VMware and Docker', 'SQL Server, IIS, Exchange, Active Directory', 'Files, logs, URLs and ports', 'Alerts by SMS, email, Slack or PagerDuty'] },
          { title: 'Virtual machines', items: ['VM provisioning and configuration', 'Recovery from boot and service errors', 'Abuse, phishing and blacklisting protection', 'Backups and node health monitoring'] },
        ],
      },
      {
        kind: 'cards', id: 'platforms', nav: 'Platforms', eyebrow: 'Platforms',
        title: 'Platforms we support',
        items: [
          { name: 'Amazon Web Services', tag: 'AWS Consulting Partner', text: 'Architecture, migration and operations on AWS, including SAP on AWS.' },
          { name: 'Microsoft Azure', text: 'Azure environments and hybrid set-ups with on-premise systems.' },
          { name: 'Google Cloud', text: 'Workloads, data and analytics on Google Cloud.' },
          { name: 'Containers', text: 'Docker and Kubernetes, including Amazon EKS and Azure AKS.' },
          { name: 'Infrastructure as code', text: 'Terraform and AWS CloudFormation, so environments are repeatable.' },
          { name: 'Private and hybrid cloud', text: 'VMware, OpenStack and CloudStack, plus DigitalOcean and Linode.' },
        ],
      },
    ],
    benefits: {
      title: 'Our cloud work is built for',
      items: ['Security', 'Reliability', 'Scalability', 'Cost-effectiveness'],
    },
    cases: ['travel-platform', 'contract-catering'],
    related: ['devops', 'application-modernization', 'cybersecurity', 'application-maintenance'],
    faq: [
      { q: 'Public, private or hybrid cloud: which is right for us?', a: 'It depends on your applications, data and compliance needs. Choosing the model, and the order in which to move applications, is usually where our work starts.' },
      { q: 'How do you avoid downtime during migration?', a: 'We migrate in a planned order using tested templates and tools, validate and performance-test each workload, and switch over only when it is ready.' },
      { q: 'Can you manage our cloud after the migration?', a: 'Yes. We provide 24/7 monitoring, backups, patching, hardening and SLA-based support, for a predictable monthly fee.' },
      { q: 'How do you secure cloud environments?', a: 'Hardening, patching and security monitoring are part of managed support. For deeper reviews, our cybersecurity team runs cloud security assessments and penetration tests.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'devops',
    name: 'DevOps',
    short: 'DevOps',
    icon: 'infinity',
    group: 'modernize',
    summary: 'Automated build, test and release pipelines, toolchain integration and DevOps as a managed service.',
    seoTitle: 'DevOps services: CI/CD, automation and managed DevOps',
    description: 'Codea helps teams release software faster and more reliably: DevOps quick-start, toolchain integration, continuous deployment, managed DevOps and training on Microsoft, IBM and open-source tools.',
    title: 'Release software faster, and with confidence',
    lead: 'DevOps automates the work between development and IT operations, so your team can build, test and release software quickly and reliably.',
    cta: 'Talk to a DevOps engineer',
    screen: {
      url: 'Pipeline',
      title: 'customer-portal · main',
      meta: 'Build, test and deploy',
      kpis: [
        { label: 'Deploys this week', value: '14', note: 'All automated' },
        { label: 'Lead time', value: '42 min', note: 'Commit to live' },
        { label: 'Failed changes', value: '1', note: 'Rolled back', down: true },
      ],
      head: ['Run', 'Stage', 'Time', 'Status'],
      rows: [
        ['#1284', 'Deploy to production', '6 min', 'ok:Passed'],
        ['#1284', 'Integration tests', '11 min', 'ok:Passed'],
        ['#1284', 'Security scan', '4 min', 'ok:Passed'],
        ['#1283', 'Unit tests', '3 min', 'ok:Passed'],
        ['#1282', 'Deploy to staging', '5 min', 'warn:Rolled back'],
      ],
    },
    intro: {
      problem: 'When releases are manual, they are slow and risky. Teams batch changes, problems pile up, and every release becomes an event.',
      whatTitle: 'What we do',
      what: 'We bring the processes, tools and experience to automate how software is built, tested and released, and to keep your DevOps platform running and up to date as your needs change.',
    },
    offer: {
      title: 'What we do',
      lead: 'From a quick start to running DevOps for you.',
      items: [
        { icon: 'rocket', title: 'QuickStart', text: 'A fast, low-risk introduction of DevOps into your development process.' },
        { icon: 'link', title: 'Toolchain integration', text: 'Connect your tools into one complete DevOps toolchain with continuous integration and automation.' },
        { icon: 'send', title: 'Continuous deployment', text: 'Step-by-step support to automate deployment for long-running projects.' },
        { icon: 'settings-2', title: 'Managed DevOps', text: 'We run the tools and infrastructure so your team can use DevOps without maintaining it.' },
        { icon: 'wrench', title: 'Tool enhancement', text: 'Custom plugins and changes that keep your DevOps platform current.' },
        { icon: 'graduation-cap', title: 'Training', text: 'Classroom and hands-on training for your team in DevOps tools and methods.' },
      ],
    },
    steps: [
      { title: 'Review', text: 'Look at how you build, test and release today, and where time is lost.' },
      { title: 'Design the pipeline', text: 'Agree the toolchain, environments and quality gates.' },
      { title: 'Automate', text: 'Build the pipeline, integrate the tools and automate infrastructure.' },
      { title: 'Train', text: 'Hand over with training so your team owns the new way of working.' },
      { title: 'Run and improve', text: 'Operate it for you, or support your team as it grows.' },
    ],
    blocks: [
      // the old DevOps page's only image: development, QA and IT operations overlapping into DevOps
      {
        kind: 'venn', id: 'devops-venn', nav: 'What DevOps is', eyebrow: 'What DevOps is',
        title: 'Where development, testing and operations meet',
        lead: 'DevOps joins three teams that used to hand work over the wall to each other into one automated way of shipping software.',
        venn: {
          label: 'Parts of DevOps',
          parts: [
            { id: 'dev', label: 'Development', text: 'Every change is merged and built automatically, so new work reaches testing within minutes, not weeks.', items: ['Version control and branching', 'Automated builds on every change', 'Code review before merge'] },
            { id: 'qa', label: 'Quality assurance', text: 'Tests and checks run in every pipeline, so problems are caught before they reach your users.', items: ['Automated tests in every pipeline', 'Code analysis with SonarQube', 'Dependency and container scanning'] },
            { id: 'ops', label: 'IT operations', text: 'Infrastructure as code, automated deployments and monitoring keep every environment consistent and visible.', items: ['Terraform, Ansible and containers', 'Automated, repeatable deployments', 'Monitoring and alerts'] },
            { id: 'devops', label: 'DevOps', text: 'Where the three meet: one automated pipeline from commit to production, owned together by the people who build and run the software.', items: ['Continuous integration', 'Continuous delivery', 'Shared ownership of releases'] },
          ],
        },
      },
      {
        kind: 'groups', id: 'tools', nav: 'Tools', eyebrow: 'Tools', surface: true,
        title: 'Tools and platforms',
        lead: 'We work with the tools you already have where we can, and add what is missing. Microsoft, IBM and open-source ecosystems.',
        groups: [
          { title: 'CI/CD', items: ['GitHub Actions', 'GitLab CI', 'Azure DevOps', 'Jenkins'] },
          { title: 'Containers and infrastructure', items: ['Docker and Kubernetes', 'Terraform', 'Ansible, Chef, Puppet, SaltStack'] },
          { title: 'Quality and security', items: ['Automated tests in every pipeline', 'SonarQube code analysis', 'Dependency and container scanning'] },
          { title: 'Monitoring and alerts', items: ['Prometheus and Grafana', 'Elastic (ELK) logging', 'Alerts by Slack, PagerDuty, SMS or email'] },
        ],
      },
    ],
    benefits: {
      title: 'What DevOps changes',
      items: ['Smaller, more frequent releases', 'Fewer failed changes, and faster recovery', 'Less manual work between development and operations', 'Teams that spend time building, not deploying'],
    },
    cases: [],
    related: ['cloud-consulting', 'software-testing', 'application-modernization', 'application-maintenance'],
    faq: [
      { q: 'We are new to DevOps. Where should we start?', a: 'Our QuickStart introduces DevOps into one team or product with minimum risk, then expands from there.' },
      { q: 'Do we have to replace our current tools?', a: 'Usually not. We integrate the tools you already use into one toolchain and add what is missing.' },
      { q: 'Can you run DevOps for us?', a: 'Yes. With DevOps as a managed service, we provide and run the tools and infrastructure; your team uses them.' },
      { q: 'Does DevOps include security?', a: 'Security checks can run as part of the pipeline. Our cybersecurity team can also test the applications and infrastructure you release.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'software-testing',
    name: 'Software testing & QA',
    short: 'Testing & QA',
    icon: 'bug',
    group: 'support',
    summary: 'Functional, performance, security, automated, mobile and cloud testing, finding defects before your users do.',
    seoTitle: 'Software testing and QA services',
    description: 'Codea tests software before it reaches your users: functional, performance, security, automated, mobile and cloud testing, as a project or turnkey service.',
    title: 'Find the defects before your users do',
    lead: 'Functional, performance, security and automated testing that catches problems early, when they are cheapest to fix.',
    cta: 'Get a testing quote',
    screen: {
      url: 'Test run',
      title: 'Release 4.1 · regression',
      meta: 'Automated and manual · web and mobile',
      kpis: [
        { label: 'Test cases', value: '1,286', note: 'Run' },
        { label: 'Passed', value: '96.4%', note: '+3.1% vs 4.0' },
        { label: 'Defects open', value: '9', note: '1 critical', down: true },
      ],
      head: ['Suite', 'Type', 'Result', 'Status'],
      rows: [
        ['Checkout flow', 'Automated', '212/212', 'ok:Passed'],
        ['User roles', 'Automated', '148/150', 'warn:2 failed'],
        ['Peak load (2,000 users)', 'Performance', 'p95 1.4 s', 'ok:Passed'],
        ['Android 12–15', 'Mobile', '96/98', 'warn:2 failed'],
        ['Input validation', 'Security', '0 high', 'ok:Passed'],
      ],
    },
    intro: {
      problem: 'Defects found late are expensive: in production they cause outages, lost sales and support costs. Testing takes up a large part of any software project for good reason.',
      whatTitle: 'What we do',
      what: 'We find errors early, report them clearly and help fix them, so your software performs as it should and defects do not turn into system outages. Our teams bring more than 1 million hours of testing experience across industries and countries.',
    },
    offer: {
      title: 'What we do',
      lead: 'A full range of testing services, one at a time or as a turnkey service.',
      items: [
        { icon: 'list-checks', title: 'Functional testing', text: 'Requirements analysis, test execution, defect reporting and guidance to management.' },
        { icon: 'gauge', title: 'Performance testing', text: 'Load and speed testing against your performance requirements.' },
        { icon: 'shield-check', title: 'Security testing', text: 'Testing for vulnerabilities, backed by our cybersecurity team.' },
        { icon: 'bot', title: 'Test automation', text: 'Automated regression tests that run on every release.' },
        { icon: 'smartphone', title: 'Mobile and cloud testing', text: 'Apps tested across devices and cloud environments.' },
        { icon: 'package-check', title: 'Turnkey testing', text: 'We take on the whole testing effort and deliver a product ready to release.' },
      ],
    },
    steps: [
      { title: 'Analyze requirements', text: 'Understand what the software must do and what matters most.' },
      { title: 'Plan', text: 'Test strategy, environments and what to automate.' },
      { title: 'Test', text: 'Run functional, performance, security and device tests.' },
      { title: 'Report', text: 'Clear defect reports your developers can act on.' },
      { title: 'Retest and automate', text: 'Confirm fixes and add regression tests for next time.' },
    ],
    blocks: [
      {
        kind: 'groups', id: 'tools', nav: 'Tools', eyebrow: 'Tools', surface: true,
        title: 'Tools we test with',
        groups: [
          { title: 'Web automation', items: ['Playwright', 'Selenium', 'Cypress'] },
          { title: 'Mobile', items: ['Appium', 'Real-device clouds such as BrowserStack', 'iOS and Android emulators'] },
          { title: 'API and performance', items: ['Postman', 'Apache JMeter', 'k6'] },
          { title: 'Test management', items: ['Jira', 'TestRail', 'Results in your CI/CD pipeline'] },
        ],
      },
    ],
    benefits: {
      title: 'What you gain',
      items: ['Fewer defects reaching production', 'Lower support costs', 'Faster, more predictable releases', 'Better performance under real load', 'Happier users and customers', 'Higher return on your software investment'],
    },
    cases: [],
    related: ['cybersecurity', 'devops', 'custom-software-development', 'application-maintenance'],
    faq: [
      { q: 'Can you test software that someone else built?', a: 'Yes. We test applications whoever built them, and can work alongside your developers or vendor.' },
      { q: 'Manual or automated testing?', a: 'Both. Automated tests suit regression checks that run on every release; manual testing suits new features, usability and edge cases. We recommend the mix for your product.' },
      { q: 'What is the difference between security testing and VAPT?', a: 'Security testing as part of QA checks the application for common weaknesses. VAPT is a full penetration test by our cybersecurity team that tries to exploit them, with a formal report.' },
      { q: 'Do you test mobile apps?', a: 'Yes, across devices and operating system versions, and in cloud environments.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'application-maintenance',
    name: 'Application maintenance',
    short: 'Maintenance & support',
    icon: 'life-buoy',
    group: 'support',
    summary: 'Patches, upgrades, enhancements, performance tuning and 24/7 monitoring for the applications you run.',
    seoTitle: 'Application maintenance and support services',
    description: 'Codea maintains and supports business applications: fixes, patches, upgrades, security and functional enhancements, performance tuning and 24/7 availability monitoring.',
    title: 'Software should never be delivered and then left alone',
    lead: 'Ongoing maintenance and support that keeps your applications available, secure and up to date, from patches to new features.',
    cta: 'Talk about support',
    screen: {
      url: 'Support desk',
      title: 'Application support · this month',
      meta: 'SLA-based · 24/7 monitoring',
      kpis: [
        { label: 'Availability', value: '99.95%', note: 'Within SLA' },
        { label: 'Tickets closed', value: '63', note: '4 open' },
        { label: 'Avg. response', value: '22 min', note: 'Priority 1' },
      ],
      head: ['Ticket', 'Type', 'Priority', 'Status'],
      rows: [
        ['Report timeout at month end', 'Performance', 'P2', 'ok:Resolved'],
        ['OS security patch', 'Patch', 'P2', 'ok:Applied'],
        ['New VAT rate', 'Enhancement', 'P3', 'info:In test'],
        ['Framework upgrade', 'Upgrade', 'P3', 'info:Scheduled'],
        ['Login error for one branch', 'Incident', 'P1', 'warn:In progress'],
      ],
    },
    intro: {
      problem: 'Businesses change: new processes, priorities and budgets, and new versions of the platforms your software runs on. The original vendor is not always available or affordable to keep up.',
      whatTitle: 'What we do',
      what: 'We provide end-to-end support, from day-to-day maintenance to performance management, and can supply people to manage your systems. We watch for new releases and suggest what to do before they affect you.',
    },
    offer: {
      title: 'What we do',
      lead: 'Reactive and proactive support, at the service level you need.',
      items: [
        { icon: 'ticket', title: 'Incident support', text: 'A ticketing service that fixes problems case by case, within agreed service levels.' },
        { icon: 'download', title: 'Patches and upgrades', text: 'Install patches and upgrade frameworks and platforms without disrupting users.' },
        { icon: 'sparkles', title: 'Enhancements', text: 'Functional and security enhancements as your business changes.' },
        { icon: 'gauge', title: 'Performance tuning', text: 'Tune for your technical, concurrency and business performance goals.' },
        { icon: 'activity', title: '24/7 monitoring', text: 'Service-level monitoring that keeps your application available around the clock.' },
        { icon: 'radar', title: 'Release watch', text: 'We track upcoming platform and vendor releases and advise you before they arrive.' },
      ],
    },
    steps: [
      { title: 'Take over', text: 'Learn the application, its code and its environment from you or the previous vendor.' },
      { title: 'Agree service levels', text: 'Response and resolution times, hours of cover and how we report.' },
      { title: 'Monitor', text: 'Watch availability and performance around the clock.' },
      { title: 'Fix and improve', text: 'Resolve incidents, apply patches and deliver enhancements.' },
      { title: 'Advise', text: 'Plan ahead for upgrades and new releases.' },
    ],
    // the old maintenance page's Solve / Optimize / Grow support model, as an interactive staircase
    blocks: [
      {
        kind: 'tiers', id: 'support-model', nav: 'Support model', eyebrow: 'Support model', surface: true,
        title: 'Solve, optimize, grow',
        lead: 'Support that goes beyond fixing what breaks: we resolve issues fast, keep your systems healthy before problems start, and help you plan what comes next.',
        tiers: [
          { id: 'solve', icon: 'life-buoy', label: 'Solve', title: 'Fast-response helpdesk support',
            text: 'When something goes wrong, help is a call, chat or ticket away.',
            groups: [{ items: ['24/7 helpdesk support', 'Remote and chat support', 'On-site support', '24/7 client support portal', 'How-to questions answered', 'Emergency response'] }] },
          { id: 'optimize', icon: 'gauge', label: 'Optimize', title: 'Proactive IT management',
            text: 'We watch your systems around the clock and fix problems before your users notice them.',
            groups: [
              { title: 'Monitoring and maintenance', items: ['24/7 monitoring and alerting', 'Security and patch updates', 'Problem resolution around the clock', 'Desktop and server optimization', 'Antivirus and antispam protection', 'Network health reporting'] },
              { title: 'Best-practice assessment', items: ['Scheduled on-site visits', 'Technology checklist', 'Security policy and procedure review', 'Network documentation', 'Inventory and asset management', 'Monthly performance reporting'] },
            ] },
          { id: 'grow', icon: 'trending-up', label: 'Grow', title: 'Strategic guidance',
            text: 'A technology partner at the table when you plan, not only when something breaks.',
            groups: [{ items: ['A dedicated virtual CIO (vCIO)', 'Quarterly IT meetings and consulting', 'Technology review and recommendations', 'Budget planning', 'Organizational efficiency initiatives', 'Regulatory compliance consulting', 'Business risk identification'] }] },
        ],
      },
    ],
    benefits: {
      title: 'What you gain',
      items: ['Fewer outages and faster recovery', 'Applications that keep up with your business', 'No surprises from vendor and platform updates', 'Predictable support costs'],
    },
    cases: ['triune', 'contract-catering'],
    related: ['application-modernization', 'cloud-consulting', 'software-testing', 'staff-augmentation'],
    faq: [
      { q: 'Can you support software you did not build?', a: 'Yes. We start by learning the application, its code and environment, from your team or the previous vendor.' },
      { q: 'What service levels do you offer?', a: 'Service levels, including response times and hours of cover, are agreed with you. We offer 24/7 availability monitoring.' },
      { q: 'Do you only fix problems, or also add features?', a: 'Both. We handle incidents and also deliver enhancements, upgrades and performance improvements.' },
      { q: 'Can you provide people to run our systems?', a: 'Yes. We can provide dedicated resources to manage your IT systems, or see staff augmentation for engineers who join your team.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'staff-augmentation',
    name: 'Staff augmentation',
    short: 'Dedicated engineers',
    icon: 'user-plus',
    group: 'support',
    summary: 'Skilled, vetted engineers who join your team, starting with a one-month trial.',
    seoTitle: 'Staff augmentation: dedicated developers and engineers',
    description: 'Add skilled, vetted engineers to your team with Codea staff augmentation. Start with a one-month trial, with transparent pricing and no hidden fees.',
    title: 'Add skilled engineers to your team, fast',
    lead: 'Vetted developers and engineers who join your team and work your way, without the cost and delay of hiring. Start with a one-month trial.',
    cta: 'Request engineers',
    screen: {
      url: 'Your extended team',
      title: 'Dedicated team · 4 engineers',
      meta: 'Trial month · week 3',
      kpis: [
        { label: 'Engineers', value: '4', note: '2 more requested' },
        { label: 'Hours overlap', value: '4 h', note: 'Per working day' },
        { label: 'Trial', value: 'Week 3', note: 'Of 4' },
      ],
      head: ['Role', 'Skills', 'Status'],
      rows: [
        ['Senior full-stack developer', 'React, .NET, SQL', 'ok:Active'],
        ['Mobile developer', 'Flutter, Kotlin', 'ok:Active'],
        ['QA engineer', 'Selenium, API tests', 'ok:Active'],
        ['DevOps engineer', 'AWS, Docker', 'ok:Active'],
        ['Data engineer', 'Python, Spark', 'info:Interviewing'],
      ],
    },
    intro: {
      problem: 'Hiring takes months, workloads do not wait, and a skills gap in your team can stall a whole project.',
      whatTitle: 'How it works',
      what: 'We provide engineers who are skilled and trained for the job you need done. They work as part of your team, under your management and your methods, while we take care of employment and administration. More than 200 clients have extended their teams with us.',
    },
    offer: {
      title: 'Why teams choose Codea',
      lead: 'A low-risk way to grow your team.',
      items: [
        { icon: 'flag', title: 'Easy kick-off', text: 'Start with a one-month trial, with a minimum of two dedicated engineers, and see how they work before you commit.' },
        { icon: 'user-check', title: 'Handpicked engineers', text: 'Specialists across many domains and technologies, selected through a strict recruitment process and matched to your project. We can fill short-term roles with up to 50 experts a month.' },
        { icon: 'receipt', title: 'Transparent cooperation', text: 'An agreement built on trust, with clear records of costs and no hidden fees or surcharges.' },
        { icon: 'building', title: 'Productive workplace', text: 'We handle the organizational side, so the team can focus on delivering results for you.' },
      ],
    },
    steps: [
      { title: 'Tell us what you need', text: 'Roles, skills, seniority, time zone overlap and how long.' },
      { title: 'Meet candidates', text: 'We shortlist engineers; you interview and choose.' },
      { title: 'Start the trial', text: 'One month with at least two engineers, working in your team.' },
      { title: 'Scale up or down', text: 'Keep, add or change engineers as your workload changes.' },
    ],
    blocks: [
      {
        kind: 'compare', id: 'compare', nav: 'Compare models', eyebrow: 'Compare models', surface: true,
        title: 'Staff augmentation compared with other models',
        lead: 'Each model suits a different situation. Here is how they differ.',
        cols: ['Staff augmentation', 'Managed services', 'Your own R&D center'],
        // photos and descriptions from the old page's model tabs
        models: [
          { photo: 'services/staff-team.jpg', alt: 'A smiling team of colleagues gathered together', text: 'You choose the engineers, fill short-term gaps and manage them your way. We take care of employment and administration, so you can focus on the core work.' },
          { photo: 'services/staff-managed.jpg', alt: 'Two developers reviewing code across several monitors', text: 'A provider takes over whole IT functions and makes the day-to-day decisions, within the framework your business sets.' },
          { photo: 'services/staff-rd.jpg', alt: 'A developer working on a laptop with code on screen', text: 'You open your own center abroad: you study the country’s legal system and culture, carry the risk yourself and need at least ten professionals to start.' },
        ],
        rows: [
          { label: 'Who manages the work', cells: ['You, with your methods', 'The provider, within your framework', 'You'] },
          { label: 'Who handles hiring and admin', cells: ['Codea', 'The provider', 'You, including local law and culture'] },
          { label: 'Best for', cells: ['Filling skills gaps and short-term needs', 'Handing over whole IT functions', 'Long-term, large in-house capacity'] },
          { label: 'Minimum size', cells: ['Two engineers for the trial', 'Agreed per contract', 'Typically ten or more professionals'] },
          { label: 'Risk to you', cells: ['Low: one-month trial', 'Medium: less direct control', 'High: you carry all of it'] },
        ],
      },
    ],
    cases: [],
    related: ['custom-software-development', 'application-maintenance', 'devops', 'software-testing'],
    faq: [
      { q: 'How does the one-month trial work?', a: 'You start with a minimum of two dedicated engineers for one month. It lets you see how they work before deciding to continue.' },
      { q: 'Who manages the engineers?', a: 'You do. They work as part of your team, with your tools and methods. We handle employment, administration and replacements.' },
      { q: 'What skills can you provide?', a: 'Developers and engineers across web, mobile, cloud, DevOps, data and QA, among others. Tell us the roles you need and we will match candidates.' },
      { q: 'Are there hidden fees?', a: 'No. Costs are agreed up front and recorded transparently, with no hidden fees or surcharges.' },
    ],
  },
];

export const serviceBySlug = (slug: string) => {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service "${slug}"`);
  return s;
};

/** The cybersecurity hub, shown as a card alongside the software services. */
export const cyberCard = {
  slug: 'cybersecurity',
  name: 'Cybersecurity',
  icon: 'shield-check',
  group: 'support' as Group,
  summary: 'Penetration testing (VAPT), security assessments, managed SOC, SIEM, compliance and cloud security.',
  href: '/services/cybersecurity/',
};

/** Card data for any related slug, including the cybersecurity hub. */
export const relatedCard = (slug: string) => {
  if (slug === 'cybersecurity') return cyberCard;
  const s = serviceBySlug(slug);
  return { slug: s.slug, name: s.name, icon: s.icon, group: s.group, summary: s.summary, href: `/services/${s.slug}/` };
};

/** Options on the software enquiry form, in the same order as the services. */
export const interests = services.map((s) => s.short);

/** How clients can work with us (shown on the overview and service pages). TODO_CONFIRM with Codea. */
export const models: Step[] = [
  { title: 'Fixed-scope project', text: 'Agreed requirements, timeline and price. Best when the scope is clear.' },
  { title: 'Dedicated team', text: 'A team that works only on your product, month by month.' },
  { title: 'Staff augmentation', text: 'Engineers who join your team, starting with a one-month trial.' },
  { title: 'Ongoing support', text: 'Maintenance, monitoring and enhancements under agreed service levels.' },
];

/** Services from the old site that now live as sections of the pages above (for the overview and redirects). */
export const alsoCovered = [
  { name: 'E-commerce development', href: '/services/custom-software-development/#ecommerce', text: 'Part of custom software development' },
  { name: 'SAP implementation', href: '/services/enterprise-application-development/#sap', text: 'Part of enterprise application development' },
  { name: 'Internet of things (IoT)', href: '/services/enterprise-application-development/#iot', text: 'Part of enterprise application development' },
  { name: 'Data science', href: '/services/ai-development/#capabilities', text: 'Part of AI & data development' },
  { name: 'Robotic process automation', href: '/services/ai-development/', text: 'Part of AI & data development' },
  { name: 'Managed IT infrastructure', href: '/services/cloud-consulting/#managed-it', text: 'Part of cloud consulting & support' },
];
