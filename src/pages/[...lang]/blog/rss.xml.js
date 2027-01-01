import rss from '@astrojs/rss';
import MarkdownIt from 'markdown-it';
import sanitizeHtml from 'sanitize-html';
import { blogPath, getPosts, langParam, languages, ui } from '../../../lib/blog';

const markdown = new MarkdownIt();

export async function getStaticPaths() {
  const posts = await getPosts();
  return (await languages(posts)).map((lang) => ({
    params: { lang: langParam(lang) },
    props: { lang, posts: posts.filter((post) => post.data.lang === lang) },
  }));
}

export function GET({ props: { lang, posts }, site }) {
  return rss({
    title: `Abraham Leal | ${ui[lang].blog}`,
    description: ui[lang].description,
    site: new URL(blogPath(lang), site),
    customData: `<language>${lang}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: blogPath(lang, post.slug),
      content: sanitizeHtml(markdown.render(post.body ?? ''), {
        allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img']),
      }),
    })),
  });
}
