/**
 * Supabase-backed rate limiter for production deployments.
 *
 * Uses a single atomic PostgreSQL RPC function (`atomic_rate_limit_check`)
 * with INSERT ... ON CONFLICT DO UPDATE so that rate limiting is correct
 * across serverless functions and multiple instances without read-then-write
 * race conditions.
 *
 * Falls back to an in-memory limiter only for genuine database/network
 * failures. Authorization or configuration errors are re-thrown, not
 * silently swallowed.
 *
 * Security model:
 *   * All access goes through the service-role client (bypasses RLS).
 *   * No customer data is stored in rate limit keys — only opaque identifiers
 *     such as IP hashes or fixed strings like "admin-login".
 *   * Expired entries are cleaned up lazily on each access.
 */

import "server-only"

import { createHash } from "crypto"

import { getSupabaseAdmin } from "@/lib/supabase/admin"
import {
  rateLimit as rateLimitMemory,
  resetRateLimit as resetRateLimitMemory,
  type RateLimitResult,
} from "./memory"

const RATE_LIMIT_RPC = "atomic_rate_limit_check"

function hashKey(key: string): string {
  return createHash("sha256").update(`mrfardinalgo-ratelimit:${key}`).digest("hex")
}

export interface RateLimiter {
  check(key: string, limit: number, windowMs: number): Promise<RateLimitResult>
  reset(key: string): void
}

export type { RateLimitResult }

class MemoryRateLimiter implements RateLimiter {
  async check(
    key: string,
    limit: number,
    windowMs: number
  ): Promise<RateLimitResult> {
    return rateLimitMemory(key, limit, windowMs)
  }
  reset(key: string): void {
    resetRateLimitMemory(key)
  }
}

class SupabaseRateLimiter implements RateLimiter {
  private memoryFallback = new MemoryRateLimiter()

  async check(
    key: string,
    limit: number,
    windowMs: number
  ): Promise<RateLimitResult> {
    const admin = getSupabaseAdmin()
    if (!admin) {
      return this.memoryFallback.check(key, limit, windowMs)
    }

    const hashedKey = hashKey(key)

    try {
      const { data, error } = await admin.rpc(RATE_LIMIT_RPC, {
        p_key: hashedKey,
        p_limit: limit,
        p_window_ms: windowMs,
      })

      if (error) throw error

      const rows = Array.isArray(data) ? data : data ? [data] : []
      if (rows.length === 0) {
        throw new Error(`RPC ${RATE_LIMIT_RPC} returned no rows`)
      }

      const row = rows[0]
      return {
        allowed: Boolean(row.allowed),
        remaining: Number(row.remaining),
        retryAfterSeconds: Number(row.retry_after_seconds),
      }
    } catch (err) {
      const message = (err as { message?: string })?.message ?? String(err)
      const isAuthOrConfigError =
        message.includes("permission denied") ||
        message.includes("403") ||
        message.includes("401") ||
        (message.includes("function") && message.includes("does not exist"))

      // Do not silently fall back on authorization or configuration errors.
      if (isAuthOrConfigError) throw err

      // Genuine database/network failure: fall back to in-memory limiter.
      return this.memoryFallback.check(key, limit, windowMs)
    }
  }

  reset(key: string): void {
    const admin = getSupabaseAdmin()
    if (admin) {
      admin
        .from("public.rate_limits")
        .delete()
        .eq("key", hashKey(key))
        .then(undefined, () => undefined)
    }
    this.memoryFallback.reset(key)
  }
}

const rateLimiter: RateLimiter = new SupabaseRateLimiter()

export async function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult> {
  return rateLimiter.check(key, limit, windowMs)
}

export function resetRateLimit(key: string): void {
  rateLimiter.reset(key)
}
