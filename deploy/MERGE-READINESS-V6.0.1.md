# Merge readiness — `release/v6.0.1` → `main` (prepared, NOT merged)

Inspected 2026-12-12 against `origin/main` (`f89999b`, v5.0) and the local `main` (`539f9fb`, v5.0.4 = what ran in production before V6).

| Check | Result |
|---|---|
| Relationship | `origin/main` is an ancestor of the release branch → the merge is a **fast-forward** possible. Local `main` (4 commits ahead of `origin/main`: v5.0.1–v5.0.4, the code that was running in production but had **never been pushed**) is also contained in the branch, so nothing production-side is lost |
| Conflicts | None (`git merge-tree` clean against both `origin/main` and local `main`) |
| Missing production fixes | None: every commit of local `main` is in the branch; V6.0.0 production image `4ea2a04`, SEO/legacy fixes, deploy scripts and V6.0.1 are all on the branch |
| SEO deployment scripts | `deploy/seo/seo-update-v6.sql` (already executed in production on 2026-12-12; kept as the audit record; idempotent UPDATEs with fixed values) and the two comparison tables. `scripts/sync-v5-cms.ts` is **not** to be executed in production (documented) |
| Migrations | 6 total, 1 new in V6.0.1 (`20261212000000_v601_leads_email`), additive only; rehearsed on a restored copy of the live database |
| Credentials | Scanned all added lines for API keys, tokens, private keys, DB URLs with passwords: none. `.env*` files are untracked (only `.env.example`, which now documents `RESEND_WEBHOOK_SECRET=` with an empty value) |
| Local-only config / artifacts | No `.env`, dumps, logs, videos or review screenshots. Added binaries are 28 product screenshots/covers under `public/images/projects` (site content). Review packages live outside the repo |
| Hard-coded infrastructure | Only the existing `kash.77.37.45.177.sslip.io` verification hostname label in `deploy/docker-compose.yml` (already in production) |

## To merge (after owner approval)
```
git fetch origin && git checkout main
git merge --ff-only release/v6.0.1        # or --no-ff to keep a merge commit
git tag -a v6.0.1 -m "KASH Technology V6.0.1 — Production Stabilization"
git push origin main v6.0.1
```
Do not rewrite history; `main` has never been force-pushed. After merging, production keeps running its current image until the V6.0.1 deploy is approved (see RELEASE-V6.0.1.md).
