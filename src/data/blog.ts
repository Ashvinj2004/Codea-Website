/**
 * Helpers for the blog collection (src/content/blog): sorted posts, reading time, and the call to action each topic
 * gets at the end of a post. The posts themselves were moved from the old site's blog in December 2026.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** All posts, newest first. */
export const allPosts = async () => (await getCollection('blog')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

/** Reading time in minutes at 230 words a minute. */
export const readMinutes = (p: Post) => Math.max(1, Math.round((p.body ?? '').split(/\s+/).length / 230));

export const postUrl = (p: Post) => `/insights/blog/${p.id}/`;

export const fmtDate = (d: Date) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);

/** The call to action shown beside and under a post, by topic. */
export const topicCta: Record<Post['data']['tag'], { title: string; text: string; label: string; href: string }> = {
  ERP: { title: 'Looking at ERP?', text: 'See how Codea Quarto ERP runs purchasing, inventory, production and accounts for growing businesses.', label: 'Talk to us about Quarto', href: '/contact/?topic=products' },
  Logistics: { title: 'Run logistics on one system', text: 'Codea FR8 brings forwarding, warehousing, transport, CFS and accounting together.', label: 'Request an FR8 demo', href: '/contact/?topic=fr8' },
  Security: { title: 'Know where you stand', text: 'Our certified security team finds the weaknesses before attackers do.', label: 'Book a security assessment', href: '/contact/?topic=security' },
  AI: { title: 'Put AI to work', text: 'We build AI, data and automation solutions that fit how your business runs.', label: 'Talk to our AI team', href: '/contact/?topic=software' },
  Cloud: { title: 'Planning a cloud move?', text: 'Our cloud team plans, migrates and runs workloads on AWS, Azure and Google Cloud.', label: 'Talk to a cloud consultant', href: '/contact/?topic=software' },
  Mobile: { title: 'Building an app?', text: 'Our teams design and build mobile apps for iOS and Android.', label: 'Start a project', href: '/contact/?topic=software' },
  IoT: { title: 'Connecting your operations?', text: 'We build connected systems and the software behind them.', label: 'Talk to us', href: '/contact/?topic=software' },
  Retail: { title: 'Modernising retail?', text: 'Codea Quiq Retail runs point of sale, loyalty, payments and stock for stores and chains.', label: 'Talk to us about Quiq Retail', href: '/contact/?topic=products' },
};
