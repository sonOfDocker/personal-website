# Abraham Leal’s personal website

This bilingual profile is evolving into Abraham Leal’s portfolio as a
**Senior Full-Stack Software Engineer** focused on cloud-native development,
AI-enhanced software engineering and applied AI. The first major planned addition
is a technical blog, followed by a modern frontend and project case studies.

| Path | Purpose |
| --- | --- |
| `public/index.html` | English homepage at `/` |
| `public/es/index.html` | Spanish homepage at `/es/` |
| `public/` | Files published unchanged: homepages, résumé, styles and images |
| `src/content/blog/<lang>/` | One Markdown file per article and language |
| `src/pages/`, `src/layouts/` | Blog indexes, articles and RSS feeds, built by Astro |
| [amplify.yml](amplify.yml) | Amplify build steps. It publishes only `dist/` |
| `Dockerfile`, `.dockerignore` | Local Nginx preview of the built site |
| [docs/](docs/project-overview.md) | Project overview, roadmap and decision records, kept off the website |

## Writing an article

Add `src/content/blog/en/<slug>.md`, with a translation of the same name under
`es/`. Each needs `title`, `description`, `pubDate`, `lang` and `topics`.
Set `draft: true` to leave it out of the published site. A draft is still public
on GitHub, so keep uncleared writing outside this repository.

## Branches

Create feature branches from `develop` and open pull requests back into it.
Release by opening a pull request from `develop` to `master`.

## Production hosting

**A push or merge to `master` triggers production deployment.** AWS Amplify
Hosting is connected to this GitHub repository. This applies to documentation
changes too. Obtain explicit release approval before updating `master`.

Amplify automatically uses the root `amplify.yml` for a branch that contains it.
The file overrides the console build specification for that branch. It builds
with Node.js 22 and publishes `dist/`, which holds the contents of `public/` and
the generated blog pages. The console settings shared during review select
`**/*` from the repository root, which could publish documentation on branches
without this file.

## Review before merging

1. In Amplify under **Hosting → Previews**, check whether pull request previews
   are enabled for the target branch `master`. Enabling them requires separate
   authorization. For a public repository, AWS allows previews only when the app
   needs no IAM service role. [AWS preview setup](https://docs.aws.amazon.com/amplify/hosting/userguide/pr-previews.html)
2. Once authorized, open a pull request targeting `master` with the root
   `amplify.yml` included. Open the Amplify preview URL from the pull request.
3. Check `/`, `/es/`, `/resume.html`, `/blog/`, the feed and assets on the preview. Confirm
   that `/README.md`, `/AGENTS.md`, `/docs/project-overview.md`, `/amplify.yml`
   and `/Dockerfile` return 404. Inspect the response body if a rewrite returns
   a fallback page. Compare the preview artifact with the approved file list.
4. Review the results and obtain explicit production approval before merging.

## Local preview

Node.js 22.23.4 or later is required. `npm ci` installs the dependencies and
`npm run dev` serves the site with drafts shown. To check the built site in
Nginx, start Docker and run these commands from the repository root.

```sh
docker build -t personal-website:local .
docker run --rm -p 127.0.0.1:8080:80 personal-website:local
```

Add `--build-arg SHOW_DRAFTS=true` to the build to include drafts.

Open [English](http://127.0.0.1:8080/) and [Spanish](http://127.0.0.1:8080/es/).
Switch languages both ways, check keyboard navigation and compare narrow and
wide layouts. Verify the portrait, background, social icons and contact links.
Check [the résumé](http://127.0.0.1:8080/resume.html) directly.
Stop the server with Ctrl+C.

Inspect the packaged files with the following command.

```sh
docker run --rm personal-website:local ls -Ra /usr/share/nginx/html
```

Check that the listing excludes repository documentation, Git and editor files.
Requests for `/AGENTS.md`, `/README.md`, `/docs/project-overview.md` and
`/.git/config` should return HTTP 404.

See the [project overview and roadmap](docs/project-overview.md) for the
production review and planned work. [AGENTS.md](AGENTS.md) covers contributor
guidance and release restrictions.
