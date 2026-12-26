# Security — Mr.FardinAlgo

This document keeps **evidenced implementation**, **audit findings**, and
**recommendations** strictly separate.

- **Source audited (27 Dec 2026):** this repository,
  `Faradin94/Mr-FardinAlgo` (formerly the private `mr-fardin-algo-website`;
  branch `main`, application commits 7–9 Nov 2026). The exhaustive secrets
  audit was completed before publication (verdict: **SAFE**), and the
  repository is now **public**.
- **Live site audited (27 Dec 2026):** https://mr-fardin-algo-website.vercel.app/
  — public pages only; no form was submitted, no sign-in was attempted, and
  no transaction was made (see [`AUDIT_REPORT.md`](AUDIT_REPORT.md)).
- Build validation passed on 27 Dec 2026 (repository ZIP snapshot, Node 24,
  placeholder env): `npm ci` OK, type-check PASS, lint PASS, build PASS.
  `format:check` was not run.

## Evidenced Security Implementation (In the Code)

Verified in the repository source during the audit:

- **Server-only admin client.** The Supabase clients (`supabase.ts` /
  `admin.ts`) read keys from `process.env`, and the admin client that uses
  the service-role key is server-only — the service-role key is not shipped
  to the browser.
- **Admin allowlist.** Admin access is gated by an `ADMIN_EMAILS` allowlist
  (server-only environment variable), and the migrations additionally gate
  admin access via the `app_metadata` role.
- **Row Level Security.** The 7 SQL migrations in `supabase/migrations/`
  (init, rate-limiting set, auth_integration, archive_enquiries) define the
  schema, RLS policies, triggers, and storage buckets — database access
  control is expressed as RLS rather than relying on the client.
- **Enquiry IP salt.** An `ENQUIRY_IP_SALT` server-only environment variable
  exists; its name suggests salted hashing of enquiry submitter IPs (phrased
  carefully — the exact mechanism was not traced line-by-line in the audit).
- **Email notifications via Resend.** Enquiry notifications are sent through
  Resend using a server-only `RESEND_API_KEY`, with
  `OWNER_NOTIFICATION_EMAIL` / `CONTACT_FROM_EMAIL` as server-only
  configuration.
- **No hardcoded keys.** The exhaustive scan of all 124 files in the
  main-branch ZIP found zero secret patterns; source reads secrets from
  `process.env` (16 references).
- **Secrets excluded from Git.** No `.env` file has ever been committed —
  only `.env.example` with placeholders. The repo `.gitignore` covers
  `*.env`, `*.key`, and `*.pem`.
- **Admin/auth route separation.** `admin/enquiries` + `admin/login`,
  `auth/callback` + `auth/sign-out`, and API routes `api/enquiries` +
  `api/health` exist as distinct server-side surfaces.

## Secrets Audit Findings (Completed 27 Dec 2026)

**Verdict: SAFE.** No credential rotation was needed, and the repository was
renamed to `Mr-FardinAlgo` and made public on that basis.

Methodology: manual inspection of the highest-risk files, the full commit
history, and all 7 migrations, followed by an exhaustive local scan of all
124 files in the main-branch ZIP for secret patterns (API keys, tokens,
JWTs, passwords, private keys). (GitHub's own code search was still indexing
the repository and returning false-negative zero results, so the exhaustive
scan was done locally over the ZIP instead of relying on it.)

Findings:

- **Zero secret patterns** in all 124 scanned files — no API keys, tokens,
  JWTs, passwords, or private keys. Only `.env.example` placeholders and
  16 `process.env` references were found.
- No `.env` file ever committed; only `.env.example` placeholders.
- `.gitignore` covers `*.env`, `*.key`, `*.pem`.
- `supabase.ts` / `admin.ts` read keys from `process.env`; admin client is
  server-only.
- Commit history is clean of credential files.
- All 7 migrations contain schema/RLS/functions only — no real user or
  customer data, emails, or passwords.
- Sole collaborator is the owner, `Faradin94`.
- No webhooks and no deploy keys on the repository.

Minor finding, resolved before publication:

- **`.npmrc` contained a local Windows path** (no token). It was deleted
  from `main` in commit `740b8dd` before the repository was made public; it
  remains in earlier history and on the `preview` branch.

Configuration gaps noted:

- **GitHub secret scanning is off.**
- **Dependabot is off.**

## Live-Site Findings (27 Dec 2026)

### Positive observations

- **No exposed secrets were found on the public pages** inspected — no API
  keys, tokens, or credentials are printed in page content.
- The booking page states payment is handled by **Razorpay** rather than
  collecting card details directly on the site. (Site-stated only — see the
  discrepancy below.)
- The quote form's file upload states constraints in the UI: maximum 10 MB
  and an allow-list of types (PDF, PNG, JPG, JPEG, TXT, DOC, DOCX, ZIP).
- A risk disclaimer is published: trading involves risk and results are not
  guaranteed.

### Issues with a security or trust dimension

1. **Legal pages contain unfinished placeholders.** `/privacy-policy` and
   `/terms-of-service` still show template text such as `[Date]`,
   `[Your Legal Name / Business Name]`, `[Your Address]`,
   `[Your Jurisdiction]`, and `[X] days`. Users cannot currently read the
   real data-handling or refund terms — a trust and compliance gap,
   especially on a site that collects contact details and strategy
   documents.
2. **Razorpay discrepancy.** The live site states a Razorpay $10 deposit,
   but **no Razorpay or other payment SDK exists in this codebase**, and
   live routes differ from repo routes — the live deployment may be newer
   than the 9 Nov 2026 commit. Payment handling therefore cannot be
   verified from this source; do not claim a verified payment integration.
3. **Broken service link.** The live site links to
   `/services/pine-script-to-mql-conversion` (404), but the built route is
   `/services/pine-script-conversion` — a one-line slug mismatch.
4. **Quote-form phone placeholder shows the business's real number.** A
   placeholder should be an obvious example format.
5. **Contact form has no required-field markers**, which can lead to
   incomplete submissions and unclear data-collection expectations.

## Secrets Handling (Repository Rules)

- **Never commit** `.env`, `.env.local`, or any file containing real
  credentials. `.gitignore` covers `*.env`, `*.key`, `*.pem`;
  `.env.example` contains placeholder names only.
- Real secrets live only in local `.env.local` files and in the hosting
  provider's (Vercel) environment-variable settings.
- Only these may be client-exposed (`NEXT_PUBLIC_` prefix):
  `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_NAME`,
  `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- These are **server-only** and must never carry a `NEXT_PUBLIC_` prefix:
  `SUPABASE_SERVICE_ROLE_KEY`, `ENQUIRY_IP_SALT`, `ADMIN_EMAILS`,
  `RESEND_API_KEY`, `OWNER_NOTIFICATION_EMAIL`, `CONTACT_FROM_EMAIL`.
  The service-role key bypasses Row Level Security; exposing it in the
  browser or in Git would compromise the database.
- **If a secret is ever committed:** rotate/revoke it at the provider
  immediately. Deleting it from the latest commit does not remove it from
  Git history, forks, or caches.
- Personal data (client names, emails, strategy documents, uploaded files)
  must never be committed to this repository, including in screenshots,
  seed data, or issue attachments.

## Recommendations (Not Claims About the Current Implementation)

### Now that the repository is public

- Enable **GitHub secret scanning** (with push protection) and
  **Dependabot** alerts/updates — both were off at audit time.
- Reconcile the live-vs-repo version discrepancy and the Razorpay statement:
  either the payment code exists in the deployed source (audit it) or the
  live copy should not claim it.

### Ongoing hardening

- Keep RLS enabled on every table with least-privilege policies; review
  policy changes in migrations before applying them.
- Keep the service-role key exclusively in server-side code paths; re-audit
  that no client bundle references it after major changes.
- Store uploaded client files in a private storage bucket with signed,
  expiring URLs — never a public bucket for strategy documents. Define a
  retention policy and state it in the completed Privacy Policy.
- Re-validate every form field server-side (browser validation is a UX aid,
  not a security control); enforce upload size/type limits server-side and
  treat ZIP/DOC uploads from strangers as untrusted.
- Add/verify rate limiting and bot protection on enquiry, contact, login,
  and signup endpoints.
- If payments are added: create orders server-side with a server-fixed
  amount, verify payment and webhook signatures server-side, use test-mode
  keys outside production, and document deposit/refund terms in the
  completed Terms of Service. (No payment code exists in the repo today.)
- Serve over HTTPS only (Vercel provides this for `vercel.app` domains) and
  consider security headers (Content-Security-Policy,
  X-Content-Type-Options, Referrer-Policy, frame protection).
- Keep dependencies updated; run `npm run build`, `npm run type-check`, and
  `npm run lint` regularly and record results (build, type-check, and lint
  passed on 27 Dec 2026; `format:check` not yet run).
- Complete the Privacy Policy and Terms of Service with real legal details,
  and fix the broken service link and placeholder issues in
  [`AUDIT_REPORT.md`](AUDIT_REPORT.md).

## Reporting a Security Issue

If you believe you have found a security issue in the live website, please
contact the owner through the contact channels published on the website
itself (https://mr-fardin-algo-website.vercel.app/contact) rather than
posting details publicly. Please do not submit test payments, upload
malicious files, or attempt to access other users' data while investigating.
