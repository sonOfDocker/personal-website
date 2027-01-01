# Working on the portfolio

These instructions apply throughout this repository. Read [README.md](README.md)
and the [project overview](docs/project-overview.md) before proposing changes.

## Scope and publication

- Treat every tracked file as public. Keep private context, credentials, client
  material and raw logs outside this repository. Use synthetic examples.
- Confirm approval for public claims, metrics, photos and project links. Identify
  what shipped, what was experimental and what is planned.
- Propose changes in small, reviewable steps. Explain any new dependency in
  terms of a concrete requirement. Update documentation when behavior changes.
- For portfolio copy, lead with Senior Full-Stack Software Engineer and emphasize
  cloud-native development, AI-enhanced software engineering and applied AI.
  Present platform engineering, enablement and DevOps as supporting capabilities.
- Keep completed certifications separate from those in progress, and demonstrated
  skills separate from learning goals. Never infer a qualification.
- Prioritize the technical blog over case studies. Follow its
  [publication rules](docs/project-overview.md#publication-rules).
- Treat records in `docs/ADRs/` as proposals until marked accepted.

## Production boundary

- AWS Amplify Hosting deploys from GitHub on pushes and merges to `master`.
  Treat any update to remote `master` as a production deployment, including
  documentation-only changes. Verify the source and target branches first.
- Obtain explicit authorization before committing, pushing, merging, deploying
  or changing AWS settings. Approval to prepare or review changes does not
  authorize a production release.
- Explain the effect of proposed build or hosting changes before implementation.
  Verify the production build settings and artifact contents before release.
  Keep `AGENTS.md`, `README.md`, `docs/`, editor files and configuration out of
  the published website. Treat unverified artifact selection as a release blocker.

## Bilingual pages

- Preserve English at `/` and Spanish at `/es/`. Edit both homepages together
  for shared changes. Translate meaning naturally, including navigation,
  image descriptions, titles and page descriptions.
- Keep UTF-8, page language, reciprocal language links and alternate URLs
  consistent. Use root-relative paths for shared page assets. Match filename
  case exactly for Linux.
- Check heading order, keyboard access, focus visibility and responsive layout
  in both languages. Check shared CSS against both pages.

## Before review

- Follow the [preview checks](README.md#local-preview) for site changes.
  Report checks run, failures and anything unverified.
- Review new public files against both the Amplify artifact selection and the
  local Docker preview. Everything in `public/` is published. Check the
  `dist/` output of a build. `.dockerignore` controls the Docker build context only.
- For documentation edits, check links and commands against the current tree.
  Keep proposed work clearly marked in the roadmap.
