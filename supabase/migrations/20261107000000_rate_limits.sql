-- ============================================================================
-- Mr.FardinAlgo - Phase 4 rate limiting table
-- ============================================================================
-- Adds a shared rate_limits table for atomic rate limiting across
-- serverless/multi-instance deployments.
--
-- Security model:
--   * Row Level Security is enabled.
--   * No policies for anon/authenticated. Only service_role can access.
-- ============================================================================

create table if not exists public.rate_limits (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  count integer not null default 1,
  reset_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists rate_limits_key_idx
  on public.rate_limits using btree (key);
create index if not exists rate_limits_reset_at_idx
  on public.rate_limits using btree (reset_at);

-- ----------------------------------------------------------------------------
-- Row Level Security
-- ----------------------------------------------------------------------------
alter table public.rate_limits enable row level security;

-- Revoke table privileges from public API roles.
revoke all on public.rate_limits from anon, authenticated;

-- Only the server-side service role can access rate limit rows.
grant select, insert, update, delete on public.rate_limits to service_role;

-- ----------------------------------------------------------------------------
-- Cleanup expired entries (optional maintenance)
-- ----------------------------------------------------------------------------
-- Run periodically: DELETE FROM public.rate_limits WHERE reset_at < now();
