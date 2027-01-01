# Blog publishing tools

- **Status:** Accepted on 2027-01-01. Implemented on a branch and not released.
  The Amplify build is unverified, and no AWS setting has changed.
- **Researched:** 2027-01-01. Versions change quickly, so recheck them before
  implementation.

## Context

The technical blog is the next major feature. The site is hand-authored HTML
with no build step, served by Amplify Hosting ([ADR 0002](0002-aws-hosting.md)
proposes staying there). The
[blog requirements](../project-overview.md#requirements-to-settle-before-choosing-tools)
call for Markdown authoring, English and Spanish, one full RSS feed per
language, search metadata, accessible pages and a clean output directory.

## Options

| Criterion | Astro | Eleventy | Hugo |
| --- | --- | --- | --- |
| Version checked | 7.5.8 | 3.2.0 | 0.174.0 |
| Runtime | Node.js 22.23.4 or later | Node.js 18 or later | Single binary |
| Languages | Built-in routing | Bundled plugin | Built in, including interface strings |
| RSS | `@astrojs/rss` | RSS plugin | Built in |
| Sitemap | Official integration | Write a template | Built in |
| Code highlighting | Built in | Official plugin | Built in |
| Metadata checks | Content collection schemas | Write our own | Write our own |
| Later TypeScript or React | Supported in the same project | Separate tooling | Separate tooling |
| Templates | Astro components | Nunjucks, Liquid and others | Go templates |

Writing no generator is not practical: each article would mean hand-editing
pages, feeds and the sitemap in two languages.

Sources: [Astro internationalization][astro-i18n], [Astro RSS][astro-rss],
[Astro sitemap][astro-sitemap], [Astro collections][astro-content],
[Astro package][astro-npm], [Eleventy][11ty], [Eleventy i18n][11ty-i18n],
[Eleventy RSS][11ty-rss], [Hugo multilingual][hugo-i18n], [Hugo RSS][hugo-rss]
and [Hugo releases][hugo-release].

## Decision

**Use Astro with static output**, provided the trial below passes. Use the URL
and feed paths proposed below. Publish the first article in English and add
Spanish later.

- Collection schemas can fail the build when an article lacks a title,
  description, date or language.
- The frontend roadmap allows TypeScript or React where a feature needs it,
  without a second change of tools.

The costs are the largest dependency tree of the three, the strictest Node.js
requirement and more frequent major upgrades. Full-content feeds also need
extra rendering code.

Choose **Hugo** instead to keep dependencies to a minimum and get feeds and
sitemaps without plugins. Choose **Eleventy** if the Node.js requirement blocks
the Amplify build.

## Design

| Area | Choice |
| --- | --- |
| Source | One Markdown file per article and language. Files that are translations of each other share a name. |
| Metadata | Title, description, publication date, update date, language and topics. |
| URLs | `/blog/<slug>/` and `/es/blog/<slug>/`, with indexes at `/blog/` and `/es/blog/`. |
| Feeds | `/blog/rss.xml` and `/es/blog/rss.xml`, with full article text. |
| Search | Canonical URLs on `www.abrahamleal.com`, a sitemap, `robots.txt` and article structured data. Link languages only where a translation exists. |
| Existing pages | Move the HTML, CSS and images unchanged into `public/`. Convert them later if useful. |
| Output | Build into `dist/` and publish only that directory. |
| Drafts | Keep them outside this repository until cleared. A draft flag hides a page from the site, not from GitHub. |
| First release | No comments, analytics or client-side JavaScript. |

## What changes in this repository

- `package.json` and a lock file pin the dependencies and Node.js version.
- `amplify.yml` runs `npm ci` and the build, then publishes from `dist/` in place
  of today’s file-by-file list.
- The Dockerfile builds the site in one stage and copies `dist/` into Nginx.
- The README and AGENTS guidance on the artifact list needs updating.

## Trial before release

Run this on a branch with a synthetic article. Nothing reaches `master`.

1. Confirm that Amplify’s build image can run the required Node.js version. The
   pages reviewed did not state which versions it supports.
2. Check that `/`, `/es/`, `/resume.html` and assets are unchanged in the output.
3. Build an article in both languages, both feeds and the sitemap.
4. Confirm that the output holds no repository documentation or drafts.
5. Check the build in the local Docker preview.

### Results on 2027-01-01

Steps 2 to 5 passed locally with Node.js 26.15.1 and in Docker with Node.js 22.
Step 1 is still open. `npm audit` reported five advisories in packages Astro
uses at build time to process SVG files (`svgo` and its dependencies), with no
upgrade that fixes them. The site processes only its own files.

An Amplify preview needs the console settings checked first, as described in the
[release checks](../../README.md#review-before-merging).

[astro-i18n]: https://docs.astro.build/en/guides/internationalization/
[astro-rss]: https://docs.astro.build/en/recipes/rss/
[astro-sitemap]: https://docs.astro.build/en/guides/integrations-guide/sitemap/
[astro-content]: https://docs.astro.build/en/guides/content-collections/
[astro-npm]: https://registry.npmjs.org/astro/latest
[11ty]: https://www.11ty.dev/docs/
[11ty-i18n]: https://www.11ty.dev/docs/plugins/i18n/
[11ty-rss]: https://www.11ty.dev/docs/plugins/rss/
[hugo-i18n]: https://gohugo.io/content-management/multilingual/
[hugo-rss]: https://gohugo.io/templates/rss/
[hugo-release]: https://github.com/gohugoio/hugo/releases/latest
