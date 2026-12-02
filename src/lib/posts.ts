import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'> & { slug: string; date: Date | null };

// Posts are named YYYY-MM-DD-slug.md; the date and URL slug come from the filename.
export function parse(entry: CollectionEntry<'blog'>): Post {
  const m = entry.id.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/);
  return {
    ...entry,
    slug: (m ? m[4] : entry.id).toLowerCase(),
    date: m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null,
  };
}

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.map(parse).sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0));
}

export const fmt = (d: Date | null) =>
  d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '';
export const iso = (d: Date | null) => (d ? d.toISOString().slice(0, 10) : '');
