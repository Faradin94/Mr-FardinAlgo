import "server-only"

import { randomUUID } from "crypto"

import { getSupabaseAdmin } from "@/lib/supabase/admin"
import {
  MAX_FILES,
  MAX_TOTAL_SIZE,
  getFileExtension,
  getStorageContentType,
  validateFileMeta,
} from "@/lib/enquiries/validation"
import { sanitizeOriginalFilename, ATTACHMENTS_BUCKET } from "@/lib/enquiries/repository"

export { ATTACHMENTS_BUCKET }

export interface PreparedFile {
  originalFilename: string
  extension: string
  contentType: string
  buffer: Buffer
  size: number
}

export type PrepareFilesResult =
  | { ok: true; files: PreparedFile[] }
  | { ok: false; errors: Record<string, string> }

function startsWithBytes(buffer: Buffer, bytes: number[]): boolean {
  if (buffer.length < bytes.length) return false
  return bytes.every((byte, index) => buffer[index] === byte)
}

function looksLikeBinary(buffer: Buffer): boolean {
  const sample = buffer.subarray(0, 2048)
  for (const byte of sample) {
    if (byte === 0) return true
  }
  // Reject Windows and ELF executables even when renamed to a text extension.
  if (startsWithBytes(buffer, [0x4d, 0x5a])) return true
  if (startsWithBytes(buffer, [0x7f, 0x45, 0x4c, 0x46])) return true
  return false
}

function signatureMatches(extension: string, buffer: Buffer): boolean {
  switch (extension) {
    case "pdf":
      return startsWithBytes(buffer, [0x25, 0x50, 0x44, 0x46, 0x2d])
    case "png":
      return startsWithBytes(buffer, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
    case "jpg":
    case "jpeg":
      return startsWithBytes(buffer, [0xff, 0xd8, 0xff])
    default:
      // MQL / Pine / plain text.
      return !looksLikeBinary(buffer)
  }
}

/**
 * Validates metadata, enforces limits and reads file bytes.
 * Runs before any database write.
 */
export async function prepareAttachments(files: File[]): Promise<PrepareFilesResult> {
  const errors: Record<string, string> = {}

  if (files.length > MAX_FILES) {
    return {
      ok: false,
      errors: { attachments: `You can upload a maximum of ${MAX_FILES} files.` },
    }
  }

  let total = 0
  const prepared: PreparedFile[] = []

  for (const file of files) {
    const metaError = validateFileMeta(
      { name: file.name, size: file.size, type: file.type },
      total
    )
    if (metaError) {
      errors.attachments = metaError
      continue
    }

    const extension = getFileExtension(file.name)
    const buffer = Buffer.from(await file.arrayBuffer())

    if (buffer.length !== file.size) {
      errors.attachments = `${file.name}: the upload was truncated. Please try again.`
      continue
    }

    if (total + buffer.length > MAX_TOTAL_SIZE) {
      errors.attachments = "Total upload size exceeds the 25 MB limit"
      continue
    }

    if (!signatureMatches(extension, buffer)) {
      errors.attachments = `${file.name}: the file contents do not match its extension.`
      continue
    }

    total += buffer.length
    prepared.push({
      originalFilename: sanitizeOriginalFilename(file.name),
      extension,
      contentType: getStorageContentType(extension),
      buffer,
      size: buffer.length,
    })
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors }
  return { ok: true, files: prepared }
}

export interface UploadedAttachment {
  id: string
  originalFilename: string
  size: number
}

export interface UploadFailure {
  filename: string
  reason: string
}

/**
 * Uploads prepared files to the private bucket and records metadata.
 * A failure on one file does not remove the saved enquiry.
 */
export async function uploadAttachments(
  enquiryId: string,
  files: PreparedFile[]
): Promise<{ uploaded: UploadedAttachment[]; failures: UploadFailure[] }> {
  const admin = getSupabaseAdmin()
  if (!admin) {
    return {
      uploaded: [],
      failures: files.map((file) => ({
        filename: file.originalFilename,
        reason: "storage not configured",
      })),
    }
  }

  const uploaded: UploadedAttachment[] = []
  const failures: UploadFailure[] = []

  for (const file of files) {
    const storagePath = `${enquiryId}/${randomUUID()}.${file.extension}`

    const { error: uploadError } = await admin.storage
      .from(ATTACHMENTS_BUCKET)
      .upload(storagePath, file.buffer, {
        contentType: file.contentType,
        cacheControl: "private, max-age=0",
        upsert: false,
      })

    if (uploadError) {
      failures.push({ filename: file.originalFilename, reason: "upload failed" })
      continue
    }

    const { data, error: insertError } = await admin
      .from("enquiry_files")
      .insert({
        enquiry_id: enquiryId,
        original_filename: file.originalFilename,
        storage_path: storagePath,
        mime_type: file.contentType,
        file_size: file.size,
      })
      .select("id, original_filename, file_size")
      .single()

    if (insertError || !data) {
      // Do not leave an orphaned object behind.
      await admin.storage.from(ATTACHMENTS_BUCKET).remove([storagePath])
      failures.push({ filename: file.originalFilename, reason: "metadata save failed" })
      continue
    }

    uploaded.push({
      id: data.id,
      originalFilename: data.original_filename,
      size: data.file_size,
    })
  }

  return { uploaded, failures }
}

/**
 * Creates a short-lived signed URL for an authorised administrator download.
 */
export async function createDownloadUrl(
  storagePath: string,
  expiresInSeconds = 60,
  downloadName?: string
): Promise<string | null> {
  const admin = getSupabaseAdmin()
  if (!admin) return null

  const { data, error } = await admin.storage
    .from(ATTACHMENTS_BUCKET)
    .createSignedUrl(
      storagePath,
      expiresInSeconds,
      downloadName ? { download: downloadName } : undefined
    )

  if (error || !data?.signedUrl) return null
  return data.signedUrl
}
