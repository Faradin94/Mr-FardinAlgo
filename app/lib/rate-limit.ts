/**
 * Rate limiter for enquiry submission and admin login.
 *
 * Uses a Supabase-backed rate limiter when Supabase credentials are configured,
 * falling back to an in-memory limiter for single-instance deployments.
 *
 * The Supabase-backed limiter uses a shared `rate_limits` table with PostgreSQL
 * operations so that rate limiting works correctly across serverless functions
 * and multiple instances.
 *
 * No customer data is stored in rate limit keys — only opaque identifiers such
 * as IP hashes or fixed strings.
 */

export {
  rateLimit,
  resetRateLimit,
  type RateLimitResult,
} from "./rate-limit/supabase"
