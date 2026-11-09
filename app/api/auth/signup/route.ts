import "server-only"

import { NextResponse } from "next/server"

import { getSupabaseAdmin } from "@/lib/supabase/admin"
import { createSupabaseServerClient } from "@/lib/supabase/server"
import { rateLimit } from "@/lib/rate-limit"
import { getClientIp, isSameOrigin } from "@/lib/http"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

type SignupBody = {
  email?: unknown
  password?: unknown
  full_name?: unknown
  whatsapp?: unknown
  country?: unknown
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

export async function POST(request: Request) {
  // CSRF origin validation
  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 }
    )
  }

  // Rate limiting
  const ip = getClientIp(request)
  const limit = await rateLimit(`auth-signup:${ip}`, 5, 15 * 60 * 1000)
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many signup attempts. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    )
  }

  let body: SignupBody
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  const email = asTrimmedString(body.email)
  const password = typeof body.password === "string" ? body.password : ""
  const fullName = asTrimmedString(body.full_name)
  const whatsapp = asTrimmedString(body.whatsapp)
  const country = asTrimmedString(body.country)

  if (!email || !password || !fullName) {
    return NextResponse.json(
      { error: "Email, password, and full name are required." },
      { status: 400 }
    )
  }

  // Mirror the database constraints on public.customers so a failed insert
  // never happens after the auth account already exists.
  if (fullName.length < 2 || fullName.length > 120) {
    return NextResponse.json(
      { error: "Full name must be between 2 and 120 characters." },
      { status: 400 }
    )
  }
  if (email.length > 254) {
    return NextResponse.json(
      { error: "Email is too long." },
      { status: 400 }
    )
  }
  if (whatsapp.length > 40) {
    return NextResponse.json(
      { error: "WhatsApp number must be 40 characters or fewer." },
      { status: 400 }
    )
  }
  if (country.length > 100) {
    return NextResponse.json(
      { error: "Country must be 100 characters or fewer." },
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

  const { data: authData, error: signupError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName, whatsapp, country },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/login`,
    },
  })

  if (signupError) {
    if (signupError.message.toLowerCase().includes("already registered")) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 409 }
      )
    }
    return NextResponse.json({ error: signupError.message }, { status: 400 })
  }

  if (!authData.user) {
    return NextResponse.json(
      { error: "Signup failed. No user returned." },
      { status: 400 }
    )
  }

  // Create the linked public.customers record via auth_user_id.
  //
  // If a guest customer record already exists for this email (created while
  // submitting a quote as a visitor), the insert fails on the unique email
  // constraint. We intentionally do NOT claim or relink that record here —
  // an unverified email match must never attach an account to an existing
  // customer and their enquiries. The authenticated user simply starts
  // without a linked profile until an administrator links it.
  const admin = getSupabaseAdmin()
  let customerLinked = false
  if (admin) {
    const { error: customerError } = await admin.from("customers").insert({
      auth_user_id: authData.user.id,
      full_name: fullName,
      email,
      whatsapp,
      country,
      preferred_contact_method: "email",
    })

    if (!customerError) {
      customerLinked = true
    } else if (customerError.code === "23505") {
      // eslint-disable-next-line no-console
      console.warn(
        "Signup: existing customer record for this email was not auto-linked:",
        { authUserId: authData.user.id }
      )
    } else {
      // The auth account exists; the profile insert failed. Report it so the
      // customer is not silently left without a profile for data reasons.
      // eslint-disable-next-line no-console
      console.error("Signup: failed to create customer profile:", {
        authUserId: authData.user.id,
        code: customerError.code,
      })
    }
  }

  return NextResponse.json(
    {
      success: true,
      userId: authData.user.id,
      customerLinked,
      message: customerLinked
        ? "Account created! Check your email to confirm your sign-up."
        : "Account created, but it could not be linked to your quote history. Contact us so we can link it for you.",
    },
    { status: 201 }
  )
}
