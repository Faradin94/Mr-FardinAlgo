# Mr.FardinAlgo

Professional custom trading software development services worldwide.

## Overview

Mr.FardinAlgo provides premium custom trading software development services, specializing in:

- MT4 and MT5 Expert Advisor (EA) development
- TradingView Pine Script to MQL4/MQL5 conversion
- Custom trading indicator development
- EA debugging, modification and optimisation
- Trading strategy automation
- Backtesting and technical reporting
- VPS installation and EA technical support

## Technology Stack

- **Next.js 16** - React framework for production-grade web applications
- **TypeScript** - Type-safe JavaScript for reliable code
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **Framer Motion** - Declarative animations for smooth transitions
- **Lucide Icons** - Clean, customizable icon library
- **Supabase** - Open-source Firebase alternative for database and authentication
- **Vercel** - Zero-config deployment platform

## Project Structure

```
mr-fardin-algo/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Homepage
│   ├── styles/
│   │   └── globals.css     # Global styles
│   ├── components/
│   │   └── ServicesSection.tsx
│   ├── hooks/
│   │   └── useAuth.ts      # Authentication hook (placeholder)
│   ├── lib/
│   │   └── supabase.ts     # Supabase client configuration
│   └── types/
│       └── index.ts        # Shared TypeScript types
├── pages/
├── api/
├── types/
├── next.config.js          # Next.js configuration
├── next-env.d.ts           # Next.js environment types
├── tailwind.config.ts      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── eslint.config.mjs        # ESLint flat configuration
├── .prettierrc             # Prettier configuration
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── .env.example             # Environment variable template
├── .gitignore               # Git ignore rules
└── README.md                # This file
```

## Prerequisites

- **Node.js** 18+ (26.13.0 installed)
- **npm** 9+ (11.20.0 installed)
- **Git** (optional, for version control)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy the environment variable template:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your actual configuration values.

### 3. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### 4. Build for Production

```bash
npm run build
```

### 5. Start the Production Server

```bash
npm start
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build production-ready application |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint flat config to check for issues |
| `npm run type-check` | Run TypeScript type checking |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |

## Design System

The website uses a premium fintech design with:

- **Background**: Dark navy (`#0a0e20`) and black
- **Accent Colors**: Electric cyan (`#00ffef`) and neon green (`#39ff14`)
- **Typography**: Inter (display) and Fira Code (mono)
- **Layout**: Modern grid-based layouts with subtle animations

## Phase 3 — Backend, Database and Admin Dashboard

This phase adds a real enquiry pipeline on top of the completed marketing site.
No existing page was redesigned.

### What was added

- Supabase PostgreSQL schema for customers, enquiries, uploaded file metadata and
  enquiry activity history.
- A server-validated enquiry API (`POST /api/enquiries`) connected to the
  existing Request a Quote form.
- Private file storage in the `enquiry-attachments` bucket with short-lived
  signed download URLs.
- Resend email notifications (owner + customer) with a safe disabled state.
- A private admin console at `/admin` with authentication, search, filters,
  status updates, assignment, internal notes, activity history and secure file
  downloads.

### Database setup (Supabase)

1. Create a project at <https://supabase.com/dashboard>.
2. Open **SQL Editor**, paste the contents of
   `supabase/migrations/20261106000000_init.sql`, and run it.
   - This creates the tables, indexes, constraints, triggers, RLS policies and
     the private `enquiry-attachments` Storage bucket.
3. Open **Project Settings → API** and copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` secret key → `SUPABASE_SERVICE_ROLE_KEY` (server only)
4. Alternatively, with the Supabase CLI installed:
   ```bash
   supabase link --project-ref YOUR_PROJECT_REF
   supabase db push
   ```

### Administrator account setup

There is no public administrator registration.

1. In Supabase, open **Authentication → Providers** and make sure Email is
   enabled.
2. In **Authentication → Settings**, disable public sign-ups if they are
   enabled. Administrators are created manually.
3. Open **Authentication → Users → Add user**, enter the administrator email and
   a strong password, and confirm the user.
4. Add the same email (comma-separated for multiple admins) to `ADMIN_EMAILS` in
   `.env.local`:
   ```env
   ADMIN_EMAILS=owner@example.com
   ```
5. Restart the server after changing environment variables.

The allowlist is checked in proxy, in the admin layout and again in every
protected API route. A valid Supabase session alone is not enough.

### Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Production | Canonical site URL |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Server-only database/storage access |
| `ENQUIRY_IP_SALT` | Recommended | Salt for hashed IP abuse tracking |
| `ADMIN_EMAILS` | Yes | Comma-separated administrator allowlist |
| `RESEND_API_KEY` | Optional | Enables email delivery |
| `OWNER_NOTIFICATION_EMAIL` | Optional | Receives new-enquiry alerts |
| `CONTACT_FROM_EMAIL` | Optional | Verified Resend sender |

Email delivery stays inactive until all three Resend values are present.
Enquiries are still saved when email is not configured.

### Email notifications (Resend)

1. Create an account at <https://resend.com>.
2. Verify your sending domain under **Domains**.
3. Create an API key under **API Keys**.
4. Set:
   ```env
   RESEND_API_KEY=re_xxxxxxxxx
   OWNER_NOTIFICATION_EMAIL=owner@example.com
   CONTACT_FROM_EMAIL=Mr.FardinAlgo <no-reply@yourdomain.com>
   ```
5. Restart the server.

If delivery fails, the enquiry remains saved and the failure is recorded in the
enquiry activity history. Customer strategy content is never written to logs.

### Admin console

- URL: `/admin`
- Login: `/admin/login`
- No public registration and no password reset UI.
- Features: dashboard counts, search by customer/reference, status filter,
  full enquiry detail, secure attachment downloads, assignment, private notes
  and activity history.

Enquiry statuses: `NEW`, `UNDER REVIEW`, `REQUIREMENTS DISCUSSION`,
`QUOTATION SENT`, `APPROVED`, `IN DEVELOPMENT`, `TESTING`, `DELIVERED`,
`CLOSED`.

### Upload rules

- Maximum 5 files per enquiry.
- Maximum 10 MB per file and 25 MB total.
- Allowed extensions: `pdf`, `png`, `jpg`, `jpeg`, `txt`, `mq4`, `mq5`, `mqh`,
  `pine`.
- The server verifies file signatures (PDF/PNG/JPEG magic bytes, no NUL bytes or
  executables in text files) in addition to extensions.
- Files are stored under generated UUID paths in a private bucket. No public URL
  is created. Admin downloads use 60-second signed URLs.

### Security summary

- RLS enabled on all application tables with no `anon`/`authenticated` policies.
- Service-role key used only in server-only modules.
- Admin status is always verified server-side against `ADMIN_EMAILS`.
- CSRF origin checks on administrator mutations.
- Shared Supabase-backed rate limiting for login and enquiry submission
  (with an in-memory fallback when Supabase credentials are not configured).
- Honeypot field and duplicate-submission detection.
- IP addresses stored only as salted SHA-256 hashes.
- File IDs and enquiry IDs are both checked before signing a download URL.

### API routes

| Method | Route | Access |
|--------|-------|--------|
| `POST` | `/api/enquiries` | Public (rate limited) |
| `POST` | `/api/admin/login` | Public (rate limited) |
| `POST` | `/api/admin/logout` | Admin session |
| `PATCH` | `/api/admin/enquiries/[id]` | Admin session |
| `POST` | `/api/admin/enquiries/[id]/notes` | Admin session |
| `GET` | `/api/admin/enquiries/[id]/files/[fileId]` | Admin session |

### Testing note

TypeScript, ESLint, npm audit and the production build can be verified without
credentials. Live database inserts, file uploads, email delivery and admin login
require a real Supabase project and configured credentials.

## Future Enhancements

- Online payment processing (not part of Phase 3)
- Real project screenshots and social preview images
- Custom domain configuration (set `NEXT_PUBLIC_SITE_URL` in production)

## Deployment

This project is optimized for Vercel deployment. Simply connect your repository to Vercel and deploy with zero configuration.

Set every server-side variable from `.env.example` in the Vercel project
settings. Never expose `SUPABASE_SERVICE_ROLE_KEY` or `RESEND_API_KEY` with a
`NEXT_PUBLIC_` prefix.

## Support

For questions or support, please contact:
- Email: contact@mrfardinalgo.com
- Telegram: @MrFardinAlgo

---

**© 2026 Mr.FardinAlgo. All rights reserved.**