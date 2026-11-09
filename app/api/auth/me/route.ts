import "server-only"

import { NextResponse } from "next/server"

import { getSupabaseAdmin } from "@/lib/supabase/admin"
import { createSupabaseServerClient } from "@/lib/supabase/server"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const supabase = await createSupabaseServerClient()
    if (!supabase) {
      return NextResponse.json(
        { error: "Authentication is not configured." },
        { status: 500 }
      )
    }

    // getUser() validates the JWT against the Supabase auth server instead of
    // trusting the cookie contents alone.
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user) {
      return NextResponse.json({
        authenticated: false,
        user: null,
        customer: null,
      })
    }

    // Fetch the linked customer profile via auth_user_id.
    const admin = getSupabaseAdmin()
    let customer: Record<string, unknown> | null = null
    if (admin) {
      const { data: customerData } = await admin
        .from("customers")
        .select("*")
        .eq("auth_user_id", user.id)
        .single()
      customer = (customerData as Record<string, unknown> | null) ?? null
    }

    return NextResponse.json({
      authenticated: true,
      user,
      customer,
    })
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
