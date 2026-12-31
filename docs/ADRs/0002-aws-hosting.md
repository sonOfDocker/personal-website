# AWS hosting

- **Status:** Proposed. No AWS setting has changed.
- **Researched:** 2026-12-30. Prices are in US dollars and need rechecking
  before any migration.

## Context

The site is static HTML and CSS on Amplify Hosting, released by updates to
`master`. The next major feature is a technical blog, which can also be static.
React, Angular, TypeScript or interactive features may follow.

## Amplify Hosting is separate from the backend generations

| Product | What it is | Status |
| --- | --- | --- |
| Amplify Hosting | Builds a Git branch and serves the result. This site uses it. | No end-of-life notice found. AWS now points new web apps to Gen 3. [Hosting guide][hosting] |
| Gen 1 | Backend tooling through the Amplify CLI and Studio | Maintenance since 2026-05-01. **End of life 2027-05-01.** [AWS notice][gen1] |
| Gen 2 | Backends defined in TypeScript, commonly deployed through Amplify Hosting | Documented, but recommended after Gen 3 for new web apps. [Gen 2 docs][gen2] |
| Gen 3 | Newer platform combining hosting, database, sign-in and data API | Recommended by AWS for new web apps. [Gen 3 guide][gen3] |

This repository has no Amplify backend in its tree or history, so the Gen 1 date
does not appear to affect the site. That is an inference: the AWS pages reviewed
describe Gen 1 backends and do not mention Hosting. Confirm in the console that
the app has no backend environment.

**Moving to Gen 2 does not apply.** It would add a backend the site does not need
and leave the hosting unchanged.

## Options

| Criterion | Current Amplify Hosting | Amplify Gen 3 | S3 and CloudFront |
| --- | --- | --- | --- |
| Cost | $0.01 per standard build minute, $0.023 per GB-month stored, $0.15 per GB transferred | Basic plan $0, Pro $20 per month | CloudFront Free plan $0 with 1M requests, 100 GB transfer and 5 GB of S3 storage credit |
| Operations | Low and already working | Low once migrated, but no migration guide found | Highest: bucket, distribution, certificate, DNS, permissions and invalidation |
| CI/CD | Built in from GitHub | Built in from GitHub or GitLab | Build your own, such as GitHub Actions with short-lived AWS credentials |
| Security | HTTPS and custom headers. Web application firewall (WAF) adds $15 per month plus WAF charges | WAF included. Custom rules need a paid plan | Private bucket through origin access control. Free plan includes five WAF rules |
| Maintainability | One build file | New platform to learn | Infrastructure as code to maintain |
| Scalability | Managed CDN | Managed CDN and compute | Managed CDN with the most control |
| Previews | Pull request previews, subject to public-repository limits | Preview environment by default. Pull request behavior unverified | Build your own |
| Static blog | Good fit | Plain static HTML support unverified | Good fit, with a rewrite for directory URLs |
| React or Angular in the browser | Supported | Many frameworks. Confirm the chosen one | Supported as static files |
| Server rendering | Next.js and Nuxt, others through adapters | Next.js, Nuxt, Astro and SvelteKit | Needs separate compute |

Sources: [Hosting pricing][hosting-pricing], [Gen 3 pricing][gen3-pricing],
[CloudFront pricing][cf-pricing], [custom headers][headers],
[previews][previews], [origin access control][oac], [GitHub OIDC][oidc].

### Cost at this site’s scale

Assume 20 two-minute builds, 1 GB stored and 5 GB transferred each month. Current
Amplify Hosting would cost about $1.17, before any free tier: $0.40 for builds,
$0.02 for storage and $0.75 for transfer. S3 and CloudFront could cost nothing on
the Free plan. The saving would not repay the extra pipeline and maintenance.
Actual usage and billing have not been checked.

### Directory URLs on S3 and CloudFront

CloudFront’s default root object does not cover subdirectories, and an S3 website
endpoint cannot use origin access control. Paths such as `/es/` would need a
CloudFront Function or similar rewrite. [Default root object][root]

## Recommendation

**Stay on the current Amplify Hosting app.** It already serves both languages,
deploys from GitHub and can publish a generated static blog. TypeScript and
interactive React or Angular features can also ship as static files. Changing
platform would delay the first article without a clear benefit.

Before the blog launches, propose these separately for approval:

- Build into a clean output directory and publish only that directory.
- Check preview settings and the GitHub App migration that previews may require.
- Add security headers through `customHttp.yml`.

Reconsider when any of these happens:

- AWS announces an end date or required migration for existing Hosting apps.
- A planned feature needs server rendering, sign-in or a database. Evaluate Gen 3
  first.
- Costs become material, or the site needs edge control Amplify cannot provide.
  Evaluate S3 and CloudFront.

## Unresolved questions

- Does the Amplify app have a backend environment or an IAM service role?
- Are pull request previews enabled, and does the app use the GitHub App?
- What does the site cost today, and does any free tier still apply?
- Will AWS publish a path from existing Hosting apps to Gen 3?

[hosting]: https://docs.aws.amazon.com/amplify/hosting/userguide/welcome.html
[gen1]: https://github.com/aws-amplify/amplify-cli/issues/14881
[gen2]: https://docs.amplify.aws/react/start/migrate-to-gen2/
[gen3]: https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html
[hosting-pricing]: https://aws.amazon.com/amplify/amplifyhosting/
[gen3-pricing]: https://aws.amazon.com/amplify/pricing/
[cf-pricing]: https://aws.amazon.com/cloudfront/pricing/
[headers]: https://docs.aws.amazon.com/amplify/hosting/userguide/custom-headers.html
[previews]: https://docs.aws.amazon.com/amplify/hosting/userguide/pr-previews.html
[oac]: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html
[oidc]: https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws
[root]: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html
