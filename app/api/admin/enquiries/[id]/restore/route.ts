import "server-only"

import { NextResponse } from "next/server"

import { getAdminSession } from "@/lib/admin-auth"
import { isUuid, restoreEnquiry } from "@/lib/admin-data"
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
    return NextResponse.json(
      { success: false, message: "Unauthorized." },
      { status: 401 }
    )
  }
  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { success: false, message: "Invalid request origin." },
      { status: 403 }
    )
  }
  if (!isUuid(id)) {
    return NextResponse.json(
      { success: false, message: "Enquiry not found." },
      { status: 404 }
    )
  }

  const result = await restoreEnquiry(id, session.email)
  return NextResponse.json(result, { status: result.ok ? 200 : 400 })
}
