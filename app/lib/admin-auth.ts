import "server-only"

import type { User } from "@supabase/supabase-js"

import { isAdminEmail } from "@/lib/admin-allowlist"
import { createSupabaseServerClient } from "@/lib/supabase/server"

export interface AdminSession {
  user: User
  email: string
}

/**
 * Returns the authenticated administrator session, or null.
 *
 * Both the Supabase session and the server-side email allowlist are checked.
 * Administrator status is never accepted from browser input.
 */
export async function getAdminSession(): Promise<AdminSession | null> {
  const supabase = await createSupabaseServerClient()
  if (!supabase) return null

  try {
    const { data, error } = await supabase.auth.getUser()
    if (error || !data.user?.email) return null
    if (!isAdminEmail(data.user.email)) return null

    return {
      user: data.user,
      email: data.user.email.toLowerCase(),
    }
  } catch {
    return null
  }
}
