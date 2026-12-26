# Audit Report — Mr.FardinAlgo

Two audits, both dated **27 Dec 2026**:

1. **Live-website audit** — https://mr-fardin-algo-website.vercel.app/
2. **Code/secrets audit (completed)** — this repository,
   `Faradin94/Mr-FardinAlgo` (formerly the private `mr-fardin-algo-website`;
   branch `main`, application commits 7–9 Nov 2026; latest application
   commit 9 Nov 2026, "Launch Mr.FardinAlgo customer portal and admin
   enquiry management").

**Owner decision, executed:** secrets audit first, then rename the
repository to `Mr-FardinAlgo` and make it public. The audit completed with
verdict **SAFE**, and the repository is now **public** at
https://github.com/Faradin94/Mr-FardinAlgo (verified).

## Part 1 — Live-Website Audit

### Scope and Method

- **Subject:** live website https://mr-fardin-algo-website.vercel.app/
- **Date:** 27 Dec 2026
- **Method:** manual inspection of the live site in a desktop browser
  viewport — navigation, every reachable page, services and pricing, form
  fields and validation behaviour, design and interactions, footer and
  contact details, and error handling for unknown routes.
- **Boundaries:** no form was submitted, no sign-in was attempted, no
  payment was made, and no changes were made to the site. Mobile layout
  could not be observed because the audit browser cannot emulate a mobile
  viewport; screenshot files could not be captured with the available
  tooling.

### Verified Working (Live)

- Homepage renders with hero ("Your Strategy. Engineered. Automated."),
  development-standards strip, 8 priced services, 4-step process, platform
  sections (MT4/MT5/TradingView), "Why Mr.FardinAlgo" with mock
  `strategy.mq5` panel, $10 deposit CTA with risk disclaimer, direct
  contact block, and footer.
- Navigation reaches: Home, Services, Pricing, Portfolio, How It Works,
  About Us, FAQ, Contact, Login, Create Account, Request a Quote, and
  Book EA Project $10. Active page is underlined.
- `/pricing` matches the homepage's 8 services and USD starting prices
  (MT4 EA $69, MT5 EA $69, TradingView Indicator $15, Pine Script Strategy
  $19, Indicator-to-EA Conversion $39, EA Modification $19, EA Bug Fixing
  $29, Custom Trading Automation $89).
- Service detail pages for MT4/MT5 EA development, Custom Indicator, and
  EA Modification & Debugging load correctly.
- `/portfolio` shows 6 demonstration projects, explicitly labelled as demos,
  with a working client-side category filter.
- `/how-it-works` presents the 4-step process with what-you-receive /
  what-we-need lists.
- `/faq` presents 7 expandable accordion questions.
- `/request-a-quote` presents a 4-step form (Contact → Strategy → Review →
  Confirmation) with inline validation, service/platform dropdowns,
  entry/exit fields, feature checkboxes, budget/timeline, file upload
  (UI-stated max 10 MB; PDF/PNG/JPG/JPEG/TXT/DOC/DOCX/ZIP), and an
  acknowledgement checkbox.
- `/book-ea` presents the $10 advance-deposit booking form with strategy
  fields, expandable optional parameters, agreement checkbox, and a stated
  Razorpay payment step (UPI/Cards/NetBanking/Wallets).
- `/auth/login` and `/auth/signup` present email/password authentication UI.
- Unknown routes render a styled 404 page.
- No exposed secrets (API keys, tokens, credentials) were found in public
  page content.

### Verified Live Issues

| # | Severity | Issue | Evidence |
| --- | --- | --- | --- |
| 1 | High | Broken service detail link | Live site links to `/services/pine-script-to-mql-conversion` (404); built route is `/services/pine-script-conversion` — one-line slug mismatch |
| 2 | High | Legal pages unfinished | `/privacy-policy` and `/terms-of-service` contain placeholders: `[Date]`, `[Your Legal Name / Business Name]`, `[Your Address]`, `[Your Jurisdiction]`, `[X] days`, etc. |
| 3 | Medium | Booking-form placeholders shifted | `/book-ea` optional-parameter inputs each show the next field's placeholder text |
| 4 | Medium | Header crowded | At desktop width several nav labels wrap to two lines |
| 5 | Medium | Slow fade-in | Pages render very dim initially before content becomes readable |
| 6 | Medium | Service presentation inconsistent | 8 priced services on Home/Pricing vs 4 unpriced cards on `/services` |
| 7 | Low | Auth page titles generic | `/auth/login` and `/auth/signup` reuse the homepage browser title |
| 8 | Low | Real number used as placeholder | Quote-form phone placeholder shows the business's real number |
| 9 | Low | Required fields unmarked | `/contact` form shows no required-field markers |

## Part 2 — Code/Secrets Audit (Completed 27 Dec 2026)

### Verified Stack and Structure

- Next.js `^16.2.6`, React `^19.2.6`, TypeScript `^6.0.3`, Tailwind CSS
  `^4.3.0`, framer-motion `^12.38.0`, lucide-react `^1.16.0`,
  `@supabase/ssr` `^0.10.3`, `@supabase/supabase-js` `^2.106.2`,
  `resend` `^6.12.4`; ESLint 9, Prettier 3; Node.js >= 20.
- Scripts: `dev`, `build`, `start`, `lint`, `type-check`, `format`,
  `format:check`. Language mix: TypeScript 93.9%, PLpgSQL 5.1%.
- Structure: `app/` (public routes incl. dashboard, courses, mentorship,
  blog, enquiry; `admin/enquiries` + `admin/login`; `auth/callback` +
  `auth/sign-out`; `api/enquiries` + `api/health`; `components/`,
  `contexts/`, `hooks/`, `lib/`, `types/`), `supabase/migrations/` (7 SQL
  files: init, rate-limiting set, auth_integration, archive_enquiries —
  schema/RLS/triggers/storage buckets/admin gating via `app_metadata`
  role), `proxy.ts`, and config files.
- Environment variables: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_NAME`,
  `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
  `SUPABASE_SERVICE_ROLE_KEY`, `ENQUIRY_IP_SALT`, `ADMIN_EMAILS`,
  `RESEND_API_KEY`, `OWNER_NOTIFICATION_EMAIL`, `CONTACT_FROM_EMAIL`, plus
  commented-out MT4/MT5/TradingView API variables in `.env.example`.
- Evidenced security implementation: server-only admin client,
  `ADMIN_EMAILS` allowlist, RLS policies, `ENQUIRY_IP_SALT` (name suggests
  salted IP hashing), Resend notifications. See [`SECURITY.md`](SECURITY.md).
- The published README preserves the earlier README's local setup,
  Supabase/RLS, deployment, and security checklist; these docs complement
  it.

### Secrets-Audit Verdict: SAFE

Methodology: manual inspection of the highest-risk files, the full commit
history, and all 7 migrations, followed by an exhaustive local scan of all
124 files in the main-branch ZIP for secret patterns. (GitHub's own code
search was still indexing the repository and returning false-negative zero
results, so the exhaustive scan was done locally over the ZIP instead of
relying on it.)

Evidence:

- **Zero secret patterns** in all 124 scanned files — no API keys, tokens,
  JWTs, passwords, or private keys. Only `.env.example` placeholders and
  16 `process.env` references were found.
- No `.env` file ever committed; only `.env.example` placeholders.
- Repo `.gitignore` covers `*.env`, `*.key`, `*.pem`.
- `supabase.ts` / `admin.ts` read keys from `process.env`; the admin
  (service-role) client is server-only.
- Commit history is clean of credential files.
- All 7 migrations contain schema/RLS/functions only — no real user or
  customer data, emails, or passwords.
- Sole collaborator is the owner, `Faradin94`.
- No webhooks and no deploy keys on the repository.
- No credential rotation was needed.
- `.npmrc` (local Windows path, no token) was deleted from `main` in commit
  `740b8dd` before publication; it remains in earlier history and on the
  `preview` branch.
- Secret scanning and Dependabot were **off** at audit time (enable both —
  see open items).

On that basis the repository was renamed `mr-fardin-algo-website` →
`Mr-FardinAlgo`, given its description, website link, and topics, and made
**public** (verified).

Open items:

| # | Severity | Item | Detail |
| --- | --- | --- | --- |
| 1 | Medium | `format:check` not run | Build validation resolved 27 Dec 2026 (ZIP snapshot, Node 24, placeholder env): `npm ci` OK, type-check PASS (zero errors), lint PASS (clean), build PASS; only `format:check` remains unrun |
| 2 | Medium | Secret scanning / Dependabot off | Enable both now that the repository is public |
| 3 | Medium | Live-vs-repo discrepancy | Live routes differ from repo routes; live deployment may be newer than the 9 Nov 2026 commit — reconcile which commit Vercel deploys |
| 4 | Medium | Razorpay stated live, absent from code | No Razorpay/payment SDK in the codebase though the live site states a Razorpay $10 deposit; payment flow unverifiable from this source |

### Not Verified (Explicitly)

- **Mobile/responsive layout** — could not be emulated in the audit
  environment. No responsive claims are made.
- **`format:check`** — not run yet. (Build, type-check, and lint passed
  on 27 Dec 2026; see the build-validation row above.)
- **Form submission end-to-end on the live site** — no form was submitted;
  live backend behaviour (storage, notifications, retention) not exercised.
- **Razorpay integration** — not present in this codebase; live checkout
  not exercised. Site-stated only.
- **Performance, accessibility, and SEO scores** — not measured; no scores
  are claimed.
- **Genuine screenshot files** — not captured; pending owner capture (see
  `../screenshots/README.md`).
- **No metrics claimed** — no users, revenue, traffic, or conversion
  figures are evidenced or stated anywhere in these docs.

## Publication Outcome and Remaining Next Steps

Completed on 27 Dec 2026: exhaustive secrets audit (verdict SAFE, no
credential rotation needed); `.npmrc` deleted from `main` (commit
`740b8dd`); repository renamed `mr-fardin-algo-website` → `Mr-FardinAlgo`,
description/website/topics set, visibility changed to public and verified;
portfolio README and docs published in 3 commits (latest `5adfa96`; earlier
README's setup instructions preserved). Build validation then passed on
27 Dec 2026 (see Remaining item 1).

Remaining:

1. ~~Run build/type-check/lint~~ — done 27 Dec 2026: `npm ci` OK,
   type-check PASS (zero errors), lint PASS (clean), build PASS (static +
   dynamic routes incl. `/how-it-works`, `/portfolio`, `/request-a-quote`,
   `/auth/login`, `/auth/signup`, `/dashboard`, `/api/enquiries`,
   `/api/admin/*`, `/api/auth/*`, `/services/pine-script-conversion`,
   `sitemap.xml`, `robots.txt`; Node 24, placeholder env). Remaining:
   run `npm run format:check` and record the result.
2. Reconcile the live-vs-repo discrepancy: confirm which commit/source
   Vercel deploys, and resolve the Razorpay statement (audit the payment
   code if it exists in the deployed source, or correct the live copy).
3. Enable GitHub **secret scanning** (with push protection) and
   **Dependabot**.
4. Fix the verified live issues (broken service link — slug mismatch:
   link `pine-script-to-mql-conversion` vs built route
   `pine-script-conversion` — legal placeholders,
   shifted placeholders, header crowding, slow fade-in, service-list
   inconsistency, generic auth titles, real-number placeholder, unmarked
   required fields), redeploy, and re-verify each fix on the live site.
5. Re-audit responsive behaviour on real mobile viewports and capture
   genuine screenshots for `screenshots/`.

## Summary

The live website is a complete, coherent, publicly deployed product, and
the source behind it is a genuine full-stack Next.js 16 / React 19 /
TypeScript application with Supabase auth, RLS-backed migrations, a
customer portal, admin enquiry management, and Resend notifications. The
exhaustive secrets audit (124 files scanned, zero secret patterns, history
and all 7 migrations clean) returned verdict **SAFE** with no credential
rotation needed; `.npmrc` was removed from `main`, and the repository was
renamed to `Mr-FardinAlgo` and made public. Build validation passed on
27 Dec 2026 (`npm ci`, type-check, lint, and build all PASS; `format:check`
not run), and the live-vs-repo (including Razorpay) discrepancy still needs
reconciling. Live defects are content and polish issues — a broken link,
unfinished legal pages, placeholder and layout problems — documented
openly above.
