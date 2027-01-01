# Repository ownership and visibility

- **Status:** Accepted and completed on 2026-12-31
- **Researched:** 2026-12-30

## Outcome

The repository left its fork network and is now independent and public under
`sonOfDocker`. Checks after the change found the following.

- The name, branches, default branch and all existing pull requests remained.
  GitHub’s documentation says pull requests are not retained, so do not rely on
  this for another repository.
- A release to `master` deployed to production about two minutes after merging.
- The AWS push webhook also remained, but its recorded deliveries fail with HTTP
  400, including ones from before the change. Releases still deploy, so Amplify
  appears to use another connection. Confirm this in the Amplify console before
  removing the webhook.

The sections below record the analysis as it stood before the change.

## Context

`sonOfDocker/personal-website` was a public fork of a repository on the owner’s
legacy GitHub account. `sonOfDocker` already owned the fork, so the open questions
were its link to the parent and its visibility.

On the research date, the fork had no child forks, five merged pull requests, no
issues and no license. GitHub reported its size as about 8 MB. An active push
webhook pointed to an AWS endpoint and was assumed to be the Amplify connection.

## What GitHub’s rules mean here

- A fork’s visibility cannot be changed by itself. Going private first requires
  leaving the fork network or creating a new repository. [Visibility][visibility]
- **Leave fork network** is available for a public fork under 1 GB with no child
  forks, so this repository appears eligible. It is permanent. Commits survive,
  but pull requests, stars, watchers, wikis and comments do not. [Detaching][detach]
- Git data from one repository in a network may be reachable from the others,
  even after a fork is deleted. [Forks][forks]
- Commits made in a fork do not count toward the profile contribution graph.
  [Contributions][contributions]
- If the parent were deleted or made private, this public fork would stay public.
  [Forks][forks]
- Without a license, default copyright applies. GitHub users may still view and
  fork a public repository. [Licensing][licensing]

## Options

| Consideration | Keep the public fork | Independent public repository | Private repository, public site |
| --- | --- | --- | --- |
| Git history | Unchanged | Commits kept | Commits kept if mirrored or detached |
| Pull request history | Kept | Lost when leaving the network | Lost |
| Independence | Tied to the parent | Independent | Independent |
| Privacy | Everything is public, including branches | Same | Future drafts and history are private. Copies already public may persist |
| Contributions | Fork commits do not count | Commits can count if they meet GitHub’s criteria | Private activity shows only if the profile allows it |
| Portfolio value | Labeled as a fork | Source is inspectable as original work | Source is hidden |
| Existing URLs | Unchanged | Unchanged if the name is kept | Unchanged for the site. Source links stop working for visitors |
| Amplify | No change | Connection must be verified | Connection must be verified |
| Pull request previews | Allowed only if the app needs no IAM service role | Same | Allowed for all apps |

AWS documents the preview rule in its [preview guide][previews].

## Decision

Make the repository **independent and public under `sonOfDocker`**, using **Leave
fork network** and keeping its name. The source supports a portfolio about
engineering practice, and the main cost is losing five short pull request pages.

Choose the private option instead if drafts must live beside the site. Going
private would not retract content that has already been public.

This does not block the first article. Schedule it separately from a release.

## Checks before and after the change

1. Save any pull request text worth keeping and make a bare mirror backup.
2. Confirm in Amplify how the app is authorized: GitHub App or older OAuth.
3. Review author names and email addresses in the commit history. Detaching
   preserves them.
4. After detaching, check the webhook, default branch and Amplify connection.
   Confirm with an approved release that `master` still deploys.

GitHub’s documentation does not say whether webhooks survive leaving a network.
The Amplify CLI accepts a new repository for an existing app, but AWS’s pages do
not describe the effect on its webhook or branches. [update-app][update-app]

## Still open

- Choose licensing. One option is an open-source license for code with all rights
  reserved for articles, photos and résumé content.
- Decide what happens to the legacy parent repository. It can stay as it is.

[visibility]: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility
[detach]: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/detaching-a-fork
[forks]: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/what-happens-to-forks-when-a-repository-is-deleted-or-changes-visibility
[contributions]: https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/managing-contribution-settings-on-your-profile/why-are-my-contributions-not-showing-up-on-my-profile
[licensing]: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository
[previews]: https://docs.aws.amazon.com/amplify/hosting/userguide/pr-previews.html
[update-app]: https://docs.aws.amazon.com/cli/latest/reference/amplify/update-app.html
