import { createBrowserClient } from "@supabase/ssr"

import { isSupabaseConfigured, supabaseAnonKey, supabaseUrl } from "@/lib/supabase"

/**
 * Cookie-aware Supabase client for browser components.
 *
 * Supabase sessions are stored in cookies so that the browser client, the
 * server client and the proxy all share the same session. A session created
 * through /api/auth/login is visible here — including after a full page
 * refresh.
 *
 * Supabase SSR manages cookie encoding, chunking, expiration, removal and
 * token refresh internally. No custom document.cookie handling is needed.
 *
 * Returns null when Supabase is not configured.
 */
export function createSupabaseBrowserClient() {
  if (!isSupabaseConfigured()) return null

  return createBrowserClient(supabaseUrl!, supabaseAnonKey!)
}
