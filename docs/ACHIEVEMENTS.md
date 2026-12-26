# What I Built and Accomplished — Mr.FardinAlgo

I am **Faradin Awati** ([@Faradin94](https://github.com/Faradin94)), an
independent developer based in Belagavi, Karnataka, India.
**Mr.FardinAlgo** (https://mr-fardin-algo-website.vercel.app/) is my own
project: a live business website for custom trading-automation development
services, backed by a customer portal and admin enquiry management system.

Everything below is **verified** — against the application source (this
public repository, `Faradin94/Mr-FardinAlgo`, formerly
`mr-fardin-algo-website`; branch `main`, application commits dated
7–9 Nov 2026) and/or the live website as audited on 27 Dec 2026. I
have deliberately not claimed metrics I cannot evidence — no invented
users, revenue, traffic, or performance scores. Where something is
unfinished or unverified, I say so; the full audit, including defects, is
in [`AUDIT_REPORT.md`](AUDIT_REPORT.md).

## Full-Stack Application (Verified in Source)

- **Built a complete full-stack web application** with Next.js `^16.2.6`,
  React `^19.2.6`, and TypeScript `^6.0.3` (repository language mix:
  TypeScript 93.9%, PLpgSQL 5.1%), running on Node.js >= 20.
- **Structured the codebase properly**: `app/` with public routes (including
  dashboard, courses, mentorship, blog, enquiry), `admin/enquiries` +
  `admin/login`, `auth/callback` + `auth/sign-out`, API routes
  (`api/enquiries`, `api/health`), and shared `components/`, `contexts/`,
  `hooks/`, `lib/`, and `types/` — plus `proxy.ts` and standard
  Next.js/TypeScript/Tailwind configuration.
- **Tooling discipline**: ESLint 9 and Prettier 3 wired up with `lint`,
  `type-check`, `format`, and `format:check` scripts alongside
  `dev`/`build`/`start`. Validated on 27 Dec 2026 (repository ZIP snapshot,
  Node 24, placeholder env): `npm ci` OK, type-check PASS (zero errors),
  lint PASS (clean), production build PASS. (`format:check` not run.)

## Backend: Supabase Auth, Database, and RLS

- **Integrated Supabase end to end** (`@supabase/ssr` `^0.10.3`,
  `@supabase/supabase-js` `^2.106.2`) for authentication, database, and
  storage.
- **Wrote 7 SQL migrations** (`supabase/migrations/`: init,
  rate-limiting set, auth_integration, archive_enquiries) defining the
  schema, **Row Level Security policies**, triggers, and storage buckets —
  database-level access control, versioned in Git like the application
  code.
- **Implemented layered admin gating**: an `ADMIN_EMAILS` allowlist plus
  admin gating via the `app_metadata` role in the migrations.
- **Kept secrets server-side**: Supabase clients read keys from
  `process.env`, and the service-role admin client is server-only. No
  `.env` file has ever been committed (only `.env.example` placeholders),
  and `.gitignore` covers `*.env`/`*.key`/`*.pem` — confirmed by the
  completed exhaustive secrets audit of 27 Dec 2026 (all 124 files scanned,
  zero secret patterns, verdict SAFE; see [`SECURITY.md`](SECURITY.md)).

## Customer Portal and Admin Enquiry Management

The latest commit (9 Nov 2026) is literally titled *"Launch Mr.FardinAlgo
customer portal and admin enquiry management"* — and the code backs it up:

- **Customer portal / dashboard** for signed-in users, with Supabase auth
  flows (`auth/callback`, `auth/sign-out`).
- **Admin enquiry management** (`admin/enquiries` behind `admin/login`),
  restricted by the allowlist + role gating above.
- **Enquiry API** (`api/enquiries`) plus a health endpoint (`api/health`),
  turning website enquiries into structured, manageable records instead of
  loose emails.
- **Email notifications via Resend** (`resend` `^6.12.4`) so new enquiries
  reach the owner promptly, configured through server-only environment
  variables.
- **Abuse-aware enquiry handling**: an `ENQUIRY_IP_SALT` server-only
  variable (name suggests salted hashing of submitter IPs).

## User Interface and Experience

- **Designed a consistent visual identity** with Tailwind CSS `^4.3.0`,
  Framer Motion `^12.38.0` animation, and Lucide icons
  (`lucide-react` `^1.16.0`): dark navy theme, white headings, blue primary
  calls to action, green accent, robot-mascot hero with floating platform
  cards, rounded bordered cards, and platform pills (MT4 / MT5 /
  TradingView) used consistently across sections.
- **Built scannable, decision-friendly pages** (verified live): an
  8-service catalogue with USD starting prices ($15–$89), a 4-step delivery
  process, platform sections, a "Why Mr.FardinAlgo" section with a mock
  `strategy.mq5` code panel, and a 7-question FAQ with accordions.
- **Wrote honest, trust-oriented copy**: starting-price caveats ("submitting
  a quote request does not confirm the final price"), a trading-risk
  disclaimer, and demonstration projects explicitly labelled as demos
  rather than presented as client work.
- **Complex form engineering** (verified live): a 4-step Request a Quote
  form (Contact → Strategy → Review → Confirmation) with inline validation,
  service/platform dropdowns, entry/exit rule fields, feature checkboxes,
  budget/timeline capture, an acknowledgement checkbox, service
  preselection from homepage cards, and a constrained file upload (UI-stated
  max 10 MB; PDF/PNG/JPG/JPEG/TXT/DOC/DOCX/ZIP).
- **Portfolio with working category filtering** over 6 demonstration
  projects, filtered client-side without page reloads, and a styled 404
  page for unknown routes.

## Deployment

- **Deployed and live on Vercel** at
  https://mr-fardin-algo-website.vercel.app/, audited in production
  (desktop viewport) across all main routes and forms on 27 Dec 2026.
- Environment-based configuration throughout: public values via
  `NEXT_PUBLIC_*`, secrets server-only in hosting environment variables.

## Honest Caveats (Verified, Not Hidden)

- **Live-vs-repo discrepancy**: live routes (`/request-a-quote`,
  `/book-ea`, `/portfolio`, `/how-it-works`) differ from repo routes, so
  the live deployment may be newer than the 9 Nov 2026 commit. The live
  site states a Razorpay $10 deposit, but **no Razorpay/payment SDK exists
  in this codebase** — I do not claim a verified payment integration.
- **Known live defects** from the 27 Dec 2026 audit: one broken service
  link (live site links to `/services/pine-script-to-mql-conversion` → 404;
  built route is `/services/pine-script-conversion` — a one-line slug
  mismatch), legal pages still
  containing template placeholders, shifted booking-form placeholders, a
  crowded desktop header, slow fade-in, and service-list inconsistency
  between pages. Each is tracked in [`AUDIT_REPORT.md`](AUDIT_REPORT.md).
- **Repository published**: after the completed exhaustive secrets audit
  (verdict SAFE) and removal of `.npmrc` from `main`, I renamed the
  repository to `Mr-FardinAlgo` and made it public on 27 Dec 2026.
- Mobile/responsive behaviour and genuine screenshot files are still to be
  audited/captured, and are labelled as pending rather than claimed.

## Testing, Auditing, and Honest Iteration

- I commissioned a **full live-site audit** and an **exhaustive code/secrets
  audit** (both 27 Dec 2026) before making this repository public — and I
  am publishing their findings, including the unflattering ones. Finding
  and documenting defects in my own product, instead of hiding them, is
  part of how I work.
- The README preserves the earlier README's local-setup, Supabase/RLS,
  deployment, and security-checklist material; these docs complement it.

## What This Project Demonstrates

For a junior / aspiring full-stack developer role, this project evidences:

- Taking a product from idea to a **live, deployed full-stack application**
  end to end — frontend, API routes, database, auth, and email.
- **Modern stack fluency**: Next.js 16, React 19, TypeScript, Tailwind
  CSS 4, Framer Motion.
- **Backend and security fundamentals**: Supabase auth, SQL migrations,
  Row Level Security, admin allowlisting and role gating, server-only
  secrets, environment-based configuration.
- **Real product features**: customer portal/dashboard, admin enquiry
  management, enquiry API with notifications and a health endpoint.
- **Complex form engineering**: multi-step state, inline validation,
  dropdowns/checkboxes, constrained file upload, acknowledgements.
- **Professional documentation and audit discipline**: verified claims,
  labelled unknowns, published known issues, and a secrets audit before
  making the repository public.

## Links

- Live website: https://mr-fardin-algo-website.vercel.app/
- GitHub profile: https://github.com/Faradin94
- Source repository (public): https://github.com/Faradin94/Mr-FardinAlgo
