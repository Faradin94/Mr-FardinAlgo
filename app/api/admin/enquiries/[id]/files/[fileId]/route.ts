import "server-only"

import { NextResponse } from "next/server"

import { getAdminSession } from "@/lib/admin-auth"
import { getEnquiryFile } from "@/lib/admin-data"
import { createDownloadUrl } from "@/lib/enquiries/storage"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/**
 * Returns a 60-second signed URL for one attachment.
 *
 * Both the enquiry ID and file ID must match a stored row, and the caller must
 * be an authenticated administrator on the server-side allowlist. The storage
 * bucket is private, so the returned URL is the only temporary access path.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; fileId: string }> }
) {
  const { id, fileId } = await params
  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized." }, { status: 401 })
  }

  const result = await getEnquiryFile(id, fileId)
  if (!result.ok) {
    return NextResponse.json(
      { success: false, message: result.message },
      { status: 404 }
    )
  }

  const url = await createDownloadUrl(
    result.file.storage_path,
    60,
    result.file.original_filename
  )
  if (!url) {
    return NextResponse.json(
      { success: false, message: "Could not create a secure download link." },
      { status: 500 }
    )
  }

  return NextResponse.json(
    {
      success: true,
      url,
      filename: result.file.original_filename,
      expiresInSeconds: 60,
    },
    { headers: { "Cache-Control": "no-store" } }
  )
}
