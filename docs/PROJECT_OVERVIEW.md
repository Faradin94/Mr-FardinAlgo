# Project Overview — Mr.FardinAlgo

## What This Project Is

Mr.FardinAlgo is an independent website development project by **Faradin Awati**
(GitHub: [@Faradin94](https://github.com/Faradin94)), based in Belagavi,
Karnataka, India. The website is live at
**https://mr-fardin-algo-website.vercel.app/** and presents a custom
trading-automation development service under the headline
*"Your Strategy. Engineered. Automated."*

The business offer is software development for traders: custom MetaTrader 4/5
Expert Advisors (EAs), TradingView indicators, and Pine Script strategies,
built around each client's own trading rules rather than sold as pre-packaged
systems. The site is explicit that trading involves risk and that trading
results are not guaranteed.

## Verified Project (Source Code)

The original source code lives in this **public** repository,
`Faradin94/Mr-FardinAlgo` (default branch `main`; application commits dated
7–9 November 2026, latest application commit 9 November 2026,
*"Launch Mr.FardinAlgo customer portal and admin enquiry management"*). It was
renamed from `mr-fardin-algo-website` and made public on 27 December 2026
after a completed exhaustive secrets audit (verdict: SAFE).

The codebase is more than a marketing site. Verified from source, it includes:

- **Public marketing and content pages** — about, contact, courses,
  dashboard, enquiry, faq, features, get-started, legal, mentorship, pricing,
  resources, services, testimonials, tools, and blog routes.
- **A customer portal** — a `dashboard` route with login/signup pages and
  `auth/callback` and sign-out handling (Supabase Auth via `@supabase/ssr`).
- **An admin area** — `admin/enquiries` and `admin/login`, with admin access
  gated by an `ADMIN_EMAILS` allowlist and by an `app_metadata` role in the
  database policies.
- **API routes** — `api/enquiries` (enquiry submission) and `api/health`
  (health check).
- **A Supabase backend** — four SQL migrations (`init`, `auth_integration`,
  `rate_limits` (+ atomic-function/checked-at updates), `archive_enquiries`) covering schema, Row Level Security
  (RLS) policies, triggers, storage buckets, and admin gating.
- **Email notifications** — via Resend, configured through environment
  variables.

The verified stack is Next.js 16, React 19, TypeScript, Tailwind CSS 4,
Framer Motion, Lucide icons, Supabase, and Resend (exact versions in
[`TECH_STACK.md`](TECH_STACK.md)). The codebase is 93.9% TypeScript and 5.1%
PLpgSQL (the migrations) by language share.

> **Site-stated vs code-verified:** the live site states a $10 deposit paid
> via Razorpay, but **no Razorpay or other payment SDK exists in the inspected
> source**, and some live routes (`/request-a-quote`, `/book-ea`, `/portfolio`,
> `/how-it-works`) differ from the routes in the repository. The live
> deployment may therefore be newer than the 9 November 2026 commit. Payment
> claims in these docs are labelled site-stated, not code-verified.

## Who It Is For

- Traders who have a manual strategy they want automated on MT4 or MT5.
- TradingView users who need a custom indicator or Pine Script strategy.
- Owners of an existing EA who need modification, bug fixing, or conversion
  of TradingView logic into a MetaTrader EA.

## What the Website Does

The live site combines four jobs in one place:

1. **Explain the offer** — services, platforms (MT4, MT5, TradingView),
   starting prices in USD, and a transparent 4-step delivery process
   (requirements → custom quote → development & testing → delivery & support).
2. **Capture structured requirements** — a 4-step Request a Quote form that
   collects contact details, strategy rules (entry/exit), platform, features,
   budget, timeline, and supporting files. (In the source, enquiry capture is
   backed by the `api/enquiries` route and the admin enquiries area.)
3. **Take bookings** — a $10 advance-deposit booking page (`/book-ea`), with
   the deposit credited toward the final price and payment stated to be via
   Razorpay (UPI / Cards / NetBanking / Wallets). This payment flow is
   **site-stated only**: it was not verified by completing a transaction, and
   no payment SDK is present in the inspected source (see the note above).
4. **Build trust** — an About page, a 7-question FAQ, a portfolio of 6
   demonstration projects (explicitly labelled as demos, not client work),
   direct contact channels with stated working hours
   (Monday–Saturday, 10:00 AM–10:00 PM IST), and legal pages.

It also includes account pages (login / create account). The source confirms
these are backed by Supabase Auth with a customer dashboard, an auth
callback, and sign-out handling; no sign-in was attempted during the audit,
so the live account experience itself was not exercised. Unknown routes
render a styled 404 page.

## Services at a Glance

Eight services are priced on the homepage and pricing page (starting prices,
USD; final quote after strategy review):

| Service | From |
| --- | ---: |
| MT4 Expert Advisor Development | $69 |
| MT5 Expert Advisor Development | $69 |
| TradingView Indicator Development | $15 |
| Pine Script Strategy Development | $19 |
| Indicator-to-EA Conversion | $39 |
| Existing EA Modification | $19 |
| EA Bug Fixing & Troubleshooting | $29 |
| Custom Trading Automation | $89 |

## Project Status

- **Live website:** deployed and publicly reachable on a `vercel.app`
  subdomain. Audited on 2026-12-27; findings are in
  [`AUDIT_REPORT.md`](AUDIT_REPORT.md). The live deployment may be newer than
  the latest inspected commit (9 November 2026).
- **Source repository:** `Faradin94/Mr-FardinAlgo` — **public** since
  27 December 2026 (renamed from `mr-fardin-algo-website`), with description,
  website link, and topics set.
- **Secrets audit: completed, verdict SAFE.** Manual inspection plus an
  exhaustive local scan of all 124 files in the main-branch ZIP found zero
  secret patterns (no API keys, tokens, JWTs, passwords, or private keys) —
  only `.env.example` placeholders and 16 `process.env` references. No `.env`
  file was ever committed, the Supabase admin (service-role) client is
  server-only, commit history and all 7 migrations are clean, and no
  credential rotation was needed. `.npmrc` (local Windows path, no token)
  was deleted from `main` in commit `740b8dd` before publication; it remains
  in earlier history and on the `preview` branch.
- **This documentation set** is published with the source; the README
  preserves the earlier README's local-setup instructions.
- **Technology stack:** verified from `package.json` — Next.js, React,
  TypeScript, Tailwind CSS, Framer Motion, Lucide, Supabase, and Resend for
  the website; MQL4, MQL5, Pine Script, MetaTrader 4/5, and TradingView are
  the domain platforms stated on the site. See
  [`TECH_STACK.md`](TECH_STACK.md). Build validation passed on 27 December 2026 (repository ZIP snapshot, Node 24, placeholder environment values): `npm ci` OK, `npm run type-check` PASS (zero errors), `npm run lint` PASS (clean), `npm run build` PASS. `format:check` was not run.

## Design Summary

The site uses a dark navy theme with white headings, blue primary calls to
action, and a green accent. The homepage hero features a robot mascot with
floating platform cards; content is presented in rounded bordered cards with
platform pills. Observed interactions include fade-in on load, an
active-navigation underline, FAQ accordions, and client-side portfolio
category filtering. Mobile layout has not yet been audited (the audit
environment could not emulate a mobile viewport).

## Documentation Map

| Document | Contents |
| --- | --- |
| [`FEATURES.md`](FEATURES.md) | Live-site features merged with code-verified features |
| [`TECH_STACK.md`](TECH_STACK.md) | Verified stack with exact versions |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Source-verified structure, flows, and unknowns |
| [`DEVELOPMENT_PROCESS.md`](DEVELOPMENT_PROCESS.md) | Delivery process and portfolio-launch process |
| [`INSTALLATION.md`](INSTALLATION.md) | Setup instructions |
| [`DEPLOYMENT.md`](DEPLOYMENT.md) | Deployment overview (Vercel) |
| [`SECURITY.md`](SECURITY.md) | Security findings and recommendations |
| [`ACHIEVEMENTS.md`](ACHIEVEMENTS.md) | What I built and accomplished |
| [`AUDIT_REPORT.md`](AUDIT_REPORT.md) | 2026-12-27 live-site audit report |

## Links

- Live website: https://mr-fardin-algo-website.vercel.app/
- Source repository (public): https://github.com/Faradin94/Mr-FardinAlgo
- Author on GitHub: https://github.com/Faradin94
