/**
 * News releases: /insights/news/ and /insights/news/<slug>/. Text is from the old site's news pages
 * (event-details-01 to -03), with obvious typos fixed. Newest first.
 */
import type { ImageMetadata } from 'astro';
import { img } from './site';

export type NewsItem = {
  slug: string;
  date: string; // ISO
  place: string;
  title: string;
  summary: string;
  subhead?: string;
  img: ImageMetadata;
  body: string[];
  quote?: { text: string; by: string };
  bodyAfter?: string[];
  related?: { label: string; href: string };
  oldUrl: string;
};

export const news: NewsItem[] = [
  {
    slug: 'ncfs-digital-transformation',
    date: '2019-10-05',
    place: 'Los Angeles, California',
    title: 'Codea Technologies to enable digital transformation for NCFS Freight and Logistics',
    summary: 'A three-year engagement to re-engineer NCFS’s ERP applications, modernise its IT infrastructure and automate support and maintenance.',
    subhead: 'Codea to re-engineer the ERP applications, modernise the company’s IT infrastructure and implement a comprehensive automation model.',
    img: img('news/digital-transformation.jpg'),
    body: [
      'Codea Technologies Inc, a provider of digital transformation, consulting and business re-engineering services and solutions, today announced a strategic tie-up with NCFS, an industry leader in air and ocean freight operations, to manage the digitisation of its IT operations, including system re-engineering, infrastructure, data centre and applications.',
      'As part of the three-year contract, Codea will support NCFS’s digital transformation journey by implementing a comprehensive automation model for digital support and maintenance.',
    ],
    quote: {
      text: 'Logistics plays a definitive role in the movement of goods across the globe and will define the trade dynamics of the future. With effective tracking and logistics management, NCFS has been a pioneer in the country’s logistics sector. We are delighted to be partnering with them to accelerate their digital transformation. Codea’s proven expertise and wide array of digital solutions will help NCFS deliver superior connected experiences to its customers.',
      by: 'Deepthi Jose, Head of Microsoft Technologies, Codea Technologies Inc',
    },
    bodyAfter: [
      'The digital transformation journey at NCFS involves redesigning traditional processes to support business functions, enterprise mobility development and the introduction of robotic process automation (RPA). It will be accompanied by automation of the entire customer interaction journey, including enquiries and tracking, enabled by a robust web and mobile platform.',
      'As part of its #LogNext mission, Codea Technologies is focused on using next-generation technologies to meet customers’ evolving needs, delivering tangible business value and solving real business problems.',
    ],
    related: { label: 'About Codea FR8, the logistics ERP', href: '/solutions/logistics-erp/' },
    oldUrl: '/event-details-01.php',
  },
  {
    slug: 'triune-hospitality-middle-east',
    date: '2019-09-28',
    place: 'Doha, Qatar',
    title: 'Codea Technologies and Triune extend digital transformation services to the hospitality industry in the Middle East',
    summary: 'An extended collaboration with Triune to help hospitality businesses across the Middle East accelerate their digital transformation.',
    img: img('news/hospitality.jpg'),
    body: [
      'Codea Technologies, a provider of digital transformation, consulting and business re-engineering services and solutions, has announced an extended collaboration with Triune, a technology company with operations across the Middle East, with the mission of helping enterprises in the hospitality industry accelerate their digital transformation.',
    ],
    quote: {
      text: 'In this fast-changing world, we are putting our best foot forward by investing heavily in technology, so that we constantly improve our offerings to customers in the hospitality industry and increase efficiencies. Triune’s digital transformation services will start with digital-enabled solutions, right from the automation of customer journey touch-points. This will take the user experience to the next level.',
      by: 'Gopa Kumar, CEO, Triune',
    },
    bodyAfter: [
      'The Codea–Triune alliance is in line with Codea’s #GuestNext mission, which focuses on using next-generation technologies such as artificial intelligence to enable digital transformation, and to build and deliver technology solutions and services that address real-world problems and customers’ evolving needs.',
    ],
    related: { label: 'Read the Triune case study', href: '/case-studies/triune/' },
    oldUrl: '/event-details-02.php',
  },
  {
    slug: 'leadership-appointments-2019',
    date: '2019-05-11',
    place: 'Long Island, New York',
    title: 'Codea Technologies announces key leadership appointments to drive growth',
    summary: 'New leadership roles to accelerate the organisation’s digital transformation journey, effective 1 July 2019.',
    subhead: 'New leadership roles to accelerate the organisation’s digital transformation journey.',
    img: img('news/leadership.jpg'),
    body: [
      'Codea Technologies, headquartered in Long Island, New York, with offices and development centres in the UK and India, today announced key leadership appointments to drive the organisation’s growth and lead its digital transformation journey. The changes take effect on 1 July 2019.',
      'Bino Jose, currently Chief Strategy & Marketing Officer, will take over responsibility for driving growth of the enterprise business. With his experience in the digital space, he will drive growth across enterprise business verticals and strategic business units, and lead strategic partnerships and alliances for Codea.',
      'Deepthi Jose, currently leading the R&D department, is appointed Head of Microsoft Technologies.',
      'Baby John, currently leading strategic initiatives, will take over as Head of Marketing.',
    ],
    quote: {
      text: 'I wish everyone great success in their respective roles. This will help the organisation accelerate its digital transformation journey, as part of the #DigitalNXT mission. I am confident that this team will propel Codea’s growth globally.',
      by: 'Jacob George, President and Chief Executive Officer, Codea Technologies Inc',
    },
    bodyAfter: ['Earlier this year, Codea announced the appointment of Jaison Jose as Chief of Partnerships and Alliances.'],
    oldUrl: '/event-details-03.php',
  },
];

export const newsUrl = (n: NewsItem) => `/insights/news/${n.slug}/`;
