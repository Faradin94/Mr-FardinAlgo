-- ============================================================================
-- Mr.FardinAlgo - Phase 4 rate_limits checked_at column
-- ============================================================================
-- Adds a checked_at column to persist the post-lock evaluation timestamp.
-- Non-destructive: ADD COLUMN IF NOT EXISTS.
-- ============================================================================

ALTER TABLE public.rate_limits
  ADD COLUMN IF NOT EXISTS checked_at timestamptz;
