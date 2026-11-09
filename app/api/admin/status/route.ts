import "server-only"

import { NextResponse } from "next/server"

import { getAdminSession } from "@/lib/admin-auth"
import {
  addEnquiryNote,
  isUuid,
  updateEnquiryStatus,
} from "@/lib/admin-data"
import { isEnquiryStatus } from "@/lib/enquiries/types"
import { isSameOrigin } from "@/lib/http"
import { getSupabaseAdmin } from "@/lib/supabase/admin"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/**
 * Legacy flat admin status API, kept for compatibility.
 *
 * The canonical admin UI uses PATCH /api/admin/enquiries/[id], but this route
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

  const { data: enquiry, error } = await admin
    .from("enquiries")
    .select("*")
    .eq("id", enquiryId)
    .single()

  if (error || !enquiry) {
    return NextResponse.json({ error: "Enquiry not found" }, { status: 404 })
  }

  return NextResponse.json({ success: true, enquiry })
}

export async function PATCH(request: Request) {
  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ error: "Admin access denied" }, { status: 403 })
  }

  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 }
    )
  }

  let body: { enquiryId?: unknown; newStatus?: unknown; adminNotes?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  const enquiryId =
    typeof body.enquiryId === "string" ? body.enquiryId : ""

  if (!enquiryId || !isUuid(enquiryId)) {
    return NextResponse.json(
      { error: "Enquiry ID and new status required" },
      { status: 400 }
    )
  }

  if (!isEnquiryStatus(body.newStatus)) {
    return NextResponse.json({ error: "Invalid status value" }, { status: 400 })
  }

  const result = await updateEnquiryStatus(
    enquiryId,
    body.newStatus,
    session.email
  )

  if (!result.ok) {
    return NextResponse.json(
      { error: result.message },
      { status: result.message === "Enquiry not found." ? 404 : 400 }
    )
  }

  // An optional admin note can be attached to the same action.
  const adminNotes =
    typeof body.adminNotes === "string" ? body.adminNotes.trim() : ""
  if (adminNotes) {
    await addEnquiryNote(enquiryId, adminNotes, session.email)
  }

  return NextResponse.json({
    success: true,
    message: "Status updated successfully",
  })
}
