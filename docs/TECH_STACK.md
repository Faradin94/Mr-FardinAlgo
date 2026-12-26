# Technology Stack — Mr.FardinAlgo

The website's stack is **verified from the source code** (this public
repository, `Faradin94/Mr-FardinAlgo`, formerly `mr-fardin-algo-website`;
`main`, latest application commit 9 November 2026):
`package.json`, configuration files, route structure, and Supabase
migrations. Versions below are the exact ranges declared in `package.json`.
Build validation passed on 27 December 2026 (repository ZIP snapshot, Node 24, placeholder environment values): `npm ci` OK, `npm run type-check` PASS (zero errors), `npm run lint` PASS (clean), `npm run build` PASS. `format:check` was not run.

## Application Stack (Verified from `package.json`)

| Technology | Version | Role in this project |
| --- | --- | --- |
| **Next.js** | `^16.2.6` | Application framework: App Router file-based routing (`app/`), server and client components, API routes (`api/enquiries`, `api/health`), and the `proxy.ts` request pipeline |
| **React** | `^19.2.6` | UI component model underlying every page and interactive element (forms, accordions, filtering, dashboard, admin) |
| **TypeScript** | `^6.0.3` | Statically typed codebase — 93.9% of the repository by language share; components, contexts, hooks, `lib/`, and `types/` are all TypeScript |
| **Tailwind CSS** | `^4.3.0` (via `@tailwindcss/postcss`) | Utility-first styling behind the dark navy theme, cards, pills, and layout; configured in `tailwind.config.ts` |
| **Framer Motion** | `^12.38.0` | Animation library behind the fade-in presentation and hero motion observed on the live site |
| **Lucide** (`lucide-react`) | `^1.16.0` | Icon set used across the UI |
| **Supabase** (`@supabase/supabase-js`) | `^2.106.2` | Backend platform: Postgres database, Auth, storage buckets, and Row Level Security |
| **Supabase SSR** (`@supabase/ssr`) | `^0.10.3` | Server-side Supabase client and session handling for Next.js (auth callback, sign-out, protected dashboard/admin routes) |
| **Resend** | `^6.12.4` | Transactional email: owner notifications for new enquiries |

**Runtime:** Node.js **>= 20** (declared in `package.json` engines).

**Language share:** TypeScript 93.9%, PLpgSQL 5.1% (the Supabase migrations),
remainder other.

## Backend and Data (Verified)

- **Supabase Postgres** with four SQL migrations in `supabase/migrations/`:
  `init`, `rate_limits` (+ updates), `auth_integration`, and `archive_enquiries` —
  covering schema, **Row Level Security policies**, triggers, storage
  buckets, and admin gating via an `app_metadata` role.
- **Supabase Auth** for customer accounts (login/signup, `auth/callback`,
  sign-out) and the admin area.
- **Server-only admin client**: the service-role key
  (`SUPABASE_SERVICE_ROLE_KEY`) is read from the environment and used only on
  the server; the browser uses the public anon key
  (`NEXT_PUBLIC_SUPABASE_ANON_KEY`) constrained by RLS.
- **Admin allowlist**: `ADMIN_EMAILS` environment variable gates admin access
  alongside the database role.
- **`ENQUIRY_IP_SALT`**: environment variable whose name suggests salted
  hashing of enquiry submitter IPs; the exact mechanism was not confirmed
  line-by-line.
- **Resend** for owner notification email (`RESEND_API_KEY`,
  `OWNER_NOTIFICATION_EMAIL`, `CONTACT_FROM_EMAIL`).

### Environment Variables (Names Only)

Declared in `.env.example` with placeholder values; no real values are
committed:

`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`,
`ENQUIRY_IP_SALT`, `ADMIN_EMAILS`, `RESEND_API_KEY`,
`OWNER_NOTIFICATION_EMAIL`, `CONTACT_FROM_EMAIL`. Commented-out placeholders
also exist for future MT4/MT5/TradingView API variables.

## Tooling and Scripts (Verified)

Dev dependencies: **ESLint 9** (`eslint.config.mjs`), **Prettier 3**,
**Autoprefixer**, and **PostCSS**. TypeScript is configured in
`tsconfig.json`; Next.js in `next.config.js`.

`package.json` scripts:

| Script | Purpose |
| --- | --- |
| `dev` | Run the development server |
| `build` | Production build |
| `start` | Serve the production build |
| `lint` | ESLint over the codebase |
| `type-check` | TypeScript type checking |
| `format` | Prettier formatting |
| `format:check` | Verify formatting without writing |

## Hosting (Verified)

**Vercel** — the live site is served from
https://mr-fardin-algo-website.vercel.app/, and the repository README covers
Vercel deployment. Note the live deployment may be newer than the inspected
9 November 2026 commit (live routes differ from repository routes; see
[`FEATURES.md`](FEATURES.md)).

## Domain Tooling (Services Delivered Through the Site)

Separate from the website's own stack, the services sold through the site are
delivered in the trading platforms' native languages, as stated on the live
site:

| Technology | Role |
| --- | --- |
| **MQL4** | MetaTrader 4 Expert Advisors and indicators |
| **MQL5** | MetaTrader 5 Expert Advisors and indicators |
| **Pine Script** | TradingView indicators and strategies |
| **MetaTrader 4 / 5** | Platforms the delivered software runs on; `.ex4` / `.ex5` compiled deliverables with source code |
| **TradingView** | Charting platform for indicators/strategies and conversion source |

## ⚠️ Site-Stated but Not in Code: Razorpay

The live `/book-ea` page states "Secure payment via Razorpay" (UPI / Cards /
NetBanking / Wallets) for the $10 booking deposit. **No Razorpay dependency —
and no other payment SDK — exists in the inspected `package.json` or source.**
Razorpay is therefore listed as site-stated only, not part of the verified
stack. It may be implemented in a newer deployment, handled outside this
codebase, or not yet implemented.

## Explicitly Unknown

- Exact database table/column schemas beyond the seven migration names and
  their evidenced scope (schema, RLS, triggers, storage buckets, admin
  gating).
- Which version of the code the live Vercel deployment is running.
- Analytics, monitoring, or test tooling — none evidenced in `package.json`
  (no test script or test framework dependency).
- Whether the commented MT4/MT5/TradingView API variables correspond to any
  implemented integration — no such integration is claimed.
