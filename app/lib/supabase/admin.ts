import "server-only"

import { createClient, type SupabaseClient } from "@supabase/supabase-js"

let cachedClient: SupabaseClient | null = null
let cachedFingerprint = ""

export function isSupabaseAdminConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  )
}

/**
 * Service-role client. SERVER ONLY.
 *
 * This client bypasses Row Level Security, so every caller must first verify an
 * authenticated administrator via `getAdminSession()`. It must never be
 * imported from a client component, and the service-role key must never be
 * exposed with a NEXT_PUBLIC_ prefix.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceRoleKey) return null

  const fingerprint = `${url}:${serviceRoleKey.slice(-8)}`
  if (!cachedClient || cachedFingerprint !== fingerprint) {
    cachedClient = createClient(url, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
      global: {
        headers: {
          "X-Client-Info": "mrfardinalgo-admin-server",
        },
      },
    })
    cachedFingerprint = fingerprint
  }

  return cachedClient
}
