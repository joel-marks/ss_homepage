/**
 * Shared post helpers for the index, the category archive, the related-post
 * cards and the prev/next nav.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORY_PATH } from '../data/site';

export type Post = CollectionEntry<'blog'>;

/** Newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** The collection ID is the live path: `2023/03/19/lets-get-loud`. */
export const postHref = (post: Post) => `/${post.id}/`;

/** The title as browser titles and prev/next links have it. */
export const navTitle = (post: Post) => post.data.navTitle ?? post.data.title;

/** "Jun 26, 2025", as WordPress formats it. */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function toTeaser(post: Post, options: { short?: boolean; category?: boolean } = {}) {
  return {
    title: post.data.title,
    href: postHref(post),
    excerpt: (options.short && post.data.excerptShort) || post.data.excerpt,
    meta: {
      date: formatDate(post.data.pubDate),
      ...(options.category && {
        category: post.data.category,
        categoryHref: CATEGORY_PATH,
      }),
    },
  };
}
