import "server-only"

import { NextResponse } from "next/server"

import { getAdminSession } from "@/lib/admin-auth"
import { addEnquiryNote, isUuid } from "@/lib/admin-data"
import { isSameOrigin } from "@/lib/http"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const MAX_NOTE_LENGTH = 5000

export async function POST(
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

  let body: { note?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 })
  }

  const note = typeof body.note === "string" ? body.note.trim() : ""
  if (!note) {
    return NextResponse.json(
      { success: false, message: "Write a note before saving." },
      { status: 400 }
    )
  }
  if (note.length > MAX_NOTE_LENGTH) {
    return NextResponse.json(
      { success: false, message: "The note is too long (maximum 5,000 characters)." },
      { status: 400 }
    )
  }

  const result = await addEnquiryNote(id, note, session.email)
  return NextResponse.json(result, { status: result.ok ? 201 : 400 })
}
