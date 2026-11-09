import { createClient, type SupabaseClient } from "@supabase/supabase-js"

/**
 * Public Supabase configuration.
 *
 * Only the URL and anon key may be used in browser code. The service-role key
 * lives exclusively in `app/lib/supabase/admin.ts` and is never imported by a
 * client component.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export type { SupabaseClient }

export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseAnonKey)
}

/**
 * Browser/anon Supabase client for optional client-side auth helpers.
 * Returns null when credentials are not configured.
 */
export function createSupabaseClient(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseAnonKey) return null
  return createClient(supabaseUrl, supabaseAnonKey)
}