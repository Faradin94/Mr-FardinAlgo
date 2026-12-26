# Mr.FardinAlgo — Custom Trading Software Development

[![Live Website](https://img.shields.io/badge/Live_Website-Visit-2563eb?style=for-the-badge)](https://mr-fardin-algo-website.vercel.app/)
[![GitHub Profile](https://img.shields.io/badge/GitHub-Faradin94-111827?style=for-the-badge&logo=github)](https://github.com/Faradin94)
[![Status](https://img.shields.io/badge/Status-Live_website_%C2%B7_public_source_repository-16a34a?style=for-the-badge)](https://mr-fardin-algo-website.vercel.app/)

**Mr.FardinAlgo** is an independent website development project by **Faradin Awati**
([@Faradin94](https://github.com/Faradin94)), based in Belagavi, Karnataka, India.
It is a live business website for custom trading-automation development services:
MetaTrader 4/5 Expert Advisors, TradingView indicators, and Pine Script strategies
built around a client's own trading rules — *"Your Strategy. Engineered. Automated."*

> **🌐 LIVE WEBSITE:** https://mr-fardin-algo-website.vercel.app/
>
> **💻 SOURCE REPOSITORY (public):**
> https://github.com/Faradin94/Mr-FardinAlgo
>
> This is the original source repository, renamed from
> `mr-fardin-algo-website` to `Mr-FardinAlgo` and made public on
> 27 December 2026, after a completed exhaustive secrets audit
> (verdict: SAFE — see [Security & Secrets-Audit Status](#️-security--secrets-audit-status)).

![Mr.FardinAlgo live website preview](https://s0.wp.com/mshots/v1/https%3A%2F%2Fmr-fardin-algo-website.vercel.app%2F?w=1200)

*Live-generated preview of the homepage. Genuine screenshot files (desktop, mobile,
features) will be added to [`screenshots/`](screenshots/) — capture is currently
pending; see [`screenshots/README.md`](screenshots/README.md).*

---

## 📌 Source Code Status — Read This First

This repository contains the original application source (default branch
`main`; application commits dated 7–9 November 2026, latest application commit
9 November 2026). The stack, structure, scripts, and environment-variable
names documented below are taken from that source — they are not estimates.

How it was published (27 December 2026):

1. **Secrets audit first** — an exhaustive audit was completed before going
   public: manual inspection plus a local scan of all 124 files in the
   main-branch ZIP found zero secret patterns (no API keys, tokens, JWTs,
   passwords, or private keys) — only `.env.example` placeholders and
   16 `process.env` references. Commit history and all 7 migrations are
   clean. Verdict: **SAFE**; no credential rotation was needed
   (details under [Security & Secrets-Audit Status](#️-security--secrets-audit-status)).
2. **`.npmrc` removed** — it contained a local Windows path and was deleted
   from `main` in commit `740b8dd` before publication (it remains in earlier
   history and on the `preview` branch; it contained no token).
3. **Renamed and made public** — `mr-fardin-algo-website` was renamed to
   `Mr-FardinAlgo`, given its description, website link, and topics, and
   changed to public: https://github.com/Faradin94/Mr-FardinAlgo
4. **Documentation published** — this README and the `docs/` set were
   published to the public repository in 3 commits (latest `5adfa96`).

This README replaces the repository's earlier README; its local-setup
instructions are preserved in the Installation & Development section below.

Two honesty notes that apply throughout this document:

- **Site-stated vs. code-verified:** the live website states that the $10
  booking deposit is paid via **Razorpay**, but the audited codebase contains
  **no Razorpay or other payment SDK**. Live routes such as
  `/request-a-quote`, `/book-ea`, `/portfolio`, and `/how-it-works` also differ
  from the routes in the audited repository, which suggests the live
  deployment may be newer than the 9 November 2026 commit. Payment and
  live-only features are flagged as site-stated wherever they appear.
- **Build status:** verified locally on 27 December 2026 from the repository ZIP snapshot (Node 24, placeholder environment values): `npm ci` OK, `npm run type-check` PASS (zero errors), `npm run lint` PASS (clean), and `npm run build` PASS (static + dynamic routes generated, including `/how-it-works`, `/portfolio`, `/request-a-quote`, `/auth/login`, `/auth/signup`, `/dashboard`, `/api/enquiries`, `/api/admin/*`, `/api/auth/*`, `/services/pine-script-conversion`, `sitemap.xml`, `robots.txt`). `format:check` was not run.

---

## 🎯 Project Objectives

1. Present custom trading-automation services (MT4/MT5 Expert Advisors,
   TradingView/Pine Script development) in a clear, professional, trustworthy way.
2. Let a prospective client understand the services, starting prices, platforms,
   and delivery process without needing a sales call first.
3. Capture structured project requirements through a guided multi-step
   quote-request form instead of unstructured messages.
4. Offer a low-friction booking path: a $10 advance deposit (credited toward
   the final price) for clients who are ready to start. *(Site-stated; no
   payment SDK was found in the audited code — see the note above.)*
5. Provide account pages (login / create account), a customer
   portal/dashboard, a portfolio of demonstration projects, FAQs, and direct
   contact channels in one place.
6. Give the owner an admin area to manage incoming enquiries, backed by a
   database with Row Level Security and email notifications.

## ✨ Features

### Verified on the Live Website (audited 2026-12-27)

| Page | Route | What it does |
| --- | --- | --- |
| Home | `/` | Hero, development-standards strip, 8 priced services, 4-step process, platforms, "Why Mr.FardinAlgo", deposit CTA, contact block |
| Services | `/services` | Service overview cards with detail pages |
| Pricing | `/pricing` | The same 8 services with starting prices |
| Portfolio | `/portfolio` | 6 demonstration projects (explicitly labelled demo, not client work) with a working category filter |
| How It Works | `/how-it-works` | 4-step delivery process, what-you-receive / what-we-need lists |
| About Us | `/about` | Business introduction |
| FAQ | `/faq` | 7 expandable questions |
| Contact | `/contact` | Contact form plus direct contact details |
| Request a Quote | `/request-a-quote` | 4-step structured requirements form |
| Book EA Project | `/book-ea` | $10 advance-deposit booking (site-stated Razorpay payment) |
| Login / Create Account | `/auth/login`, `/auth/signup` | Email/password authentication UI |
| Privacy / Terms | `/privacy-policy`, `/terms-of-service` | Legal pages (see Known Issues) |

Unknown routes render a styled 404 page.

### Services and Starting Prices (USD, as shown on the live site)

| Service | Starting price |
| --- | ---: |
| MT4 Expert Advisor Development | $69 |
| MT5 Expert Advisor Development | $69 |
| TradingView Indicator Development | $15 |
| Pine Script Strategy Development | $19 |
| Indicator-to-EA Conversion | $39 |
| Existing EA Modification | $19 |
| EA Bug Fixing & Troubleshooting | $29 |
| Custom Trading Automation | $89 |

These are starting prices; the site states the final price is quoted after a
review of the client's strategy and requirements.

### Interactive Features (live site)

- **4-step Request a Quote form** (Contact → Strategy → Review → Confirmation)
  with inline validation, service/platform dropdowns, entry/exit rule fields,
  feature checkboxes, budget/timeline fields, an acknowledgement checkbox, and
  a **file upload** (max 10 MB; PDF, PNG, JPG, JPEG, TXT, DOC, DOCX, ZIP).
- **$10 booking deposit** on `/book-ea`, credited toward the final price. The
  site states payment is via **Razorpay** (UPI / Cards / NetBanking / Wallets).
  This was not verified by completing a transaction, and **no Razorpay or
  payment SDK exists in the audited codebase** — the live deployment may be
  newer than the audited commit.
- **Portfolio category filtering** (client-side) over 6 clearly-labelled
  demonstration projects.
- **FAQ accordions**, active-navigation underline, fade-in page presentation,
  and a dark navy theme with blue primary calls to action and a green accent.
- **Direct contact block** on the homepage (location, working hours
  Monday–Saturday 10:00 AM–10:00 PM IST, email, phone, and WhatsApp channels
  are shown on the site itself).

### Verified in the Source Code (9 Nov 2026 application commit)

The audited application is a full-stack Next.js app, not just marketing pages:

- **Public routes** under `app/`: `about`, `contact`, `courses`, `dashboard`,
  `enquiry`, `faq`, `features`, `get-started`, `legal`, `login`, `mentorship`,
  `pricing`, `resources`, `services`, `signup`, `testimonials`, `tools`, and
  `blog`.
- **Customer portal / dashboard** (`app/dashboard`) for signed-in users.
- **Authentication** with Supabase: `login` and `signup` pages, an
  `auth/callback` route, and an `auth/sign-out` route.
- **Admin enquiry management** (`app/admin/enquiries`, with `app/admin/login`),
  gated by an admin allowlist read from the `ADMIN_EMAILS` environment
  variable and admin role checks via Supabase `app_metadata`.
- **Enquiry API** (`app/api/enquiries`) for submitting enquiries, plus a
  **health API** (`app/api/health`).
- **Email notifications via Resend** (`resend` package; `RESEND_API_KEY`,
  `OWNER_NOTIFICATION_EMAIL`, and `CONTACT_FROM_EMAIL` environment variables).
- **Supabase database** defined by seven SQL migrations in
  `supabase/migrations/` — `init`, rate-limiting set, `auth_integration`, and
  `archive_enquiries` — covering schema, Row Level Security policies,
  triggers, storage buckets, and admin gating.
- **Server-only admin Supabase client** that reads the service-role key from
  environment variables, keeping it out of the browser bundle.

Note the route differences between this codebase and the live site (for
example, live `/request-a-quote`, `/book-ea`, `/portfolio`, and
`/how-it-works` vs. repo `enquiry`, `dashboard`, `courses`, `mentorship`,
`blog`): the live deployment may be newer than the audited 9 November 2026
commit, and the two still need reconciling.

Full live-site detail: [`docs/FEATURES.md`](docs/FEATURES.md).

## 🛠️ Technology Stack (verified from `package.json`)

| Technology | Version | Role |
| --- | --- | --- |
| Next.js | `^16.2.6` | Application framework (App Router, `app/` directory) |
| React | `^19.2.6` | UI library |
| TypeScript | `^6.0.3` | Typed application code (93.9% of the codebase by language) |
| Tailwind CSS | `^4.3.0` | Utility-first styling (via `@tailwindcss/postcss`) |
| Framer Motion | `^12.38.0` | Animation |
| Lucide React | `^1.16.0` | Icons |
| `@supabase/ssr` | `^0.10.3` | Supabase server-side rendering / auth helpers |
| `@supabase/supabase-js` | `^2.106.2` | Supabase client (database, auth, storage) |
| Resend | `^6.12.4` | Transactional email notifications |
| PLpgSQL / SQL | — | Supabase migrations (5.1% of the codebase by language) |

Development tooling: ESLint 9, Prettier 3, Autoprefixer, and PostCSS.
Runtime requirement: **Node.js >= 20**.

Trading platforms and languages the business builds for (stated on the live
site): MQL4 / MQL5 for MetaTrader 4/5 Expert Advisors (`.ex4`/`.ex5`
deliverables), and Pine Script for TradingView indicators and strategies.
The live site is served from Vercel (`vercel.app` subdomain).

**Not in the audited code:** Razorpay or any other payment SDK, despite the
live site stating Razorpay for the $10 deposit. See
[`docs/TECH_STACK.md`](docs/TECH_STACK.md).

## 🏗️ Architecture Overview

```mermaid
flowchart TD
    Visitor["Visitor / prospective client"] --> App["Next.js 16 app (app/)<br/>public routes · courses · mentorship · blog"]
    Customer["Signed-in customer"] --> Portal["Customer portal<br/>app/dashboard"]
    Owner["Owner / admin"] --> Admin["Admin enquiry management<br/>app/admin/enquiries"]
    App --> EnquiryAPI["Enquiry API<br/>app/api/enquiries"]
    App --> HealthAPI["Health API<br/>app/api/health"]
    App --> Auth["Supabase Auth<br/>login · signup · auth/callback · sign-out"]
    Portal --> Supabase[("Supabase<br/>Postgres · RLS · storage buckets")]
    Admin --> Supabase
    EnquiryAPI --> Supabase
    Auth --> Supabase
    EnquiryAPI --> Resend["Resend<br/>owner email notifications"]
    Admin -. "allowlist: ADMIN_EMAILS<br/>+ app_metadata role" .-> Supabase
    Book["Live-site booking page /book-ea<br/>$10 deposit"] -. "site-stated only;<br/>no payment SDK in audited code" .-> Razorpay["Razorpay<br/>(not code-verified)"]
```

Key design points evidenced in the code:

- **Server-only privileged access:** the admin Supabase client reads
  `SUPABASE_SERVICE_ROLE_KEY` from environment variables on the server only;
  browser code uses the anon key under Row Level Security.
- **Admin gating in depth:** an `ADMIN_EMAILS` allowlist in application code
  plus admin role checks via Supabase `app_metadata` in the database layer.
- **Database as code:** schema, RLS policies, triggers, and storage buckets
  are defined in four versioned SQL migrations under `supabase/migrations/`.
- **Enquiry privacy:** an `ENQUIRY_IP_SALT` environment variable exists; its
  name suggests salted hashing of submitter IP addresses for enquiries,
  though this was not code-verified beyond the variable name.

Details: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## 📁 Repository Structure

Application structure in this repository:

```text
Mr-FardinAlgo/
├── app/
│   ├── about/  contact/  courses/  dashboard/  enquiry/  faq/
│   ├── features/  get-started/  legal/  login/  mentorship/
│   ├── pricing/  resources/  services/  signup/  testimonials/
│   ├── tools/  blog/            # public routes
│   ├── admin/
│   │   ├── enquiries/           # admin enquiry management
│   │   └── login/               # admin sign-in
│   ├── auth/
│   │   ├── callback/            # Supabase auth callback
│   │   └── sign-out/            # sign-out route
│   ├── api/
│   │   ├── enquiries/           # enquiry submission API
│   │   └── health/              # health-check API
│   ├── components/              # shared UI components
│   ├── contexts/                # React contexts
│   ├── hooks/                   # custom hooks
│   ├── lib/                     # Supabase clients and utilities
│   └── types/                   # TypeScript types
├── supabase/
│   └── migrations/              # 7 SQL migrations: init, rate limiting (x4), auth_integration,
│                                # archive_enquiries
├── proxy.ts
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── package.json                 # Node >= 20; scripts below
├── .env.example                 # placeholder variable names only
└── .gitignore
```

Portfolio documentation published with the source (this README preserves the
earlier README's setup instructions):

```text
├── README.md                    # This file
├── LICENSE                      # Proprietary — all rights reserved
├── screenshots/
│   └── README.md                # Planned genuine screenshots (pending capture)
└── docs/
    ├── PROJECT_OVERVIEW.md
    ├── FEATURES.md
    ├── TECH_STACK.md
    ├── ARCHITECTURE.md
    ├── DEVELOPMENT_PROCESS.md
    ├── INSTALLATION.md
    ├── DEPLOYMENT.md
    ├── SECURITY.md
    ├── ACHIEVEMENTS.md
    └── AUDIT_REPORT.md
```

## 🚀 Installation & Development

Prerequisites: **Node.js >= 20** and npm, plus a Supabase project (for auth,
database, and storage) and a Resend account (for email notifications) if you
want those features working locally.


```bash
# 1. Clone the repository
git clone https://github.com/Faradin94/Mr-FardinAlgo.git
cd Mr-FardinAlgo

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env.local
# then fill in your own values — never commit .env.local

# 4. Apply the Supabase migrations in supabase/migrations/ (in order)
#    to your Supabase project, so schema, RLS policies, triggers,
#    and storage buckets exist.

# 5. Run the development server
npm run dev
```

### Available Scripts (from `package.json`)

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `npm run dev` | Start the development server |
| `build` | `npm run build` | Production build |
| `start` | `npm start` | Start the production server |
| `lint` | `npm run lint` | Run ESLint |
| `type-check` | `npm run type-check` | Run TypeScript type checking |
| `format` | `npm run format` | Format code with Prettier |
| `format:check` | `npm run format:check` | Check formatting without writing |

Build validation (27 December 2026, repository ZIP snapshot, Node 24,
placeholder environment values): `npm ci` OK, `npm run type-check` PASS
(zero errors), `npm run lint` PASS (clean), `npm run build` PASS.
`format:check` was not run.

See [`docs/INSTALLATION.md`](docs/INSTALLATION.md) for environment setup and
[`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for the deployment overview (the
live site is served from Vercel).

## 🔐 Environment Configuration

[`.env.example`](.env.example) contains
**placeholder variable names only**, no values and no secrets. Copy it to
`.env.local` and fill in your own values; never commit `.env.local`. In
production, set the same variables in the hosting provider's (Vercel)
environment-variable settings.

| Variable | Exposure | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical site URL |
| `NEXT_PUBLIC_SITE_NAME` | Public | Site display name |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Supabase anon key (safe only with RLS policies in place) |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server-only secret** | Privileged admin Supabase client; bypasses RLS |
| `ENQUIRY_IP_SALT` | **Server-only secret** | Salt whose name suggests salted IP hashing for enquiries |
| `ADMIN_EMAILS` | Server-only | Admin allowlist for the admin area |
| `RESEND_API_KEY` | **Server-only secret** | Resend email API key |
| `OWNER_NOTIFICATION_EMAIL` | Server-only | Where enquiry notifications are sent |
| `CONTACT_FROM_EMAIL` | Server-only | From-address for outgoing email |

The repository's `.env.example` also contains commented-out MT4/MT5/
TradingView API variables for possible future integrations; they are not
required to run the site.

Rules followed by this project:

- Real secrets live only in local `.env.local` files and in the hosting
  provider's environment-variable settings — never in Git.
- `.gitignore` excludes environment files (except `.env.example`),
  `node_modules`, and build outputs.
- The Supabase **service-role key must never** be exposed to the browser or
  committed; only the anon/public key belongs in client-side configuration,
  protected by Row Level Security.

See [`docs/SECURITY.md`](docs/SECURITY.md).

## 🛡️ Security & Secrets-Audit Status

Security measures evidenced in the audited code:

- Server-only admin Supabase client reading the service-role key from
  environment variables; keys are read from `process.env`, not hardcoded in
  the inspected files.
- Row Level Security policies, triggers, and storage buckets defined in
  versioned SQL migrations; admin gating via `app_metadata` role.
- Admin allowlist from `ADMIN_EMAILS` for the admin enquiry area.
- `ENQUIRY_IP_SALT` variable (name suggests salted IP hashing for enquiries;
  not code-verified beyond the name).
- Resend-based email notifications with the API key held server-side.

**Pre-publication secrets audit — completed 27 Dec 2026, verdict: SAFE.**

- Methodology: manual inspection of the highest-risk files, commit history,
  and all 7 migrations, followed by an exhaustive local scan of all 124 files
  in the main-branch ZIP.
- Result: **zero secret patterns** — no API keys, tokens, JWTs, passwords, or
  private keys anywhere. Only `.env.example` placeholders and
  16 `process.env` references were found.
- No `.env` file was ever committed; all keys are read from `process.env`;
  the admin client is server-only; migrations contain schema/RLS only.
- Commit history is clean of credential files; the owner is the sole
  collaborator; there are no webhooks or deploy keys.
- `.npmrc` (which contained a local Windows path, no token) was deleted from
  `main` in commit `740b8dd` before publication; it remains in earlier
  history and on the `preview` branch.
- No credential rotation was needed. On that basis the repository was
  renamed to `Mr-FardinAlgo` and made public on 27 Dec 2026. The live-site
  audit (2026-12-27) also found no exposed secrets on the public pages.

## 🏆 What I Built and Accomplished

Verifiable work, from the live website (audited 2026-12-27) and the source
code (audited at the 9 November 2026 commit):

- **Designed, built, and shipped a complete live business website** —
  marketing, pricing, portfolio, process, FAQ, contact, quote capture,
  booking, and account pages, deployed on Vercel and publicly reachable.
- **Built a full-stack Next.js 16 / React 19 / TypeScript application**
  (TypeScript 93.9% of the codebase) with Tailwind CSS 4, Framer Motion
  animations, and Lucide icons.
- **Implemented a customer portal and authentication** — Supabase-backed
  login/signup, auth callback and sign-out routes, and a signed-in dashboard.
- **Implemented admin enquiry management** — an admin area with its own login,
  an `ADMIN_EMAILS` allowlist, and database-level admin gating via
  `app_metadata` role.
- **Designed the database as code** — seven SQL migrations covering schema,
  Row Level Security policies, triggers, storage buckets, enquiry archiving,
  and portal foundations.
- **Built API routes and notifications** — an enquiry submission API, a
  health-check API, and Resend email notifications to the owner.
- **Kept secrets out of the codebase** — environment-variable configuration
  throughout, a server-only service-role client, and a placeholders-only
  `.env.example`; the completed exhaustive secrets audit (124 files scanned,
  zero secret patterns) confirmed no committed credentials before this
  repository was made public.
- **Built a structured lead-capture flow** on the live site: a 4-step quote
  form with inline validation, dropdowns, feature checkboxes,
  budget/timeline capture, and a constrained file upload (type and 10 MB size
  limits stated in the UI).
- **Created an honest portfolio section**: 6 demonstration projects with
  working category filtering, explicitly labelled as demos rather than
  presented as client work.
- **Delivered a consistent visual system**: dark navy theme, robot-mascot
  hero with floating platform cards, rounded bordered cards, platform pills,
  FAQ accordions, active-nav states, and fade-in presentation.
- **Wrote the service catalogue and process content**: 8 priced services,
  platform pages for MT4/MT5/TradingView, a 4-step delivery process, and a
  risk disclaimer stating trading results are not guaranteed.

No user, revenue, or traffic metrics are claimed — none have been verified.
Expanded version: [`docs/ACHIEVEMENTS.md`](docs/ACHIEVEMENTS.md).

## ⚠️ Known Issues (From the 2026-12-27 Live-Site Audit)

Documented openly; fixes are planned (see Future Improvements):

1. One broken service detail link: the live site links to
   `/services/pine-script-to-mql-conversion` (404), but the built route is
   `/services/pine-script-conversion` — a one-line slug mismatch to fix.
2. Privacy Policy and Terms pages still contain unfinished template
   placeholders (e.g. `[Date]`, `[Your Legal Name / Business Name]`).
3. Some optional-parameter placeholders on `/book-ea` are shifted by one field.
4. The desktop header is crowded; several nav labels wrap to two lines.
5. Pages render very dim initially due to a slow fade-in.
6. Service presentation is inconsistent: 8 priced services on Home/Pricing
   vs 4 unpriced cards on `/services`.
7. Auth pages reuse the generic homepage browser title.
8. The quote form's phone placeholder shows the business's real number.
9. The contact form has no required-field markers.
10. Mobile layout has not yet been audited (the audit browser could not
    emulate a mobile viewport), and genuine screenshot files are pending.
11. **Payment discrepancy:** the live site states Razorpay for the $10
    deposit, but the audited codebase has no Razorpay/payment SDK; live
    routes also differ from repo routes, suggesting the live deployment may
    be newer than the 9 November 2026 commit. This needs reconciling.

Full report: [`docs/AUDIT_REPORT.md`](docs/AUDIT_REPORT.md).

## 🔭 Future Improvements

- Enable GitHub secret scanning (with push protection) and Dependabot
  alerts/updates, which were off at audit time.
- Reconcile the live deployment with the repository: confirm the current
  production code, the Razorpay/payment implementation (site-stated, not in
  the audited code), and the route differences.
- Run `npm run format:check` and record the result (build, type-check,
  and lint all passed on 27 December 2026; see Build status above).
- Add genuine desktop/mobile/feature screenshots to `screenshots/`.
- Fix the Pine Script conversion link slug (`pine-script-to-mql-conversion`
  → `pine-script-conversion`) and align the `/services` page
  with the 8 priced services.
- Complete the Privacy Policy and Terms of Service with real legal details.
- Fix `/book-ea` placeholder alignment, header crowding, and fade-in timing.
- Audit and polish the mobile responsive layout.
- Add per-page titles/metadata for auth and service detail pages.

## 👤 Author

**Faradin Awati** — independent developer, Belagavi, Karnataka, India.

- GitHub: https://github.com/Faradin94
- Live project: https://mr-fardin-algo-website.vercel.app/
- Source repository (public): https://github.com/Faradin94/Mr-FardinAlgo

## 📄 License

Proprietary — all rights reserved. See [`LICENSE`](LICENSE). The code and
content are published for portfolio review; reuse requires the owner's
written permission. The owner may relicense the project in the future.

---

*Trading involves risk. Mr.FardinAlgo develops software around a client's
rules and does not guarantee trading results — as stated on the live website.*
