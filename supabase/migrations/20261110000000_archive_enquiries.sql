-- ============================================================================
-- Mr.FardinAlgo - Archive/Delete enquiry support
-- ============================================================================
-- Run this migration in the Supabase SQL editor (or with the Supabase CLI):
--   supabase db push
--
-- Security model:
--   * Soft-delete / archive support for enquiries. Archived enquiries are
--     hidden from normal admin lists and customer dashboards but remain
--     restorable by an authorised administrator.
--   * `deleted_at` is granted to authenticated users so customer dashboards
--     can filter archived enquiries. `deleted_by` is never granted — it
--     contains administrator email addresses.
--   * The customer record is never deleted when an enquiry is archived.
--   * Uploaded files are never deleted from Storage; metadata rows remain.
--   * All archive/restore operations are server-side only, gated by
--     getAdminSession() (ADMIN_EMAILS allowlist).
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Enquiries: add soft-delete columns
-- ----------------------------------------------------------------------------
-- deleted_at: when the enquiry was archived (null = active)
-- deleted_by: the administrator email who archived it
alter table public.enquiries
  add column if not exists deleted_at timestamptz;

alter table public.enquiries
  add column if not exists deleted_by text;

-- Index for efficient archived/unarchived queries
create index if not exists enquiries_deleted_at_idx
  on public.enquiries (deleted_at)
  where deleted_at is not null;

-- ----------------------------------------------------------------------------
-- 2. Grant SELECT on deleted_at to authenticated users
-- ----------------------------------------------------------------------------
-- init.sql revoked ALL table privileges from authenticated on public.enquiries.
-- The auth_integration migration (20261109000000) re-grants column-level SELECT
-- for customer-safe columns, but deleted_at was added after that migration and
-- is not included. Grant it here so customer dashboards can filter by
-- deleted_at IS NULL under RLS. deleted_by is intentionally NOT granted — it
-- contains administrator email addresses.
grant select (deleted_at) on public.enquiries to authenticated;

-- ----------------------------------------------------------------------------
-- 3. Enquiry activity: add archive/restore activity types
-- ----------------------------------------------------------------------------
-- These are tracked in the existing enquiry_activity table so administrators
-- can see who archived or restored an enquiry and when.
-- No schema change needed: activity_type is a text column and accepts
-- "ENQUIRY_ARCHIVED" and "ENQUIRY_RESTORED" values.
-- ============================================================================
-- MIGRATION NOTES:
-- ============================================================================
-- 1. Run this migration via the Supabase SQL editor (or: supabase db push).
-- 2. No existing data is modified: deleted_at/deleted_by default to NULL.
-- 3. No tables or records are deleted.
-- 4. No Storage objects are deleted.
-- 5. Customer records are never deleted when an enquiry is archived.
-- 6. Archived enquiries are excluded from:
--    - app/lib/admin-data.ts listEnquiries() (admin list)
--    - app/lib/admin-data.ts getDashboardCounts() (admin dashboard)
--    - Customer-facing dashboard/pages (via RLS + application-layer filter)
-- 7. Archive/restore API routes require getAdminSession() authorisation.
-- ============================================================================
