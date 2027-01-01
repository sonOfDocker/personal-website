# Engineering portfolio

Statements about the current site were checked on 2026-12-30. Work listed under
the roadmap is planned, and nothing in it has shipped.

## Professional direction

Lead with **Senior Full-Stack Software Engineer**, with an emphasis on
cloud-native development, AI-enhanced software engineering and applied AI. Show
how Abraham designs, builds and operates software across the frontend, APIs and
data layer. Developer enablement, automation, DevOps and platform engineering
explain how that software is delivered and maintained.

Technical articles are the first major content initiative. Case studies and
personal projects follow, and can draw on decisions the articles explain.

## Current site

The English and Spanish homepages give full-stack and platform engineering
equal prominence, with data and analytics second. They do not mention AI work.
They cover fintech experience, an AWS credential, goals and skills. Visitors can
switch languages, email Abraham or follow social links.

Both pages are hand-authored HTML with shared CSS, local images and Google
Fonts. The Spanish “Inicio” link opens the English homepage. Both pages comment
out the résumé links, but the English page is public at `/resume.html`.

Astro builds the blog pages and copies `public/` unchanged. No JavaScript is
sent to visitors. There is no application server, database, automated test suite
or released article; the first one is on its feature branch. Both homepages link to `/blog/`, the only blog index
until a Spanish article exists.
Maintaining two HTML files makes translation drift possible.

## Technical blog

The blog will be the primary home for Abraham’s original technical articles.
Publish here first, then share a summary and link through professional networks
such as LinkedIn.

### Topics

- AI-enhanced and agentic software engineering
- Agent harnesses, skills and tools
- Context engineering and knowledge management
- AI evaluations, guardrails, security and privacy
- Full-stack software development
- Cloud-native architecture
- Applied AI and applications that use large language models (LLMs)
- Engineering leadership and developer productivity

### Requirements to settle before choosing tools

These are proposals. No framework has been selected.

| Area | Proposal |
| --- | --- |
| Authoring | One Markdown file per article and language, with title, description, dates, language and topic in its metadata. |
| Workflow | Draft, review technical accuracy and publication rights, preview, then release through `develop` and `master`. |
| Drafts | Branches in a public repository are public. Keep a draft elsewhere until its content is cleared for publication. |
| URLs | Stable paths such as `/blog/<slug>/` and `/es/blog/<slug>/`. Redirect any URL that changes. |
| Search | Unique titles and descriptions, a canonical URL on this site, a sitemap, `robots.txt` and article structured data. |
| RSS | One full feed per language, linked from the page head and the blog index. |
| Accessibility | Semantic headings, readable code blocks, described diagrams, visible focus and sufficient contrast. |
| Languages | Publish in either language first and translate selected articles. Show which translations exist. |
| Packaging | Generate into a clean output directory so the artifact list does not need an entry for every article. |

Add `hreflang` links only between translations that both exist and link to each
other. Google ignores one-way pairs and accepts pages that omit a language.
[Google guidance](https://developers.google.com/search/docs/specialty/international/localized-versions)

### Publication rules

- Write from public sources, personal projects or synthetic examples. Exclude
  employer and client code, data, architecture, metrics and internal practices.
- Check applicable employer intellectual property and publication policies
  before drafting on a work-related topic, and get any approval they require.
- Separate tested results from opinion. State versions and test dates for tools
  that change quickly.

## Professional profile review

This upcoming initiative covers both homepages and the résumé. Until each item
is confirmed, leave the published claim unchanged.

| Item | What to confirm |
| --- | --- |
| Introduction and positioning | Wording that matches the professional direction above, in both languages. |
| Skills and recent experience | Which skills have been used in delivered work, and what may be said publicly about it. |
| Completed certifications | Exact name, issue date and expiry against the issuer’s record. The site currently lists AWS Certified Developer – Associate. |
| Certifications in progress | Which to disclose, if any. Label them “in progress”, apart from completed ones. |
| Résumé | Replace, redirect or remove `/resume.html`. Decide on a Spanish version. |
| Professional links | Current LinkedIn, GitHub, Twitter/X and email destinations. |

Present demonstrated skills separately from learning objectives. A course, a
study plan or an article is not evidence of a credential or delivered work.

## Production on AWS Amplify Hosting

Amplify Hosting connects to this GitHub repository, and a push or merge to
`master` triggers a production deployment. The root [amplify.yml](../amplify.yml)
builds the site and publishes only `dist/`. It overrides the console build
specification, whose `**/*` selection from the repository root would apply again
if the file were removed. [AWS build settings](https://docs.aws.amazon.com/amplify/hosting/userguide/build-settings.html)

On 2026-12-30, requests to the live site confirmed the following.

- `/`, `/es/`, `/resume.html` and `/styles.css` returned 200. Both homepages
  matched this repository.
- `/README.md`, `/AGENTS.md`, `/docs/project-overview.md`, `/amplify.yml` and
  `/.idea/misc.xml` returned 404. `/Dockerfile` redirected to a path returning 404.

The full Amplify artifact, the remaining image files and pull request preview
settings have not been inspected. Follow the
[release checks](../README.md#review-before-merging) for each release.

## Local Docker preview

The Dockerfile builds the site with Node.js and copies `dist/` into Nginx on
port 80. It does not run the Amplify build, so verify both.

## Proposed roadmap

Preserve English at `/` and Spanish at `/es/` throughout. Phase 2 needs no new
tooling and can run alongside phase 1.

| Phase | Work | Completion check |
| --- | --- | --- |
| 1. Launch the technical blog | Settle the requirements above, choose publishing tools in a decision record, then publish a first article and an index. | Visitors can find the article from both homepages, subscribe by RSS and see which translations exist. Repository files stay unpublished. |
| 2. Refresh the professional profile | Complete the profile review, update both homepages and fix the Spanish home link. | Every public claim is confirmed, and both languages agree. |
| 3. Modernize the bilingual frontend | Improve navigation, design and performance. Introduce React, Angular or TypeScript only where a feature needs it. | Both languages pass mobile, desktop, keyboard and loading checks. |
| 4. Showcase a cloud-native full-stack project | Trace one interaction from UI through API to storage, including validation, deployment, monitoring and recovery. | Readers can inspect a public example, understand a trade-off and verify the outcome. |
| 5. Demonstrate AI in practice | Evaluate a maintenance agent on a repeatable task and show an LLM feature in an application, using public or synthetic data. | Baseline results, failure cases, privacy boundaries and human handover are documented. |

Before publishing each example, verify the claims and review all linked
artifacts for public use.

## Decision records

| Record | Status | Decision or recommendation |
| --- | --- | --- |
| [Repository ownership and visibility](ADRs/0001-repository-ownership.md) | Accepted, completed 2026-12-31 | Keep the repository public under `sonOfDocker`, independent of the fork network. |
| [AWS hosting](ADRs/0002-aws-hosting.md) | Proposed | Stay on the current Amplify Hosting app and reconsider when a listed trigger occurs. |
| [Blog publishing tools](ADRs/0003-blog-publishing.md) | Accepted, in trial | Build static pages with Astro. English first. Amplify build not yet verified. |
