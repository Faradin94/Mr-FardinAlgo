-- ============================================================================
-- Mr.FardinAlgo - Authentication & Customer Portal Integration
-- ============================================================================
-- Run this migration in the Supabase SQL editor (or with the Supabase CLI):
--   supabase db push
--
-- Security model:
--   * Authenticated customers can only READ their own profile and requests.
--   * Table grants are column-scoped and read-only: internal_notes,
--     source_ip_hash / user_agent, assigned_admin and activity administrator
--     emails are never exposed to client-side queries.
--   * All UPDATE paths (including enquiry status) stay server-side through the
--     admin API routes after the ADMIN_EMAILS allowlist check.
--   * Quote submissions flow through /api/enquiries, so no INSERT grant is
--     needed for authenticated users.
--   * Auth-linked accounts map to customers through customers.auth_user_id.
--     Existing guest records are linked manually by an administrator — never
--     automatically by an unverified email match.
--   * SUPABASE_SERVICE_ROLE_KEY is never exposed to the browser.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Customers table: link to auth.users
-- ----------------------------------------------------------------------------
alter table public.customers
  add column if not exists auth_user_id uuid references auth.users (id) on delete set null;

-- Make auth_user_id unique so one auth account maps to one customer
create unique index if not exists customers_auth_user_id_idx
  on public.customers (auth_user_id)
  where auth_user_id is not null;

-- ----------------------------------------------------------------------------
-- 2. Enquiries table: support guest submissions
-- ----------------------------------------------------------------------------
-- Existing guest submissions must remain valid. Make customer_id nullable so
-- visitors who have not registered can still submit a quote request.
alter table public.enquiries
  alter column customer_id drop not null;

-- NOTE: there is intentionally no user_profiles table. The customers.auth_user_id
-- column alone maps auth users <-> customer records; a second table would be
-- duplicate profile storage. Customer linking for pre-existing guest records is
-- performed manually by an administrator (set customers.auth_user_id), never by
-- an automated email match.

-- ----------------------------------------------------------------------------
-- 3. Enquiry activity: add customer-visible update support
-- ----------------------------------------------------------------------------
-- The existing enquiry_activity table tracks status changes. Add a
-- customer_visible_update column so admins can publish notes that customers
-- can see, while internal_notes (on enquiries) remain private.
alter table public.enquiry_activity
  add column if not exists customer_visible_update text;

-- ----------------------------------------------------------------------------
-- 4. Row Level Security
-- ----------------------------------------------------------------------------
alter table public.customers enable row level security;
alter table public.enquiries enable row level security;
alter table public.enquiry_files enable row level security;
alter table public.enquiry_activity enable row level security;

-- Drop old policies if they exist (idempotent). The user_profiles table was
-- intentionally removed and never exists in this schema, so no policy is
-- dropped on it.
drop policy if exists "Users can view their own customer record" on public.customers;
drop policy if exists "Users can view their own enquiries" on public.enquiries;
drop policy if exists "Users can insert their own enquiries" on public.enquiries;
drop policy if exists "Users can view their own enquiry activity" on public.enquiry_activity;
drop policy if exists "Users can view their own enquiry files" on public.enquiry_files;

-- Policy: Authenticated users can view their own customer record
create policy "Users can view their own customer record" on public.customers
  for select using (auth.uid() = auth_user_id);

-- Policy: Authenticated users can view their own enquiries
create policy "Users can view their own enquiries" on public.enquiries
  for select using (
    customer_id in (
      select id from public.customers where auth_user_id = auth.uid()
    )
  );

-- Policy: Users can view activity for their own enquiries
create policy "Users can view their own enquiry activity" on public.enquiry_activity
  for select using (
    enquiry_id in (
      select id from public.enquiries
      where customer_id in (
        select id from public.customers where auth_user_id = auth.uid()
      )
    )
  );

-- Policy: Users can view files for their own enquiries
create policy "Users can view their own enquiry files" on public.enquiry_files
  for select using (
    enquiry_id in (
      select id from public.enquiries
      where customer_id in (
        select id from public.customers where auth_user_id = auth.uid()
      )
    )
  );

-- ----------------------------------------------------------------------------
-- 5. Grants (column-scoped and read-only)
-- ----------------------------------------------------------------------------
--
-- init.sql (20261106000000) already revokes ALL table privileges from `anon`
-- and `authenticated` on customers, enquiries, enquiry_files and
-- enquiry_activity, and grants those tables to service_role only. No broad
-- table-level grant to `authenticated` survives from earlier migrations. The
-- revokes below are repeated for defense in depth and to make this migration
-- self-contained; they are idempotent and will not fail.

revoke all on public.customers from authenticated;
revoke all on public.enquiries from authenticated;
revoke all on public.enquiry_files from authenticated;
revoke all on public.enquiry_activity from authenticated;

-- Customers: table-level SELECT is fine here because RLS restricts rows to the
-- caller's own record (auth.uid() = auth_user_id). Every column of a customer's
-- own record is safe to expose to that customer.
grant select on public.customers to authenticated;

-- Enquiries: column-level SELECT ONLY. No table-level grant exists, so
-- PostgreSQL column-level privileges are the sole gate. The following columns
-- are explicitly EXCLUDED and therefore never readable by authenticated users:
--   internal_notes, assigned_admin, source_ip_hash, user_agent
grant select (
  id, reference, customer_id, project_type, platform, instrument, timeframe,
  strategy_description, entry_conditions, exit_conditions, stop_loss,
  take_profit, risk_management, lot_sizing, trailing_stop, indicators,
  additional_requirements, budget, expected_timeline, status,
  created_at, updated_at
) on public.enquiries to authenticated;

-- Enquiry activity: column-level SELECT ONLY. The `administrator` column is
-- explicitly EXCLUDED so administrator email addresses are never readable.
grant select (
  id, enquiry_id, activity_type, previous_value, new_value,
  customer_visible_update, created_at
) on public.enquiry_activity to authenticated;

-- Enquiry files: table-level SELECT is fine because RLS restricts rows to the
-- caller's own enquiries. All columns are non-sensitive metadata.
grant select on public.enquiry_files to authenticated;

-- user_profiles was intentionally removed and never exists. Revoke any grant
-- from an earlier draft of this migration only if the table somehow exists;
-- otherwise this is a harmless no-op that will not fail the migration.
do $$
begin
  if to_regclass('public.user_profiles') is not null then
    revoke all on public.user_profiles from authenticated;
  end if;
end $$;

-- ----------------------------------------------------------------------------
-- 6. Admin-only status updates (server-side enforcement)
-- ----------------------------------------------------------------------------
-- No RLS policy allows customers to UPDATE status. Only the service role
-- (used by admin API routes after allowlist verification) can update status.
-- This is enforced in the application layer, not the database layer.
-- service_role privileges were granted in init.sql and are preserved here.

-- ----------------------------------------------------------------------------
-- 7. Storage bucket for customer attachments (existing, no changes)
-- ----------------------------------------------------------------------------
-- The enquiry-attachments bucket remains private. Signed URLs are generated
-- server-side with the service role. No changes to bucket or object policies.

-- ============================================================================
-- MIGRATION NOTES:
-- ============================================================================
-- 1. Run this migration via the Supabase SQL editor (or: supabase db push).
-- 2. Ensure ADMIN_EMAILS is set in your server environment (Vercel).
-- 3. Verify Email confirmations are enabled as desired in
--    Supabase Dashboard -> Authentication -> Providers -> Email.
-- 4. Existing guest submissions remain valid (customer_id is now nullable).
-- 5. New customers are created via the /api/auth/signup endpoint.
-- 6. Customers can only read their own data; every table is read-only for
--    authenticated roles and internal columns are excluded from the grants.
-- 7. To link an existing guest customer to an auth account, an administrator
--    sets customers.auth_user_id manually after verifying the person — no
--    automated email matching.
-- ============================================================================
