# Installation — Mr.FardinAlgo

> **Repository status (27 Dec 2026):** this is the **public** repository
> `Faradin94/Mr-FardinAlgo` (renamed from `mr-fardin-algo-website` and made
> public after a completed exhaustive secrets audit, verdict SAFE; branch
> `main`, application commits 7–9 Nov 2026, latest application commit
> 9 Nov 2026, "Launch Mr.FardinAlgo customer portal and admin enquiry
> management"). Anyone can clone it using the steps below. These instructions
> are written against the verified source (stack, scripts, and environment
> variables below). Local validation on 27 December 2026 (repository ZIP
> snapshot, Node 24, placeholder environment values): `npm ci` OK,
> `npm run type-check` PASS (zero errors), `npm run lint` PASS (clean),
> `npm run build` PASS. `format:check` was not run.
>
> The README preserves the earlier README's local-setup, Supabase/RLS,
> deployment, and security-checklist material; this document complements it.

## Verified Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js `^16.2.6` |
| UI library | React `^19.2.6` |
| Language | TypeScript `^6.0.3` (repo language mix: TypeScript 93.9%, PLpgSQL 5.1%) |
| Styling | Tailwind CSS `^4.3.0` |
| Animation | framer-motion `^12.38.0` |
| Icons | lucide-react `^1.16.0` |
| Backend / auth / database | Supabase — `@supabase/ssr` `^0.10.3`, `@supabase/supabase-js` `^2.106.2` |
| Email notifications | Resend (`resend` `^6.12.4`) |
| Tooling | ESLint 9, Prettier 3 |
| Runtime | Node.js **>= 20** |

Project structure (verified): `app/` (public routes including dashboard,
courses, mentorship, blog, enquiry; `admin/enquiries` + `admin/login`;
`auth/callback` + `auth/sign-out`; `api/enquiries` + `api/health`;
`components/`, `contexts/`, `hooks/`, `lib/`, `types/`), `supabase/migrations/`
(7 SQL files: init, rate_limits, rate_limit_atomic_function, add_checked_at_column, rate_limit_eval_and_atomic_function, auth_integration, archive_enquiries),
`proxy.ts`, and the usual Next.js/TypeScript/Tailwind config files.

## Prerequisites

- **Node.js >= 20** and npm.
- **Git**.
- A **Supabase** project of your own (for auth, database, and storage) — its
  URL, anon key, and service-role key.
- A **Resend** account/API key if you want enquiry email notifications to
  work locally.

## Steps

```bash
# 1. Clone the repository
git clone https://github.com/Faradin94/Mr-FardinAlgo.git
cd Mr-FardinAlgo

# 2. Install dependencies
npm install

# 3. Create your local environment file from the template
cp .env.example .env.local
```

Then edit `.env.local` and fill in **your own** values (see the table below).
`.env.example` in the repo contains placeholders only; no real `.env` file has
ever been committed, and the repo `.gitignore` covers `*.env`, `*.key`, and
`*.pem`.

### Supabase migrations

The database schema, Row Level Security (RLS) policies, triggers, storage
buckets, and admin gating (via the `app_metadata` role) are defined in the 4
SQL files under `supabase/migrations/` (init, auth_integration,
rate-limiting set, auth_integration, archive_enquiries). Apply these migrations to your own
Supabase project (e.g. with the Supabase CLI or the SQL editor, in filename
order) before exercising auth, dashboard, or admin flows locally. Follow the
Supabase/RLS notes in the repository README for the project's own guidance.

```bash
# 4. Start the development server
npm run dev
```

A standard Next.js development server serves the app at
`http://localhost:3000` by default.

## Environment Variables

These are the variable names the code/config actually use (from
`.env.example`). Fill in your own values; never commit `.env.local`.

| Variable | Exposure | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public (browser) | Canonical site URL |
| `NEXT_PUBLIC_SITE_NAME` | Public (browser) | Site display name |
| `NEXT_PUBLIC_SUPABASE_URL` | Public (browser) | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public (browser) | Supabase anon key (RLS still applies) |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server-only secret** | Supabase service-role key — bypasses RLS; used only by the server-only admin client |
| `ENQUIRY_IP_SALT` | **Server-only secret** | Salt for enquiry IP handling (name suggests salted IP hashing) |
| `ADMIN_EMAILS` | **Server-only** | Admin allowlist (comma-separated emails) |
| `RESEND_API_KEY` | **Server-only secret** | Resend API key for notification email |
| `OWNER_NOTIFICATION_EMAIL` | **Server-only** | Address that receives enquiry notifications |
| `CONTACT_FROM_EMAIL` | **Server-only** | From-address for outgoing notification email |

`.env.example` also contains commented-out MT4/MT5/TradingView API variables —
they are placeholders for possible future integrations, not active
configuration.

Rules:

- Anything **server-only** above must never be given a `NEXT_PUBLIC_` prefix,
  never committed, and never pasted into client code. In the verified code,
  the Supabase clients read keys from `process.env`, and the admin
  (service-role) client is server-only.
- Only the four `NEXT_PUBLIC_` values are safe to expose to the browser.
- See [`SECURITY.md`](SECURITY.md) for the full secrets-handling rules and
  the round-1 secrets-audit findings.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | Lint with ESLint 9 |
| `npm run type-check` | TypeScript type-checking |
| `npm run format` | Format with Prettier 3 |
| `npm run format:check` | Check formatting without writing |

> Note: validated on 27 Dec 2026 from the repository ZIP snapshot
> (Node 24, placeholder environment values): `npm ci` OK, `type-check`
> PASS (zero errors), `lint` PASS (clean), `build` PASS (static + dynamic
> routes generated). `format:check` was not run.

## Verifying a Local Setup

1. `npm run dev` starts and the homepage renders.
2. Navigate the main public routes (services, courses, mentorship, blog,
   enquiry) and confirm pages render.
3. Submit a test enquiry against **your own** Supabase project and confirm it
   is stored and (if Resend is configured) a notification email arrives.
4. Sign in and open the customer dashboard; confirm an allowlisted admin
   account can reach `admin/enquiries` and a non-admin cannot.
5. Visit `/api/health` and confirm it responds.
6. Visit an unknown route and confirm the styled 404 page appears.

## Known Live-Site Issues (Not Local-Setup Issues)

The live site was audited on 27 Dec 2026; known issues include a broken
`/services/pine-script-to-mql-conversion` link (404 — the built route is
`/services/pine-script-conversion`, a one-line slug mismatch) and unfinished legal
pages with template placeholders. Live routes also differ somewhat from the
routes in this repo, suggesting the live deployment may be newer than the
9 Nov 2026 commit. See [`AUDIT_REPORT.md`](AUDIT_REPORT.md) for the full list
and the live-vs-repo discrepancy note. Also note: **no Razorpay or other
payment SDK exists in this codebase**, although the live site states a
Razorpay $10 deposit — do not expect a payment flow when running this source.

## Troubleshooting

- **Missing environment variables:** confirm every name in `.env.local`
  matches the table above and that server-only values have no
  `NEXT_PUBLIC_` prefix.
- **Auth/admin flows failing:** confirm the 7 migrations have been applied to
  your Supabase project and that your email is in `ADMIN_EMAILS` (and the
  `app_metadata` role is set) for admin access.
- **No notification email:** confirm `RESEND_API_KEY`,
  `OWNER_NOTIFICATION_EMAIL`, and `CONTACT_FROM_EMAIL` are set and the
  from-address/domain is verified in Resend.
- **Dependency install failures:** confirm Node >= 20, delete `node_modules`,
  and reinstall; do not commit `node_modules`.
- **Port already in use:** stop the process using the dev port or start the
  dev server on another port per the Next.js CLI options.
