# Architecture — Mr.FardinAlgo

This document describes the architecture **verified from the source code**
(this public repository, `Faradin94/Mr-FardinAlgo`, formerly
`mr-fardin-algo-website`; `main`, latest application commit 9 November 2026)
merged with the **live-site audit** of 2026-12-27. Where the
live site and the source disagree, that is flagged; the live deployment may
be newer than the inspected commit. Anything not evidenced is listed under
"Explicit Unknowns" rather than guessed.

## System Shape

Mr.FardinAlgo is a Next.js 16 (App Router) application with a Supabase
backend, deployed on Vercel. It has four surfaces:

1. **Public site** — marketing and content pages plus enquiry capture.
2. **Customer portal** — Supabase Auth accounts with a `dashboard` route.
3. **Admin area** — enquiry management behind an allowlist and a database
   role.
4. **API routes** — enquiry submission and a health check, with Resend email
   notifications to the owner.

```mermaid
flowchart TD
    Visitor["Visitor / prospective client"] --> Site["Next.js 16 app on Vercel<br/>mr-fardin-algo-website.vercel.app"]
    Customer["Registered customer"] --> Site
    Admin["Owner / admin"] --> Site

    Site --> Public["Public routes<br/>about · contact · courses · enquiry<br/>faq · features · get-started · legal<br/>mentorship · pricing · resources<br/>services · testimonials · tools · blog"]
    Site --> Portal["Customer portal<br/>login · signup · dashboard<br/>auth/callback · sign-out"]
    Site --> AdminArea["Admin area<br/>admin/login · admin/enquiries"]
    Site --> API["API routes<br/>api/enquiries · api/health"]

    Portal --> Supabase["Supabase<br/>Postgres + Auth + Storage<br/>Row Level Security"]
    AdminArea --> Supabase
    API --> Supabase
    API --> Resend["Resend<br/>owner notification email"]

    Site -. "site-stated only —<br/>no payment SDK in source" .-> Razorpay["Razorpay<br/>$10 deposit (live /book-ea)"]
```

*Solid arrows are evidenced in source. The dashed Razorpay connection is
stated on the live site but has no corresponding code in the inspected
repository.*

## Repository Structure (Verified)

```text
app/                  Next.js App Router — all routes (below)
components/           Shared UI components
contexts/             React contexts
hooks/                Custom React hooks
lib/                  Shared library code (incl. Supabase clients)
types/                TypeScript type definitions
supabase/migrations/  7 SQL migrations (schema, RLS, triggers, storage, rate limiting)
proxy.ts              Next.js proxy (request pipeline entry point)
next.config.js        Next.js configuration
tailwind.config.ts    Tailwind CSS configuration
tsconfig.json         TypeScript configuration
eslint.config.mjs     ESLint 9 flat config
.env.example          Environment variable names (placeholders only)
```

There is no `src/` directory; the app code sits at the repository root.
The codebase is 93.9% TypeScript and 5.1% PLpgSQL by language share.

### `proxy.ts`

A `proxy.ts` file exists at the repository root. In Next.js, this is the
request-pipeline entry point (the successor to middleware) and is typically
where session refresh and route protection for authenticated areas are wired
up — consistent with this project's Supabase SSR auth. **That role is an
inference from the framework convention; the file's exact internals were not
audited line-by-line for this document.**

## Routes (Verified in Source)

### Public

| Route | Purpose |
| --- | --- |
| `/` | Homepage |
| `about` | About the business |
| `contact` | Contact page |
| `courses` | Courses content |
| `enquiry` | Enquiry capture |
| `faq` | Frequently asked questions |
| `features` | Features page |
| `get-started` | Onboarding / entry page |
| `legal` | Legal pages |
| `mentorship` | Mentorship offering |
| `pricing` | Pricing |
| `resources` | Resources content |
| `services` | Services overview |
| `testimonials` | Testimonials |
| `tools` | Tools content |
| `blog` | Blog |

### Customer Portal and Auth

| Route | Purpose |
| --- | --- |
| `login` | Customer sign-in (Supabase Auth) |
| `signup` | Customer account creation |
| `dashboard` | Customer portal landing area |
| `auth/callback` | Completes the Supabase auth flow |
| sign-out | Ends the session |

### Admin

| Route | Purpose |
| --- | --- |
| `admin/login` | Dedicated admin sign-in |
| `admin/enquiries` | Enquiry review/management |

### API

| Route | Purpose |
| --- | --- |
| `api/enquiries` | Enquiry submission endpoint |
| `api/health` | Health check |

### Live-Site Routes Not in Source

The live site (2026-12-27 audit) additionally exposes `/request-a-quote`
(4-step form), `/book-ea` ($10 deposit), `/portfolio` (6 demo projects with
client-side filtering), `/how-it-works`, `/auth/login`, `/auth/signup`,
`/privacy-policy`, and `/terms-of-service`, plus a styled 404 page. These do
not match the repository route tree above, which is the main evidence that
**the live deployment may be newer than the 9 November 2026 commit**.

## Data Layer (Verified)

Supabase Postgres, defined by seven migrations in `supabase/migrations/`:

| Migration | Evidenced scope |
| --- | --- |
| `init` | Initial schema |
| `auth_integration` | Ties application data to Supabase Auth |
| `archive_enquiries` | Enquiry archiving (archived_at, admin-only RLS) |
| `rate_limits` + 3 updates | Atomic rate-limit checks for the enquiry API |

Across the migrations: table schema, **Row Level Security policies**,
triggers, storage buckets, and **admin gating via an `app_metadata` role**.
Exact table/column definitions beyond this scope are listed as unknown
below — they were not transcribed for this document.

Access pattern:

- **Browser** uses the public anon key (`NEXT_PUBLIC_SUPABASE_ANON_KEY`),
  constrained by RLS.
- **Server** uses `@supabase/ssr` for session-aware clients, and a
  **server-only admin client** holding the service-role key
  (`SUPABASE_SERVICE_ROLE_KEY`, read from the environment) for privileged
  operations. The service-role key is never shipped to the browser.

## Flows (Evidenced)

### Enquiry Submission

```text
Visitor → enquiry form → api/enquiries → Supabase (RLS-protected tables)
                                      → Resend → owner notification email
Owner → admin/login → admin/enquiries → review / archive
```

- `ENQUIRY_IP_SALT` is configured; its name suggests salted hashing of
  submitter IPs (abuse/rate-limit tracking without storing raw IPs). The
  exact mechanism was not confirmed line-by-line.
- Notification addressing is environment-driven: `RESEND_API_KEY`,
  `OWNER_NOTIFICATION_EMAIL`, `CONTACT_FROM_EMAIL`.
- The live site's 4-step `/request-a-quote` form (inline validation,
  entry/exit rule fields, ≤10 MB file upload, acknowledgement checkbox) was
  observed in the UI but not submitted; its exact wiring into this pipeline
  is unconfirmed given the route differences noted above.

### Authentication

```text
signup / login → Supabase Auth → auth/callback → session (SSR cookies)
              → dashboard (customer portal) · sign-out ends session
```

- Session handling uses `@supabase/ssr`, the standard server-side pattern for
  Next.js.
- No sign-in was attempted during the live audit, so the account experience
  is verified structurally from source, not exercised end-to-end.

### Admin Access

Two independent gates are evidenced:

1. **`ADMIN_EMAILS` allowlist** (environment variable) at the application
   level.
2. **`app_metadata` role** checked by the database RLS policies.

### Booking / Payment — ⚠️ Not in Source

The live `/book-ea` page states a $10 deposit via Razorpay (UPI / Cards /
NetBanking / Wallets), credited toward the final price. **No Razorpay or
other payment SDK, order-creation route, signature verification, or webhook
handler exists in the inspected source.** Whether payment is implemented in a
newer deployment, handled outside this codebase, or not yet implemented is
unknown; no payment architecture is claimed.

## Presentation Layer

Verified from source: React 19 components styled with Tailwind CSS 4
(`@tailwindcss/postcss`), animated with Framer Motion, icons from Lucide.

Observed live: dark navy theme, white headings, blue primary CTAs, green
accent, robot-mascot hero with floating platform cards, rounded bordered
cards, platform pills, mock `strategy.mq5` code panel, fade-in on load
(currently slow — pages render very dim initially), active-nav underline,
FAQ accordions, client-side portfolio filtering, styled 404. Mobile/
responsive behaviour has **not yet been audited** (the audit browser could
not emulate a mobile viewport).

## Configuration (Verified)

Environment variables are declared in `.env.example` as placeholders only —
no real values are committed:

`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`,
`ENQUIRY_IP_SALT`, `ADMIN_EMAILS`, `RESEND_API_KEY`,
`OWNER_NOTIFICATION_EMAIL`, `CONTACT_FROM_EMAIL`, plus commented placeholders
for future MT4/MT5/TradingView API variables. Node.js >= 20 is required.

## Explicit Unknowns

- Exact table/column schemas, relationships, and indexes beyond the four
  migration names and their evidenced scope.
- The internals of `proxy.ts` beyond its presence and conventional Next.js
  role (labelled inference above).
- Which commit/version the live Vercel deployment is running, and how the
  live-only routes (`/request-a-quote`, `/book-ea`, `/portfolio`,
  `/how-it-works`) relate to the repository code.
- The Razorpay payment implementation, if any (absent from inspected source).
- The exact `ENQUIRY_IP_SALT` mechanism.
- Rendering mode per route (SSR/SSG/CSR), caching strategy, and any
  analytics/monitoring — none evidenced in `package.json`.
- Test coverage — no test script or test framework is declared.
- Build validation passed on 27 December 2026 (repository ZIP snapshot,
  Node 24, placeholder env): `npm ci` OK, type-check PASS (zero errors),
  lint PASS (clean), production build PASS. `format:check` was not run.
