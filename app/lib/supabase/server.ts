import "server-only"

import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

import { isSupabaseConfigured, supabaseAnonKey, supabaseUrl } from "@/lib/supabase"

export { isSupabaseConfigured }

/**
 * Cookie-aware Supabase client for authenticated server-side sessions.
 *
 * In Server Components the cookie store is read-only. The middleware refreshes
 * sessions and writes cookies on navigation, while Route Handlers can mutate
 * cookies directly (used by the admin login/logout endpoints).
 *
 * Next.js 15+ exposes `cookies()` as an async API.
 */
export async function createSupabaseServerClient() {
  if (!isSupabaseConfigured()) return null

  const cookieStore = await cookies()

  return createServerClient(supabaseUrl!, supabaseAnonKey!, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options)
          })
        } catch {
          // Called from a Server Component. Middleware handles cookie refresh.
        }
      },
    },
  })
}
