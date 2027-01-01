import { getCollection, type CollectionEntry } from 'astro:content';

export type Lang = 'en' | 'es';
export type Post = CollectionEntry<'blog'> & { slug: string };

export const ui = {
  en: {
    home: '/', homeLabel: 'Home', blog: 'Blog', empty: 'No articles yet.',
    description: 'Technical articles by Abraham Leal.',
    feed: 'RSS feed', updated: 'Updated', other: 'Leer en español', locale: 'en-US',
  },
  es: {
    home: '/es/', homeLabel: 'Inicio', blog: 'Blog', empty: 'Todavía no hay artículos.',
    description: 'Artículos técnicos de Abraham Leal.',
    feed: 'Canal RSS', updated: 'Actualizado', other: 'Read in English', locale: 'es-US',
  },
} as const;

export const blogPath = (lang: Lang, slug?: string) =>
  `${lang === 'en' ? '' : '/es'}/blog/${slug ? `${slug}/` : ''}`;

export const feedPath = (lang: Lang) => `${blogPath(lang)}rss.xml`;

export const formatDate = (date: Date, lang: Lang) =>
  date.toLocaleDateString(ui[lang].locale, { dateStyle: 'long', timeZone: 'UTC' });

// Drafts appear in `npm run dev`, or in a build with SHOW_DRAFTS=true.
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === 'true';

export async function getPosts(): Promise<Post[]> {
  const entries = await getCollection('blog', ({ data }) => showDrafts || !data.draft);
  return entries
    .map((entry) => {
      const [folder, slug] = entry.id.split('/');
      if (folder !== entry.data.lang) {
        throw new Error(`${entry.id}: lang "${entry.data.lang}" does not match its folder`);
      }
      return { ...entry, slug };
    })
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

// English always has an index and feed. Spanish gets them with its first article.
export async function languages(posts: Post[]): Promise<Lang[]> {
  return posts.some((post) => post.data.lang === 'es') ? ['en', 'es'] : ['en'];
}

export const langParam = (lang: Lang) => (lang === 'en' ? undefined : lang);
