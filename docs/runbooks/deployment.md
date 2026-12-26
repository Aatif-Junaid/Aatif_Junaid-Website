# Runbook: deploy the website

## Current architecture

GitHub Pages deploys the repository root from `main`. Cloudflare serves `https://aatifmulla.me` in front of Pages.

```text
validated change -> pull request -> merge to main -> Pages -> Cloudflare
```

## Before pushing

1. Run `pwsh -File scripts/check.ps1`.
2. Follow the [cache-busting runbook](cache-busting.md) when CSS, JavaScript, the resume, or the social image changed.
3. Review visible changes on desktop and mobile through a local HTTP server.
4. Confirm no console error, missing request, horizontal overflow, or reduced-motion regression.
5. Confirm no secret or credential is included.

## Deployment

Open a pull request against `main`. The `protect-main` ruleset requires one, with the `Site integrity` and `TruffleHog secrets` checks passing, and the owner merges. GitHub Pages starts automatically after the merge and normally completes within several minutes.

## Verification

Check the Pages workflow and then request:

- `https://aatifmulla.me/`
- `https://aatifmulla.me/playbook.html`
- `https://aatifmulla.me/field-program.html`
- `https://aatifmulla.me/robots.txt`
- `https://aatifmulla.me/sitemap.xml`

All should return HTTP 200. Confirm the changed asset has the expected cache version.

## Rollback

Create and validate a revert commit on a branch and merge it through a pull request. Do not force-push `main`.

## Escalation

- A failed `Site integrity` or `TruffleHog secrets` job must be investigated before the next deployment.
- A failed Pages build belongs in GitHub Actions and Pages settings.
- A Pages success with a stale or unavailable public site requires Cloudflare cache, DNS, and certificate checks.
- Never delete or empty this repository; it is the production source.
