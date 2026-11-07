import "server-only"

import { NextResponse } from "next/server"

import { getAdminSession } from "@/lib/admin-auth"
import {
  assignEnquiryToAdmin,
  isUuid,
  updateEnquiryStatus,
} from "@/lib/admin-data"
import { isEnquiryStatus } from "@/lib/enquiries/types"
import { isSameOrigin } from "@/lib/http"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized." }, { status: 401 })
  }
  if (!isSameOrigin(request)) {
    return NextResponse.json({ success: false, message: "Invalid request origin." }, { status: 403 })
  }
  if (!isUuid(id)) {
    return NextResponse.json({ success: false, message: "Enquiry not found." }, { status: 404 })
  }

  let body: { status?: unknown; assignToMe?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 })
  }

  if (body.assignToMe === true) {
    const result = await assignEnquiryToAdmin(id, session.email)
    return NextResponse.json(result, { status: result.ok ? 200 : 400 })
  }

  if (!isEnquiryStatus(body.status)) {
    return NextResponse.json(
      { success: false, message: "Choose a valid enquiry status." },
      { status: 400 }
    )
  }

  const result = await updateEnquiryStatus(id, body.status, session.email)
  return NextResponse.json(result, { status: result.ok ? 200 : 400 })
}
