# Development Process — Mr.FardinAlgo

This document records three things, without inventing history:

1. The **client delivery process** the website itself describes.
2. The **verified development facts** evidenced by the source repository.
3. The **portfolio publication process** being followed for this repository.

No development milestones, metrics, user counts, or revenue figures are
claimed beyond what the evidence below supports.

## 1. Client Delivery Process (As Stated on the Website)

The site describes a transparent 4-step process (`/how-it-works` and the
homepage process section):

### Step 1 — Strategy & Requirements

The client explains their trading idea, indicator, or EA requirements —
logic, platform (MT4, MT5, or TradingView), and risk rules — typically
through the structured Request a Quote form, which captures entry/exit
rules, features, budget, timeline, and supporting files.

### Step 2 — Review & Custom Quote

Requirements are reviewed and a detailed quotation is returned with
timeline, deliverables, and cost. The site states a custom proposal is
returned within 24 hours, that there is no fixed pricing (every strategy is
quoted on complexity), and that submitting a quote request does not confirm
a final price. Clients who are ready to proceed can instead book directly
with a $10 advance deposit credited toward the final price (site-stated
Razorpay payment; no payment SDK exists in the inspected source — see
[`FEATURES.md`](FEATURES.md)).

### Step 3 — Development & Testing

The trading logic is implemented in clean, modular MQL4/MQL5 or Pine Script
code, then backtested and validated on historical data before delivery. The
site's stated standards are readable, maintainable code and structured
testing of execution logic.

### Step 4 — Delivery & Support

The client receives source code, compiled files (`.ex4`/`.ex5` where
applicable), and a setup guide, plus post-delivery technical support for the
period agreed in the quotation.

### Stated Working Principles

From the homepage "Why Mr.FardinAlgo" section:

- **Strategy-first development** — every build starts from the client's
  rules, not a template or pre-packaged system.
- **Clean, maintainable code** — readable source the client owns and can
  extend.
- **Structured testing** — validation before delivery, with documentation of
  what was tested.
- **Post-delivery support** — technical assistance and troubleshooting.
- **Honest risk framing** — trading involves risk; results are not
  guaranteed.

## 2. Website Development — Verified Facts

The original source is in this repository, `Faradin94/Mr-FardinAlgo`
(formerly the private `mr-fardin-algo-website`), and was inspected read-only
before publication. What is evidenced:

- **Commit history:** commits dated **7–9 November 2026** on `main`. The
  latest commit, dated **9 November 2026**, is titled
  *"Launch Mr.FardinAlgo customer portal and admin enquiry management"* —
  marking the point where the customer portal (dashboard, Supabase Auth) and
  the admin enquiry area were launched in the codebase.
- **What was built by that commit:** a Next.js 16 / React 19 / TypeScript
  application with public content routes (about, contact, courses, enquiry,
  faq, features, get-started, legal, mentorship, pricing, resources,
  services, testimonials, tools, blog), a customer portal (`dashboard`,
  login/signup, `auth/callback`, sign-out), an admin area
  (`admin/enquiries`, `admin/login`), API routes (`api/enquiries`,
  `api/health`), Resend email notifications, and a Supabase backend defined
  by seven SQL migrations (`init`, rate-limiting set, `auth_integration`,
  `archive_enquiries`) with Row Level Security, triggers, storage buckets,
  and admin gating.
- **Codebase composition:** 93.9% TypeScript, 5.1% PLpgSQL.
- **Live deployment:** the site is live on Vercel at
  https://mr-fardin-algo-website.vercel.app/ and was audited page by page on
  2026-12-27 (findings in [`AUDIT_REPORT.md`](AUDIT_REPORT.md), including
  defects — broken link, legal-page placeholders, placeholder misalignment —
  rather than only strengths). Live routes such as `/request-a-quote`,
  `/book-ea`, `/portfolio`, and `/how-it-works` differ from the repository
  route tree, so the live deployment may be newer than the 9 November 2026
  commit; the exact deployed version is not confirmed.

### Tooling and Quality Scripts (Verified in `package.json`)

The project is set up with **ESLint 9** (flat config, `eslint.config.mjs`),
**Prettier 3**, TypeScript (`tsconfig.json`), Tailwind CSS 4 via PostCSS
with Autoprefixer, and Node.js >= 20. Declared scripts:

| Script | Purpose |
| --- | --- |
| `dev` | Development server |
| `build` | Production build |
| `start` | Serve production build |
| `lint` | ESLint |
| `type-check` | TypeScript type checking |
| `format` / `format:check` | Prettier write / verify |

Build validation passed on 27 December 2026 (repository ZIP snapshot, Node 24, placeholder environment values): `npm ci` OK, `npm run type-check` PASS (zero errors), `npm run lint` PASS (clean), `npm run build` PASS. `format:check` was not run. Honest limits: no test script
or test framework is declared in `package.json`, so no test-coverage claim
is made. Traffic, conversions, users, and revenue are likewise not claimed —
no such metrics are evidenced.

The published README preserves the earlier README's overview, stack,
structure, setup, Supabase/RLS, deployment, and security-checklist material;
this documentation set complements it.

## 3. Portfolio Publication Process (This Repository)

The repository was published in audited stages so that everything in it
is verifiable:

1. **Audit the live site first** — the website was inspected page by page
   (navigation, services, forms, design, issues) on 2026-12-27 before
   documentation was written. No form was submitted and no sign-in was
   attempted.
2. **Locate and inspect the real source** — the original code was found in
   the owner's then-private repository `Faradin94/mr-fardin-algo-website`
   and read read-only. No reconstructed or placeholder source stands in for the
   original; every stack, route, and architecture claim in these docs traces
   to `package.json`, the route tree, the migrations, or the live audit.
3. **Secrets audit before going public — completed** (2026-12-27): audit
   first, then rename and publish. Manual inspection (no `.env` ever
   committed, only `.env.example` placeholders; credentials referenced via
   environment variables; server-only Supabase admin client; migrations
   containing schema/RLS only) was followed by an exhaustive local scan of
   all 124 files in the main-branch ZIP: **zero secret patterns** (no API
   keys, tokens, JWTs, passwords, or private keys) — only `.env.example`
   placeholders and 16 `process.env` references. Commit history and all
   7 migrations are clean. Verdict: **SAFE**; no credential rotation needed.
   `.npmrc` (local Windows path, no token) was deleted from `main` in commit
   `740b8dd` (it remains in earlier history and on the `preview` branch).
   The repository was then renamed to `Mr-FardinAlgo`, given its
   description, website link, and topics, and made **public**.
4. **Label site-stated vs code-verified** — where the live site and the code
   disagree (Razorpay $10 deposit stated live but no payment SDK in source;
   live routes differing from repository routes), the docs say so explicitly
   instead of presenting either side as settled.
5. **Verify after publishing** — repository visibility (public, verified),
   README rendering, documentation links, and the live-site link are checked
   after publication, and known issues stay listed until they are actually
   fixed.

### Next Steps in This Process

- Enable GitHub secret scanning (with push protection) and Dependabot,
  which were off at audit time.
- Reconcile the live deployment with the repository (confirm which version
  is deployed; account for the live-only routes and the Razorpay claim).
- Add genuine desktop/mobile/feature screenshots.
- Fix known issues (broken service link — live site links to
  `/services/pine-script-to-mql-conversion` but the built route is
  `/services/pine-script-conversion`, a one-line slug mismatch —
  legal-page placeholders, form placeholder misalignment, header layout,
  fade-in timing), each verified on the live site after deployment.
