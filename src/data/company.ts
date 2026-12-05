/**
 * Company pages (/company/…, /careers/). Facts come from the old site's Perspective, Innovation, CSR, Diversity,
 * Partners and Careers pages and the 2019 leadership announcement. TODO_CONFIRM items are listed in CONTENT-TODO.md.
 */
import type { ImageMetadata } from 'astro';
import { img } from './site';

const P = (f: string) => img('company/' + f);

/* ---------------------------------------------------------------- about */
export const about = {
  // "Codea in a nutshell" on the old Perspective page; 500+ clients and 6 countries are confirmed by Codea
  stats: [
    { value: 500, suffix: '+', label: 'Clients served' },
    { value: 600, suffix: '+', label: 'Projects delivered' },
    { value: 6, suffix: '', label: 'Countries we operate in' },
    { value: 200, suffix: '+', label: 'Client teams augmented' },
  ],
  pillars: [
    { icon: 'ship', title: 'Codea FR8 logistics ERP', text: 'Our flagship product runs forwarding, warehousing, transport, container freight stations and accounting in one system.', href: '/solutions/logistics-erp/' },
    { icon: 'code', title: 'Software engineering and IT', text: 'Custom software, AI, cloud, modernisation, testing and dedicated teams for clients in the US, UK and beyond.', href: '/services/' },
    { icon: 'shield-check', title: 'Cybersecurity', text: 'Penetration testing, security assessments, managed SOC, SIEM and compliance from our certified team.', href: '/services/cybersecurity/' },
    { icon: 'layout-grid', title: 'Industry software', text: 'ERP, retail, hospitality, healthcare, fleet and HR products for the industries we know best.', href: '/industries/' },
  ],
  timeline: [
    { year: '2008', text: 'Codea is founded in India, with its delivery hub in Kochi, Kerala.' },
    { year: '2009', text: 'Codea opens in the United States and the United Kingdom. The head office is in New York.' },
    { year: '2019', text: 'A three-year digital transformation engagement with NCFS Freight and Logistics, and an extended alliance with Triune for hospitality in the Middle East.', href: '/insights/news/' },
    { year: '2024', text: 'Codea builds an ERP for Kochi Salem Pipeline, a joint venture of Indian Oil Corporation and Bharat Petroleum.', href: '/case-studies/ksppl/' },
  ],
  values: [
    { photo: P('team-collab.jpg'), title: 'Truly agile. Awake when you are.', text: 'Our teams become an extension of yours, adapting to your needs. Offices in the US, UK and India keep us close to your working day.' },
    { photo: P('team-desk.jpg'), title: 'Always learning, always delivering', text: 'We combine agile and DevOps to keep process discipline without slowing down, and our people are committed to learning and sharing.' },
    { photo: P('team-review.jpg'), title: 'Flexible and collaborative', text: 'Big enough to deliver, small enough to stay flexible: attentive leadership and one team across consulting, engineering and operations.' },
  ],
  // "Bilingual teams solving complex challenges" on the old Perspective page
  teams: {
    title: 'Teams built around you',
    points: [
      'Each team is hand-selected for your needs, so it works together from day one',
      'We enjoy complex challenges: AI, machine learning, IoT and automation, ERP and apps',
      'More than 12 years of working with US-based clients',
      'Backed by Codea specialists in security, performance, DevOps and QA',
    ],
  },
  // the old Innovation page: the Spark Innovation Ecosystem and its three pillars
  innovation: {
    lead: 'The Spark Innovation Ecosystem (SIE) applies what comes next, beyond what Codea and its partners build in house. It draws on disruptive start-ups, academic research and frameworks from practitioners across industries and countries.',
    photo: P('sie-ecosystem.jpg'),
    photoAlt: 'A person using a mixed-reality headset in front of a floating app interface',
    items: [
      {
        id: 'lab', photo: P('sie-lab.jpg'), title: 'SIE Lab', kicker: 'A collaboration platform',
        text: 'An open platform built on a partnership between Codea, our enterprise customers and promising start-ups worldwide. Established enterprises are often slow to innovate; start-ups are fast but lack scale and distribution. SIE Lab bridges that gap.',
        points: ['Connects legacy and digital-native enterprises with disruptive start-ups', 'Codea brings the trust, deep understanding and distribution'],
      },
      {
        id: 'ignite', photo: P('sie-ignite.jpg'), title: 'Ignite Accelerator', kicker: 'Innovation on the fast track',
        text: 'Brings together universities, research institutes, consulates and industry bodies to find technologies, software and frameworks that are ready to be applied and commercialized.',
        points: ['Licensed technologies, innovation marketplaces and venture capital', 'Access to incubators, spin-outs and start-ups', 'A large network of global corporations'],
      },
      {
        id: 'cocreation', photo: P('sie-cocreation.jpg'), title: 'Co-creation Hub', kicker: 'Prototypes and pilots',
        text: 'Our innovation factory for strategic clients: custom-built proofs of concept, prototypes and pilots of disruptive solutions, in three steps.',
        steps: [
          { title: 'Scoping', text: 'Define complementary and disruptive solutions, and pinpoint the end customer’s needs.' },
          { title: 'Resourcing', text: 'Plan the effort and roles, the joint architecture, and which start-ups and solutions to bring in.' },
          { title: 'Executing', text: 'From ideation and requirements to solution design, delivery and go-to-market.' },
        ],
      },
    ] as { id: string; photo: ImageMetadata; title: string; kicker: string; text: string; points?: string[]; steps?: { title: string; text: string }[] }[],
  },
};

/* ---------------------------------------------------------------- leadership */
// TODO_CONFIRM: names and titles are from the May 2019 announcement. Current roles, photos and short bios needed.
// `text` and the CEO's `quote` are from the same announcement (old site's news page, 11 May 2019).
export const leaders: { name: string; role: string; text: string; quote?: string }[] = [
  { name: 'Jacob George', role: 'President and Chief Executive Officer', text: 'Leads Codea and its mission to help clients through their digital transformation.', quote: 'I am confident that this team will propel Codea’s growth globally.' },
  { name: 'Bino Jose', role: 'Enterprise Business, Strategic Partnerships and Alliances', text: 'Drives growth across our enterprise business verticals and strategic business units, and leads strategic partnerships and alliances. Previously Chief Strategy and Marketing Officer.' },
  { name: 'Jaison Jose', role: 'Chief of Partnerships and Alliances', text: 'Leads Codea’s partnerships and alliances.' },
  { name: 'Deepthi Jose', role: 'Head of Microsoft Technologies', text: 'Leads our Microsoft technology practice. Previously led Codea’s research and development.' },
  { name: 'Baby John', role: 'Head of Marketing', text: 'Leads marketing at Codea. Previously led strategic initiatives.' },
];

/* ---------------------------------------------------------------- CSR and diversity */
export const csr = {
  // photos from the old CSR page
  community: [
    { photo: P('csr-seminar.jpg'), alt: 'A packed university hall during a technology seminar', title: 'Tech seminars in universities', text: 'Our engineers deliver technology seminars for university students.' },
    { photo: P('csr-meetup.jpg'), alt: 'Attendees at round tables during a technology conference', title: 'Meetups and conferences', text: 'We host technology meetups and sponsor conferences.' },
    { photo: P('csr-workshop.jpg'), alt: 'A young woman with her arms outstretched against a sunset', title: 'Workshops for girls in school', text: 'Workshops with high school students, with a focus on women’s empowerment.' },
  ],
  environment: [
    'Waste sorting containers in every Codea location',
    'Reusable or biodegradable containers to cut waste',
    'Responsible disposal of batteries and contaminated materials',
    '700 trees planted in 2017 to offset carbon',
  ],
  diversity: [
    { title: 'Invest', text: 'We invest in our people, benchmarking our policies and procedures with regular reviews and meeting specialised training needs.' },
    { title: 'Initiate', text: 'We run programmes that help our people learn about different ethnicities, geographies and cultures, and see where they can help those in need.' },
    { title: 'Involve', text: '“Nobody brings change alone, but everyone can contribute.” We work with our employees to understand their needs and plan action together.' },
  ],
};

/* ---------------------------------------------------------------- partners */
export const partnerPrograms: { id: string; photo: ImageMetadata; title: string; text: string; points: string[] }[] = [
  {
    id: 'strategic', photo: P('partner-strategic.jpg'), title: 'Strategic partners',
    text: 'Grow into new technology areas with Codea behind you. Our partner-centric approach helps strategic partners expand their footprint and revenue.',
    points: ['Offer leading-edge technology solutions', 'Use our pre-sales, market research, consultants and development team', 'Grow revenue while keeping operating costs down', 'Build joint solutions with other partners'],
  },
  {
    id: 'business', photo: P('partner-business.jpg'), title: 'Business partners',
    text: 'Sell, resell and implement Codea software, including ERP, HRMS, AI, cloud and industrial IoT solutions, and take part in delivery, implementation and support.',
    points: ['Sell and resell Codea products', 'Implement and support them for your clients', 'Help shape new features and custom solutions'],
  },
  {
    id: 'development', photo: P('partner-development.jpg'), title: 'Development partners',
    text: 'Integrate your applications with Codea software to give clients a complete, connected solution.',
    points: ['Marketing and technical support', 'Access to product upgrades and demos', 'Technical documentation and tools'],
  },
  {
    id: 'consultants', photo: P('partner-consultant.jpg'), title: 'Certified consultants',
    text: 'For independent consultants, or consultants at a Codea business partner, who want to be certified to implement, install and support Codea software.',
    points: ['Certification on Codea products', 'The full Codea product catalogue', 'The same benefits as business partners'],
  },
];
export const partnerBenefits = [
  { icon: 'badge-check', title: 'Free to join', text: 'No up-front payment.' },
  { icon: 'graduation-cap', title: 'Training included', text: 'Technical and sales training.' },
  { icon: 'megaphone', title: 'Marketing support', text: 'Tailored marketing and content.' },
  { icon: 'coins', title: 'Commissions', text: 'Commissions and other incentives.' },
];

/* ---------------------------------------------------------------- careers */
export const careers = {
  why: [
    { icon: 'sprout', title: 'Grow with us', text: 'We look for passionate, talented people and help them grow, professionally and as socially responsible individuals.' },
    { icon: 'book-open', title: 'Keep learning', text: 'Training and development for the whole Codea community, and a culture of learning and sharing.' },
    { icon: 'globe', title: 'Work with global clients', text: 'Complex challenges in AI, ERP, logistics, apps and security, for clients in the US, UK, Middle East and India.' },
    { icon: 'heart-handshake', title: 'Belong', text: 'An equal opportunity employer with diversity and inclusion programmes, and volunteering in our communities.' },
  ],
  // TODO_CONFIRM: current openings (the old site still lists three roles from 2020) and a careers email address
  openings: [] as { title: string; place: string; type: string; href: string }[],
};
