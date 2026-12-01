# PORT-PANTHEON-005-R2 | SEO metadata reconciliation

**Date:** 2026-12-01 PHT  
**Status:** Isolated candidate only. Not merged, previewed, deployed, or production verified.

## Source authority

- Repository: `jette-sketch/aries-automation-portfolio`
- Base branch: `main`
- Exact base commit: `2442965d57642a58bdcdf8a9538fbc4f08d09f70`
- Candidate branch: `pantheon/portfolio-seo-20261201`
- Implementation commit: `37146582f3c101c7bf9e310fc1e52dd65175dd62`
- Implementation tree: `3342f09db39b7bd3bb3f66631d6adb1a6eabd78d`

The main ref was re-read immediately before branch creation and matched the exact base commit. Source blob checks matched the expected main blobs for `app/layout.tsx`, `app/page.tsx`, `app/projects/[slug]/page.tsx`, `package.json`, and `data/projects.ts`.

## Scope

- Add the canonical portfolio origin as Next.js `metadataBase`.
- Add homepage description and canonical metadata.
- Add per-project branded title, summary description, and canonical path.
- Add a robots route advertising the sitemap.
- Add a sitemap generated from the existing project list.
- Add a pure metadata helper with strict slug validation and duplicate rejection.
- Add an eight-case Node test suite and `npm run test:seo`.

No rendered UI, hero copy, approved design, booking behavior, or project data was changed. The ClinicFlow social-card image from the older PR #9 candidate remains deferred.

## Source and patch checks

- Actual project source projection: 9 slugs, 9 unique, 9 valid lowercase kebab-case values.
- Homepage source restoration after removing only the metadata import/block: byte-identical.
- Project page source restoration after removing only the metadata import/function: byte-identical.
- Root layout restoration after removing only the metadata importBase line: byte-identical.
- GitHub branch readback: candidate branch head matched the implementation commit.
- GitHub file readback: all 9 changed-file blob SHAs matched the created blobs.

## Local tests

Environment: Node.js 22.16.0, TypeScript 5.8.3.

- Node metadata tests: **8/8 PASS**.
- TypeScript declaration compatibility check for the `.mjs` helper: **PASS**.

The local harness used the exact nine-slug projection extracted from the base commit's `data/projects.ts`. It was not a full repository checkout.

## Not run / not accepted

- Full Next.js production build: NOT RUN.
- Full repository lint: NOT RUN.
- HTTP smoke for rendered canonical tags, robots, and sitemap: NOT RUN.
- Target Node / dependency-lock qualification: NOT RUN.
- GitHub Actions CI: NOT DISPATCHED.
- Vercel preview or production deployment: NOT INITIATED.
- Independent agent QA: NOT AVAILABLE; Asana AI Teammate discovery returned an empty list.
- Google Drive evidence upload/readback and master-register update: BLOCKED; no Google Drive connector is exposed in this execution environment.

This candidate therefore has **scoped unit and type-declaration evidence only**, not release acceptance.

## Existing PR reconciliation

Draft PRs #8 and #9 remain untouched. Both are stale/diverged from current main by 65 commits and must not be merged as-is. Their old preview evidence is not evidence for this candidate. Reconcile them only after full checkout, build, HTTP smoke, and reviewer assessment.

## Rollback

No shared branch or production environment was modified. Rollback is to delete `pantheon/portfolio-seo-20261201`, or revert implementation commit `37146582f3c101c7bf9e310fc1e52dd65175dd62` on that isolated branch. Do not cherry-pick or merge into `main` without the remaining qualification and review.

## Next action

Obtain a complete isolated checkout with the pinned lockfile and dependencies. Run `npm run test:seo`, `npm run lint`, `npm run build`, then a local HTTP smoke asserting homepage and all nine case-study canonical tags, exactly ten sitemap URLs, robots sitemap reference, and no canonical leakage on unknown slugs. Only then request independent review. Do not create a PR if it would trigger an unapproved Vercel preview deployment.
