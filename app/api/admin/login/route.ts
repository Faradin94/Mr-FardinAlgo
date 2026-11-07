import "server-only"

import { NextResponse } from "next/server"

import { isAdminEmail } from "@/lib/admin-allowlist"
import { getClientIp, isSameOrigin } from "@/lib/http"
import { rateLimit } from "@/lib/rate-limit"
import { createSupabaseServerClient } from "@/lib/supabase/server"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ success: false, message: "Invalid request origin." }, { status: 403 })
  }

  const ip = getClientIp(request)
  const limit = await rateLimit(`admin-login:${ip}`, 10, 15 * 60 * 1000)
  if (!limit.allowed) {
    return NextResponse.json(
      { success: false, message: "Too many login attempts. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
    )
  }

  let body: { email?: unknown; password?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 })
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : ""
  const password = typeof body.password === "string" ? body.password : ""

  if (!email || !password) {
    return NextResponse.json(
      { success: false, message: "Email and password are required." },
      { status: 400 }
    )
  }

  // Check the allowlist before attempting authentication.
  if (!isAdminEmail(email)) {
    return NextResponse.json(
      { success: false, message: "Invalid administrator credentials." },
      { status: 401 }
    )
  }

  const supabase = await createSupabaseServerClient()
  if (!supabase) {
    return NextResponse.json(
      { success: false, message: "Supabase authentication is not configured." },
      { status: 503 }
    )
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) {
    return NextResponse.json(
      { success: false, message: "Invalid administrator credentials." },
      { status: 401 }
    )
  }

  return NextResponse.json(
    { success: true },
    { headers: { "Cache-Control": "no-store" } }
  )
}
