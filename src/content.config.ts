import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/**
 * Blog posts.
 *
 * The ID is the file path (`2023/03/19/lets-get-loud`), which is the live URL,
 * so there is no `slug` field and editing a date cannot change an address.
 *
 * Excerpts are stored rather than generated, because the live site shows two
 * lengths of each and both are held verbatim.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** Where the browser title and prev/next links differ from the heading. */
    navTitle: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string(),
    /** Long excerpt: blog index and category archive. */
    excerpt: z.string(),
    /**
     * Short excerpt: related posts. Absent for the two oldest posts, which the
     * live site never shows there, so it has no short version to copy.
     */
    excerptShort: z.string().optional(),
    /** Unused for now: no live page has a meta description. */
    description: z.string().optional(),
  }),
});

export const collections = { blog };
