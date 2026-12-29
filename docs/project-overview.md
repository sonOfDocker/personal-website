# Engineering portfolio

## Professional direction

Lead with **Senior Full-Stack Software Engineer**. Show how Abraham designs,
builds and operates software across the frontend, APIs and data layer. Focus
on cloud-native development, AI-enhanced software engineering and applied AI.
Use developer enablement, automation, DevOps and platform engineering to
explain how projects are delivered and maintained.

The portfolio should demonstrate modern frontend engineering through its own
design, accessibility, performance and interaction quality. Project case
studies should make design decisions and outcomes inspectable. A technical
blog will explore AI and software development.

### AI topics to explore

- Agentic workflows for developing and maintaining software, from issue
  analysis through tested changes and human review.
- Reusable agent harnesses, skills and tools. Show how a harness coordinates
  workflow steps and limits tool permissions.
- Context engineering and knowledge management, including how agents select,
  update and trace the information behind a decision.
- Agent evaluations, guardrails and privacy, including regression cases,
  limits on actions and controls over what data reaches a model.
- Applications that integrate large language models (LLMs) into user workflows,
  including how the application handles unreliable responses.

## Current site

The current English and Spanish homepages give full-stack and platform
engineering equal prominence. They cover fintech experience, an AWS credential,
engineering goals, skills and a secondary focus on data pipelines and analytics. Visitors
can switch languages, email Abraham or follow social links.

Both pages are hand-authored HTML with shared CSS, local images and icons,
and Google Fonts. Flexbox and a 720px media query control the layout. Each
page declares its language and links to alternate versions at
`www.abrahamleal.com`. The Spanish “Inicio” link currently opens the English
homepage. Both pages comment out the résumé links, but the English qualifications
page still has a public path at `/resume.html`.

The repository contains no JavaScript runtime, application server, database,
asset compilation step, automated test suite or blog. Maintaining two HTML
files makes translation drift possible.

## Production on AWS Amplify Hosting

The site owner confirmed that AWS Amplify Hosting connects to this GitHub
repository. A push or merge to `master` triggers a production deployment.
Treat documentation-only updates to that branch as releases too.

At the initial review, GitHub’s `master` had no root `amplify.yml`. The owner’s
console specification runs no build commands and selects `**/*` from `/`.
That selection could expose documentation and editor files by direct URL.
The live deployment contents have yet to be verified.

### Repository build specification

The proposed [amplify.yml](../amplify.yml) retains the static build and lists
each approved page, stylesheet, icon and image explicitly. This keeps new
support files out of the published artifact by default. Every new public asset
needs a matching entry. If the blog makes this list cumbersome, consider
generating the site in a clean output directory.

Amplify reads the branch’s root build specification automatically. Branches
without it continue to use the console settings. Review any removal of the file
for renewed exposure to the console wildcard. [AWS build settings](https://docs.aws.amazon.com/amplify/hosting/userguide/build-settings.html)

Follow the [pull request preview checks](../README.md#review-before-merging)
before release. Preview availability and the actual Amplify artifact still
need verification.

## Local Docker preview

The Dockerfile starts from `nginx:alpine`, sets the working directory to
`/website`, copies the build context into `/usr/share/nginx/html` and runs
Nginx in the foreground on port 80. The proposed local preview filter uses
`.dockerignore` to limit that copy to the existing pages, styles, favicon and
image formats. New routes and asset types need an allowlist review.

Inspecting the Nginx web root verifies the local preview only. Amplify selects
the production artifact independently of `.dockerignore`.

## Proposed roadmap

Preserve English at `/` and Spanish at `/es/` throughout. Choose frontend and
publishing tools once the first project and article have concrete requirements.

| Phase | Work | Completion check |
| --- | --- | --- |
| 1. Verify production packaging | Review Amplify’s output separately from the local Docker preview. | The production file list includes both languages and site assets and excludes repository documentation and tooling. |
| 2. Modernize the bilingual frontend | Update both introductions around senior full-stack work. Add accessible project navigation, address the Spanish home link and review the résumé. | Check both languages on mobile and desktop, keyboard access, loading performance and language switching. |
| 3. Showcase a cloud-native full-stack project | Trace one interaction from UI through API to storage. Show validation, deployment, monitoring, recovery and developer automation. | Readers can inspect a public example, understand a trade-off and verify the outcome. |
| 4. Demonstrate AI in practice | Evaluate a maintenance agent against a repeatable task and show an LLM feature in an application. Use public or synthetic data. | Document baseline results, failure cases, privacy boundaries and when a human takes over. |
| 5. Start the technical blog | Turn one case-study decision into a dated article. Define translation coverage, stable URLs and an index. Consider static generation if repeated markup makes editing error-prone. | Visitors can find the first post from both homepages and identify available translations. |

Before publishing each example, verify the claims and review all linked
artifacts for public use. Record significant architecture decisions here or
in a short decision record when the trade-offs need more detail.
