# Features — Mr.FardinAlgo

Features below come from two verified sources, labelled throughout:

- **Live site** — verified on https://mr-fardin-algo-website.vercel.app/
  during the audit of 2026-12-27. No form was submitted and no sign-in was
  attempted.
- **Source code** — verified by inspecting this repository,
  `Faradin94/Mr-FardinAlgo` (formerly `mr-fardin-algo-website`; `main`,
  latest application commit 9 November 2026,
  *"Launch Mr.FardinAlgo customer portal and admin enquiry management"*).

Where the two disagree, that is flagged explicitly rather than smoothed over.
In particular: **the live site states Razorpay payments, but no payment SDK
exists in the inspected source**, and several live routes differ from the
repository routes — the live deployment may be newer than the 9 November 2026
commit.

## Navigation (Live Site)

The header navigation exposes these destinations:

| Label | Route |
| --- | --- |
| Home | `/` |
| Services | `/services` |
| Pricing | `/pricing` |
| Portfolio | `/portfolio` |
| How It Works | `/how-it-works` |
| About Us | `/about` |
| FAQ | `/faq` |
| Contact | `/contact` |
| Login | `/auth/login` |
| Create Account | `/auth/signup` |
| Request a Quote | `/request-a-quote` |
| Book EA Project $10 | `/book-ea` |

Observed behaviour: the active page is indicated with an underline. The header
is crowded at desktop width and several labels wrap to two lines (tracked as a
known issue in [`AUDIT_REPORT.md`](AUDIT_REPORT.md)).

## Homepage (`/`, Live Site)

Sections in order:

1. **Hero** — "Custom Trading Automation" eyebrow, headline
   *"Your Strategy. Engineered. Automated."*, supporting copy explaining that
   MT4/MT5 Expert Advisors, TradingView indicators, and Pine Script solutions
   are built around the client's rules, not a template. Robot mascot visual
   with floating platform cards.
2. **Development-standards strip** — "Reliable & Optimised" (clean, efficient,
   maintainable code), "Structured Testing" (thorough testing before
   delivery), "Ongoing Support" (technical assistance and troubleshooting).
3. **Services** — "Our Trading Automation Services": the 8 priced services
   (table below), each with a short description, platform tags, and a
   "Request a Quote" call to action. A note clarifies these are starting
   prices and that submitting a quote request does not confirm a final price.
4. **Process** — "A Clear Path From Strategy to Delivery": 4 steps
   (Strategy & Requirements → Development → Testing & Optimization →
   Delivery & Support), linking to `/how-it-works`.
5. **Platforms** — MetaTrader 4 (MQL4), MetaTrader 5 (MQL5, multi-currency /
   multi-timeframe), and TradingView (Pine Script, conversion to MQL4/MQL5).
6. **Why Mr.FardinAlgo** — "A Transparent, Engineering-Led Approach", with a
   mock `strategy.mq5` code panel and four points: strategy-first
   development, clean maintainable code, structured testing, post-delivery
   support.
7. **Booking CTA** — "Ready to Automate Your Strategy?": $10 advance deposit
   credited toward the final price, or a free quotation. Includes the risk
   disclaimer: trading involves risk and results are not guaranteed.
8. **Direct contact block** — location (Belagavi, Karnataka, India), working
   hours (Monday–Saturday, 10:00 AM–10:00 PM IST), and email / phone /
   WhatsApp channels (shown on the site itself).
9. **Footer.**

## Services and Pricing (`/services`, `/pricing`, Live Site)

The homepage and `/pricing` present the same 8 services with USD starting
prices; the final price depends on strategy complexity and is quoted after
review:

| # | Service | From (USD) | Platforms | Summary |
| --- | --- | ---: | --- | --- |
| 1 | MT4 Expert Advisor Development | $69 | MT4 | Full strategy implementation, entry/exit logic, risk management, MQL4 source delivery |
| 2 | MT5 Expert Advisor Development | $69 | MT5 | Advanced features, multi-currency/multi-timeframe support, MQL5 source delivery |
| 3 | TradingView Indicator Development | $15 | TradingView | Custom Pine Script indicator, visual plotting, alerts, multi-timeframe support |
| 4 | Pine Script Strategy Development | $19 | TradingView | Entry/exit logic, backtesting parity, alert condition mapping |
| 5 | Indicator-to-EA Conversion | $39 | MT4 / MT5 / TradingView | Convert a TradingView indicator or Pine Script strategy into a MetaTrader EA |
| 6 | Existing EA Modification | $19 | MT4 / MT5 | Add features, adjust parameters, optimise performance |
| 7 | EA Bug Fixing & Troubleshooting | $29 | MT4 / MT5 | Diagnose and fix crashes, wrong signals, execution issues |
| 8 | Custom Trading Automation | $89 | MT4 / MT5 | End-to-end automation from concept to deployed EA, advanced risk management, VPS setup |

The `/services` page presents 4 unpriced service cards with detail pages.
Detail pages for MT4/MT5 EA development, Custom Indicator, and
EA Modification & Debugging work; the Pine Script to MQL Conversion detail
link is **broken (404)** — a verified known issue. The 8-vs-4 presentation
difference between Home/Pricing and `/services` is also tracked as an
inconsistency to fix.

## Portfolio (`/portfolio`, Live Site)

- 6 demonstration projects, **explicitly labelled as demonstrations** rather
  than client work — an honesty choice worth noting for reviewers.
- A working **category filter** (client-side) narrows the project grid
  without a page reload.

Note: `/portfolio` is a live-site route; no `portfolio` route appears in the
inspected source tree (see "Live-vs-Repository Route Differences" below).

## How It Works (`/how-it-works`, Live Site)

- The 4-step process in detail: Submit Your Requirements → Review & Custom
  Quote → Development & Testing → Delivery & Support.
- "What you receive" and "what we need" lists set expectations on both sides.
- Supporting points: no fixed pricing (quoted per strategy), source code
  included with delivery, post-delivery support included.
- The page states a custom proposal is returned within 24 hours of a quote
  request (site-stated service commitment).

## About, FAQ, Contact (Live Site)

- `/about` — business introduction page.
- `/faq` — 7 questions in expandable accordions.
- `/contact` — contact form (name, email, subject, message) plus direct
  contact details. Required fields are **not marked** in the UI (known
  issue).

## Request a Quote (`/request-a-quote`, Live Site)

A guided **4-step form**: Contact → Strategy → Review → Confirmation.

Observed fields and behaviour:

- Contact details step.
- Service and platform **dropdowns**.
- Strategy description with **entry rules** and **exit rules** fields.
- **Feature checkboxes** for optional capabilities.
- **Budget** and **timeline** fields.
- **File upload** with stated constraints: maximum 10 MB; accepted types
  PDF, PNG, JPG, JPEG, TXT, DOC, DOCX, ZIP.
- An **acknowledgement checkbox** before submission.
- **Inline validation** as fields are completed.
- Service-specific entry points: homepage service cards link into the form
  with the chosen service preselected (e.g. `?service=ea-development`).

The form was not submitted during the audit. In the source, enquiry capture
is implemented as an `enquiry` route backed by the `api/enquiries` API route,
with submissions manageable in the admin area and owner notifications sent
via Resend (see below) — but the exact mapping between the live
`/request-a-quote` form and that pipeline is not confirmed, since the live
deployment may be newer than the inspected commit.

## Book EA Project (`/book-ea`, Live Site) — ⚠️ Payment Discrepancy

- **$10 advance deposit**, credited toward the final project price.
- The site states **"Secure payment via Razorpay"** with UPI, Cards,
  NetBanking, and Wallets. Not verified by transacting.
- Strategy detail fields plus **expandable optional parameters** and an
  **agreement checkbox**; submit button labelled "Pay $10 Deposit".
- Known issue: the optional-parameter input placeholders are shifted — each
  field shows the next field's placeholder text.

**Code check:** the inspected source contains **no Razorpay dependency and no
other payment SDK**, and no `book-ea` route. The Razorpay flow is therefore
**site-stated, not code-verified** — it may exist only in a newer deployment,
be handled outside this codebase, or not yet be implemented. No payment
completion, webhook, or reconciliation behaviour is claimed.

## Customer Portal and Authentication (Source Code)

Verified in source (not exercised live — no sign-in was attempted):

- **Login / signup pages** backed by **Supabase Auth** (`@supabase/ssr` for
  server-side session handling, `@supabase/supabase-js` client).
- **`auth/callback`** route for completing the auth flow, and a **sign-out**
  route.
- **`dashboard`** route — the customer portal landing area (the latest
  commit is titled *"Launch Mr.FardinAlgo customer portal and admin enquiry
  management"*).
- Rate-limiting migrations (`rate_limits` and atomic check-function updates) protect the enquiry API,
  with Row Level Security policies and admin gating via an `app_metadata`
  role.

Known live issue: both auth pages reuse the generic homepage browser title.

## Admin Enquiry Management (Source Code)

Verified in source:

- **`admin/login`** — dedicated admin sign-in.
- **`admin/enquiries`** — enquiry management area for reviewing submissions.
- Access is gated two ways: an **`ADMIN_EMAILS` allowlist** (environment
  variable) and the database-level `app_metadata` role used by the RLS
  policies.
- An `archive_enquiries` migration supports archiving enquiries (admin-only RLS).
- The Supabase **service-role admin client is server-only** and reads its key
  from the environment (`SUPABASE_SERVICE_ROLE_KEY`); it is never exposed to
  the browser.

## API Routes and Notifications (Source Code)

- **`api/enquiries`** — enquiry submission endpoint. An `ENQUIRY_IP_SALT`
  environment variable is configured; its name suggests salted hashing of
  submitter IP addresses (e.g. for abuse/rate-limit tracking without storing
  raw IPs), though the exact mechanism was not confirmed line-by-line.
- **`api/health`** — health-check endpoint.
- **Resend email notifications** — configured via `RESEND_API_KEY`,
  `OWNER_NOTIFICATION_EMAIL`, and `CONTACT_FROM_EMAIL`, so the owner is
  notified of new enquiries by email.

## Additional Content Routes (Source Code)

Beyond the pages visible in the live navigation, the source tree contains
routes for **courses**, **mentorship**, **blog**, **resources**, **tools**,
**features**, **get-started**, **testimonials**, and **legal** pages,
alongside the marketing routes (about, contact, faq, pricing, services).
These exist in the codebase as of the 9 November 2026 commit; their live
content and completeness were not individually audited.

## Live-vs-Repository Route Differences

| Live site (2026-12-27 audit) | Repository (9 Nov 2026 commit) |
| --- | --- |
| `/request-a-quote`, `/book-ea`, `/portfolio`, `/how-it-works` | No matching routes; enquiry capture is `enquiry` + `api/enquiries` |
| `/auth/login`, `/auth/signup` | `login`, `signup`, plus `auth/callback` and sign-out |
| `/privacy-policy`, `/terms-of-service` | `legal` route group |
| Not in live navigation | `dashboard`, `admin/*`, `courses`, `mentorship`, `blog`, `resources`, `tools`, `features`, `get-started`, `testimonials` |

The most likely explanation is that the live deployment is newer than (or
diverged from) the inspected commit. Until the deployed version and the
repository are reconciled, features are labelled by where they were verified.

## Legal Pages (Live Site)

- `/privacy-policy` and `/terms-of-service` exist and are reachable.
- Both still contain **unfinished template placeholders** such as
  `[Date]`, `[Your Legal Name / Business Name]`, `[Your Address]`,
  `[Your Jurisdiction]`, and `[X] days` — a verified known issue and a
  pre-launch fix priority.

## Error Handling and Presentation Details (Live Site)

- Unknown routes render a **styled 404 page** consistent with the site theme.
- **Dark navy theme**, white headings, blue primary CTAs, green accent,
  rounded bordered cards, platform pills.
- **Fade-in on load** (currently slow enough that pages render very dim
  initially — known issue), active-nav underline, FAQ accordions,
  client-side portfolio filtering.
- **Mobile/responsive layout: not yet audited.** The audit browser could not
  emulate a mobile viewport, so no responsive claims are made here.

## Not Verified / Not Claimed

- Razorpay checkout completion, webhooks, and deposit reconciliation — no
  payment SDK exists in the inspected source (site-stated only).
- The signed-in customer-portal and admin experiences end-to-end (verified in
  source structure; not exercised with a live account).
- Whether the live deployment matches the 9 November 2026 commit.
- Analytics or CMS tooling — none evidenced in the inspected `package.json`.
- Any user, traffic, or revenue metrics — none are claimed anywhere in these
  docs.
