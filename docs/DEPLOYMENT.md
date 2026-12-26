# Deployment — Mr.FardinAlgo

> **Repository status (27 Dec 2026):** this is the **public** repository
> `Faradin94/Mr-FardinAlgo` (renamed from `mr-fardin-algo-website` and made
> public after a completed exhaustive secrets audit, verdict SAFE; branch
> `main`, latest application commit 9 Nov 2026). The README preserves the
> earlier README's deployment and security-checklist material; this document
> complements it.

## What Is Evidenced

- The live website, https://mr-fardin-algo-website.vercel.app/, is served
  from a **`vercel.app` subdomain**, evidencing deployment on **Vercel**.
- The site is publicly reachable and was audited live on 27 Dec 2026
  (see [`AUDIT_REPORT.md`](AUDIT_REPORT.md)).
- The verified stack is Next.js `^16.2.6` / React `^19.2.6` /
  TypeScript `^6.0.3` / Tailwind CSS `^4.3.0`, with Supabase
  (`@supabase/ssr`, `@supabase/supabase-js`) for auth/database and Resend for
  email notifications. Node.js **>= 20**. Scripts: `dev`, `build`, `start`,
  `lint`, `type-check`, `format`, `format:check`.
- Production build validated on 27 Dec 2026 (repository ZIP snapshot,
  Node 24, placeholder env): `npm ci` OK, type-check PASS (zero errors),
  lint PASS (clean), build PASS. `format:check` was not run.

## Live-vs-Repo Version Discrepancy (Important)

The live site's routes (e.g. `/request-a-quote`, `/book-ea`, `/portfolio`,
`/how-it-works`) differ from the routes in this repository (which include
dashboard, courses, mentorship, blog, enquiry, `admin/enquiries`,
`api/enquiries`, `api/health`, etc.). This suggests **the live deployment may
be newer than the 9 Nov 2026 commit** in this repo, or deployed from a
different/newer source state. Before treating this repo as the exact source
of the live site, reconcile which commit Vercel is actually deploying.

Related discrepancy: the live site states a **Razorpay $10 deposit**, but
**no Razorpay or other payment SDK exists in this codebase**. Do not deploy
this source expecting a working payment flow, and do not configure payment
keys for it unless payment code is actually added and audited.

## Deployment Components

### 1. Vercel (application hosting)

1. Import the GitHub repository into a Vercel project (Next.js framework
   preset; build command `npm run build`). Ensure the project's Node.js
   version is **>= 20**.
2. Configure environment variables in the Vercel project settings (next
   section), separately for Production and Preview where values differ.
3. Pushes to the production branch (`main`) trigger production deployments;
   other branches/pull requests get preview deployments for review.
4. After deploying, verify the production URL: homepage, key public routes,
   enquiry submission, sign-in/dashboard, admin enquiry management (with an
   allowlisted account), `/api/health`, and an unknown route (styled 404).

### 2. Supabase (auth, database, storage)

- Create/use a Supabase project and apply the 7 SQL migrations in
  `supabase/migrations/` (init, rate-limiting set, auth_integration,
  archive_enquiries) in filename order. These define the schema, RLS
  policies, triggers, storage buckets, and admin gating via the
  `app_metadata` role.
- Copy the project URL, anon key, and service-role key into the environment
  variables below. The service-role key is used only by the server-only
  admin client in the code.
- Follow the Supabase/RLS notes in the repository README for project-specific
  guidance.

### 3. Resend (email notifications) — configuration items

The code uses Resend for enquiry notifications. The following are
**configuration items to set up in Resend/your DNS**, labelled as such (their
current live configuration was not audited):

- A Resend API key (`RESEND_API_KEY`).
- A verified sending domain / from-address matching `CONTACT_FROM_EMAIL`
  (domain verification typically requires DNS records in Resend).
- `OWNER_NOTIFICATION_EMAIL` set to the address that should receive enquiry
  notifications.

## Environment Variables in Vercel

Set these in the Vercel project's Environment Variables settings. Values live
only there and in local `.env.local` files — never in Git.

| Variable | Exposure |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public |
| `NEXT_PUBLIC_SITE_NAME` | Public |
| `NEXT_PUBLIC_SUPABASE_URL` | Public |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server-only secret — never `NEXT_PUBLIC_`** |
| `ENQUIRY_IP_SALT` | **Server-only secret — never `NEXT_PUBLIC_`** |
| `ADMIN_EMAILS` | **Server-only — never `NEXT_PUBLIC_`** |
| `RESEND_API_KEY` | **Server-only secret — never `NEXT_PUBLIC_`** |
| `OWNER_NOTIFICATION_EMAIL` | **Server-only — never `NEXT_PUBLIC_`** |
| `CONTACT_FROM_EMAIL` | **Server-only — never `NEXT_PUBLIC_`** |

(`.env.example` also has commented-out MT4/MT5/TradingView API variables —
placeholders, not active configuration.)

- Server-only values must never carry a `NEXT_PUBLIC_` prefix or appear in
  the browser bundle. The Supabase service-role key bypasses Row Level
  Security; the code reads it from `process.env` in a server-only admin
  client — keep it that way.
- If a secret is ever committed or exposed, removing it from the latest
  commit is **not** sufficient — rotate/revoke the credential at the
  provider, because Git history retains it. See [`SECURITY.md`](SECURITY.md).

## Domains

- Current production address: the `vercel.app` subdomain above.
- A custom domain can be attached in the Vercel project settings when the
  owner chooses; DNS and HTTPS certificate provisioning are handled by
  Vercel. No custom domain is claimed here because none is evidenced yet.

## Rollback and Safety

- Vercel keeps previous deployments; if a production deploy misbehaves,
  promote/roll back to the last known-good deployment from the Vercel
  dashboard, then fix forward in Git.
- Use preview deployments to review changes — especially enquiry, auth,
  dashboard, and admin changes — before they reach production.
- Database changes ship as new files in `supabase/migrations/`; apply them to
  the Supabase project in step with the deployment that needs them, and
  review RLS policy changes carefully before applying.

## Publication Checklist (Completed 27 Dec 2026)

Owner decision (27 Dec 2026): secrets audit first, then rename
`mr-fardin-algo-website` → `Mr-FardinAlgo` and make it public. Status:

- [x] Complete the **exhaustive secrets audit** — manual inspection plus a
      local scan of all 124 files in the main-branch ZIP found zero secret
      patterns (only `.env.example` placeholders and 16 `process.env`
      references); commit history and all 7 migrations clean. Verdict:
      **SAFE**; no credential rotation needed. See
      [`SECURITY.md`](SECURITY.md) and [`AUDIT_REPORT.md`](AUDIT_REPORT.md).
- [x] Remove **`.npmrc`** — deleted from `main` in commit `740b8dd` (it
      contained a local Windows path, no token; it remains in earlier
      history and on the `preview` branch).
- [x] Rename to `Mr-FardinAlgo`, set description/website/topics, and make
      the repository **public** (verified).
- [ ] Reconcile the live-vs-repo version discrepancy (which commit Vercel
      deploys; Razorpay stated live but absent from code).
- [x] Run `npm run build`, `npm run type-check`, and `npm run lint` and
      record the results — all PASS on 27 Dec 2026 (ZIP snapshot, Node 24,
      placeholder env). `npm run format:check` still to run.
- [x] Preserve the earlier README's setup/Supabase-RLS/deployment/security
      checklist in the published README.
- [ ] Enable GitHub secret scanning and Dependabot (both off at audit time).

## Deployment Checklist (For Each Release)

- [ ] Build, type-check, and lint run and results recorded.
- [ ] No secrets in the diff; `.env*` files untouched by the commit.
- [ ] Environment variables present in Vercel for the target environment;
      server-only values have no `NEXT_PUBLIC_` prefix.
- [ ] New Supabase migrations (if any) reviewed and applied.
- [ ] Preview deployment reviewed: homepage, public routes, enquiry form,
      sign-in/dashboard, admin enquiries, `/api/health`, 404.
- [ ] Production URL verified after deploy; live link in README still works.
- [ ] Known-issue list updated if the release fixes any item (e.g. the broken
      `/services/pine-script-to-mql-conversion` link (built route:
      `/services/pine-script-conversion` — slug mismatch) or the legal-page
      placeholders found in the 27 Dec 2026 live audit).
