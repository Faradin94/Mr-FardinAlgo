import "server-only"

import { NextResponse } from "next/server"

import { getSupabaseAdmin } from "@/lib/supabase/admin"
import { createSupabaseServerClient } from "@/lib/supabase/server"
import { rateLimit } from "@/lib/rate-limit"
import { getClientIp, isSameOrigin } from "@/lib/http"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function POST(request: Request) {
  // CSRF origin validation
  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 }
    )
  }

  // Rate limiting: low limit because this is a password check.
  const ip = getClientIp(request)
  const limit = await rateLimit(`auth-login:${ip}`, 10, 15 * 60 * 1000)
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many login attempts. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    )
  }

  let body: { email?: unknown; password?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  const email = typeof body.email === "string" ? body.email.trim() : ""
  const password = typeof body.password === "string" ? body.password : ""

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are required." },
      { status: 400 }
    )
  }

  const supabase = await createSupabaseServerClient()
  if (!supabase) {
    return NextResponse.json(
      { error: "Authentication is not configured." },
      { status: 500 }
    )
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error || !data.user) {
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 401 }
    )
  }

  // The SSR helper has stored the session in the auth cookies, so the session
  // survives navigation and page refreshes (the proxy keeps cookies fresh).

  // Fetch the linked customer profile via auth_user_id — never by
  // customers.id, and never by matching the raw email against guests.
  const admin = getSupabaseAdmin()
  let customer: Record<string, unknown> | null = null
  if (admin) {
    const { data: customerData } = await admin
      .from("customers")
      .select("*")
      .eq("auth_user_id", data.user.id)
      .single()
    customer = (customerData as Record<string, unknown> | null) ?? null
  }

  return NextResponse.json({
    success: true,
    user: data.user,
    customer,
    message: "Logged in successfully",
  })
}
