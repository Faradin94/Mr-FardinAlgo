-- ============================================================================
-- Mr.FardinAlgo - Phase 4 atomic rate-limit function
-- ============================================================================
-- Replaces the read-then-write rate-limit pattern with a single atomic
-- INSERT ... ON CONFLICT DO UPDATE operation executed server-side.
--
-- Security model:
--   * Only service_role can execute this function.
--   * anon, authenticated, and public roles are explicitly revoked.
--   * search_path is locked to 'public' to prevent SQL injection.
--   * No raw IP addresses are stored — only SHA-256 hashed keys.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.atomic_rate_limit_check(
    p_key text,
    p_limit integer,
    p_window_ms bigint
)
RETURNS TABLE (
    allowed boolean,
    count integer,
    reset_at timestamptz,
    remaining integer,
    retry_after_seconds integer
)
LANGUAGE plpgsql
SET search_path = 'public'
AS $$
DECLARE
    v_now timestamptz := now();
BEGIN
    RETURN QUERY
    WITH upserted AS (
        INSERT INTO public.rate_limits (key, count, reset_at)
        VALUES (p_key, 1, v_now + (p_window_ms * interval '1 millisecond'))
        ON CONFLICT (key) DO UPDATE
        SET count = CASE
            WHEN rate_limits.reset_at <= v_now THEN 1
            ELSE rate_limits.count + 1
        END,
        reset_at = CASE
            WHEN rate_limits.reset_at <= v_now THEN v_now + (p_window_ms * interval '1 millisecond')
            ELSE rate_limits.reset_at
        END
        RETURNING count, reset_at
    )
    SELECT
        count <= p_limit AS allowed,
        count,
        reset_at,
        GREATEST(p_limit - count, 0) AS remaining,
        GREATEST(1, ceil(extract(epoch FROM (reset_at - v_now)))) AS retry_after_seconds
    FROM upserted;
END;
$$;

-- Revoke all access from public API roles
REVOKE ALL ON FUNCTION public.atomic_rate_limit_check(text, integer, bigint) FROM anon, authenticated;

-- Only the server-side service role can execute this function
GRANT EXECUTE ON FUNCTION public.atomic_rate_limit_check(text, integer, bigint) TO service_role;
