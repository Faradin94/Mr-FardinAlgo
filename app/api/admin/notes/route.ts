import "server-only"

import { NextResponse } from "next/server"

import { getAdminSession } from "@/lib/admin-auth"
import { isUuid } from "@/lib/admin-data"
import { getSupabaseAdmin } from "@/lib/supabase/admin"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/**
 * Legacy flat admin activity/notes API, kept for compatibility.
 *
 * The canonical admin UI uses /api/admin/enquiries/[id], but this route
 * remains available and follows the same authorization pattern: verify the
 * administrator through getAdminSession() (cookie session + server-side
 * allowlist), then use the service-role client for data access.
 */

export async function GET(request: Request) {
  const url = new URL(request.url)
  const enquiryId = url.searchParams.get("id") ?? ""

  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ error: "Admin access denied" }, { status: 403 })
  }

  if (!enquiryId || !isUuid(enquiryId)) {
    return NextResponse.json(
      { error: "Enquiry ID required" },
      { status: 400 }
    )
  }

  const admin = getSupabaseAdmin()
  if (!admin) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 500 }
    )
  }

  const { data: activity } = await admin
    .from("enquiry_activity")
    .select("*")
    .eq("enquiry_id", enquiryId)
    .order("created_at", { ascending: false })

  return NextResponse.json({
    success: true,
    activity: activity ?? [],
  })
}
