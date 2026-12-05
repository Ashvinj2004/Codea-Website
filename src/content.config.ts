/**
 * Content collections. Blog posts are Markdown files in src/content/blog/<slug>.md; the file name is the URL slug
 * (/insights/blog/<slug>/). Images go in src/assets/images/blog/ and are referenced with relative paths, so Astro
 * resizes them. `oldUrl` is the post's address on the old site, used for the redirect map.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const blogTags = ['ERP', 'Logistics', 'Security', 'AI', 'Cloud', 'Mobile', 'IoT', 'Retail'] as const;

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(170),
      date: z.coerce.date(),
      tag: z.enum(blogTags),
      cover: image(),
      coverAlt: z.string().default(''),
      oldUrl: z.string().optional(),
    }),
});

export const collections = { blog };
