import "server-only"

import { NextResponse } from "next/server"

import { isSameOrigin } from "@/lib/http"
import { createSupabaseServerClient } from "@/lib/supabase/server"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function POST(request: Request) {
  // CSRF origin validation. Forced logout is a low-severity CSRF concern,
  // but the check costs nothing.
  if (!isSameOrigin(request)) {
    return NextResponse.json({ success: false }, { status: 403 })
  }

  try {
    const supabase = await createSupabaseServerClient()
    if (!supabase) {
      return NextResponse.json(
        { error: "Authentication is not configured." },
        { status: 500 }
      )
    }

    // Calling signOut() through the cookie-aware client invalidates the
    // access/refresh tokens with the Supabase auth server, and the setAll
    // handler clears the auth cookies from the browser.
    await supabase.auth.signOut()

    return NextResponse.json(
      { success: true, message: "Logged out successfully" },
      { headers: { "Cache-Control": "no-store" } }
    )
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
