-- ============================================================================
-- Mr.FardinAlgo - Phase 4 atomic rate-limit function (final)
-- ============================================================================
-- Single atomic INSERT ... ON CONFLICT DO UPDATE for rate limiting.
--
-- Timestamp consistency:
--   rate_limit_eval() is invoked once inside the ON CONFLICT DO UPDATE,
--   AFTER the conflicting row lock is acquired. clock_timestamp() is called
--   exactly once inside the helper and the result is reused for expiry
--   comparison, counter reset/increment, new reset_at, and checked_at.
--
-- Output compatibility:
--   RETURNS TABLE preserves original column names (allowed, count, reset_at,
--   remaining, retry_after_seconds) for CREATE OR REPLACE compatibility.
--
-- Security model:
--   * SECURITY INVOKER (default — no unnecessary privilege escalation).
--   * search_path locked to 'public'.
--   * REVOKE from PUBLIC, anon, authenticated.
--   * GRANT EXECUTE only to service_role.
--   * Input validation on p_key, p_limit, p_window_ms.
--   * No raw IP addresses stored — only SHA-256 hashed keys.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Helper: evaluates next counter state after row lock is acquired
-- ----------------------------------------------------------------------------
-- Called once per INSERT candidate and once per UPDATE, inside the atomic
-- statement. clock_timestamp() executes after lock acquisition for the
-- conflicting UPDATE path.
-- ----------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.rate_limit_eval(
    p_existing_count integer,
    p_existing_reset_at timestamptz,
    p_limit integer,
    p_window_ms bigint
)
RETURNS TABLE (
    new_count integer,
    new_reset_at timestamptz,
    checked_at timestamptz
)
LANGUAGE plpgsql
SET search_path = 'public'
AS $$
DECLARE
    v_now timestamptz;
BEGIN
    -- Captured once per call, after the conflicting row lock has been acquired
    -- (for the UPDATE path) or during INSERT candidate evaluation (no lock).
    v_now := clock_timestamp();

    IF p_existing_reset_at IS NULL OR p_existing_reset_at <= v_now THEN
        -- Expired window or no existing row: reset counter
        new_count := 1;
        new_reset_at := v_now + (p_window_ms * interval '1 millisecond');
    ELSE
        -- Active window: increment counter
        new_count := p_existing_count + 1;
        new_reset_at := p_existing_reset_at;
    END IF;

    checked_at := v_now;
    RETURN NEXT;
END;
$$;

-- ----------------------------------------------------------------------------
-- Main atomic rate-limit function
-- ----------------------------------------------------------------------------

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
BEGIN
    -- Input validation
    IF p_key IS NULL OR p_key = '' THEN
        RAISE EXCEPTION 'p_key must not be empty';
    END IF;
    IF p_limit IS NULL OR p_limit <= 0 THEN
        RAISE EXCEPTION 'p_limit must be positive';
    END IF;
    IF p_window_ms IS NULL OR p_window_ms <= 0 THEN
        RAISE EXCEPTION 'p_window_ms must be positive';
    END IF;

    RETURN QUERY
    WITH ins AS (
        INSERT INTO public.rate_limits AS rl (key, count, reset_at, checked_at)
        SELECT p_key, new_count, new_reset_at, checked_at
        FROM public.rate_limit_eval(NULL, NULL, p_limit, p_window_ms)
        ON CONFLICT (key) DO UPDATE
        SET (count, reset_at, checked_at) = (
            SELECT new_count, new_reset_at, checked_at
            FROM public.rate_limit_eval(rl.count, rl.reset_at, p_limit, p_window_ms)
        )
        RETURNING rl.count AS current_count,
                  rl.reset_at AS current_reset_at,
                  rl.checked_at AS current_checked_at
    )
    SELECT
        current_count <= p_limit AS allowed,
        current_count AS count,
        current_reset_at AS reset_at,
        GREATEST(p_limit - current_count, 0) AS remaining,
        GREATEST(1, ceil(extract(epoch FROM (current_reset_at - current_checked_at))))::integer AS retry_after_seconds
    FROM ins;
END;
$$;

-- ----------------------------------------------------------------------------
-- Permissions
-- ----------------------------------------------------------------------------

REVOKE ALL ON FUNCTION public.atomic_rate_limit_check(text, integer, bigint) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.atomic_rate_limit_check(text, integer, bigint) TO service_role;

REVOKE ALL ON FUNCTION public.rate_limit_eval(integer, timestamptz, integer, bigint) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rate_limit_eval(integer, timestamptz, integer, bigint) TO service_role;
