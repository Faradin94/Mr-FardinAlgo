import "server-only"

import { NextResponse } from "next/server"

import { getClientIp } from "@/lib/http"
import { rateLimit } from "@/lib/rate-limit"
import { getSupabaseAdmin } from "@/lib/supabase/admin"
import { sendEnquiryEmails, isEmailConfigured } from "@/lib/email/resend"
import { prepareAttachments, uploadAttachments } from "@/lib/enquiries/storage"
import { hashIpAddress, saveEnquiry } from "@/lib/enquiries/repository"
import {
  MAX_TOTAL_SIZE,
  validateEnquiryFields,
} from "@/lib/enquiries/validation"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

function json(
  body: Record<string, unknown>,
  status = 200
): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  })
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0")
  if (contentLength > MAX_TOTAL_SIZE + 1024 * 1024) {
    return json(
      { success: false, message: "The upload is too large. Please reduce the files and try again." },
      413
    )
  }

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return json(
      { success: false, message: "The form could not be read. Please try again." },
      400
    )
  }

  // Honeypot: real users never see or fill this field.
  if (String(form.get("website") ?? "").trim().length > 0) {
    return json(
      { success: false, message: "The submission was rejected." },
      400
    )
  }

  const ip = getClientIp(request)
  const limit = await rateLimit(`enquiry:${ip}`, 5, 10 * 60 * 1000)
  if (!limit.allowed) {
    return json(
      {
        success: false,
        message: `Too many requests. Please try again in ${Math.ceil(
          limit.retryAfterSeconds / 60
        )} minute(s), or contact us by email.`,
      },
      429
    )
  }

  const fields: Record<string, unknown> = {}
  for (const key of [
    "fullName",
    "email",
    "whatsapp",
    "country",
    "preferredContact",
    "projectType",
    "platform",
    "instrument",
    "timeframe",
    "strategyDescription",
    "entryConditions",
    "exitConditions",
    "stopLoss",
    "takeProfit",
    "riskManagement",
    "lotSizing",
    "trailingStop",
    "indicatorsUsed",
    "additionalRequirements",
    "budget",
    "timeline",
    "ownershipConsent",
  ]) {
    fields[key] = form.get(key)
  }

  const validation = validateEnquiryFields(fields)
  if (!validation.ok || !validation.data) {
    return json(
      {
        success: false,
        message: "Please correct the highlighted fields and try again.",
        errors: validation.errors,
      },
      400
    )
  }

  const rawFiles = form
    .getAll("attachments")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0)

  const prepared = await prepareAttachments(rawFiles)
  if (!prepared.ok) {
    return json(
      {
        success: false,
        message: "Please correct the uploaded files and try again.",
        errors: prepared.errors,
      },
      400
    )
  }

  if (!getSupabaseAdmin()) {
    return json(
      {
        success: false,
        message:
          "Our enquiry system is being configured. Please contact us by email or WhatsApp in the meantime.",
      },
      503
    )
  }

  const saved = await saveEnquiry(validation.data, {
    ipHash: hashIpAddress(ip),
    userAgent: request.headers.get("user-agent") ?? "",
  })

  if (!saved.ok) {
    const status =
      saved.code === "DUPLICATE"
        ? 409
        : saved.code === "UNAVAILABLE"
          ? 503
          : 500
    return json({ success: false, message: saved.message }, status)
  }

  const admin = getSupabaseAdmin()
  const uploadResult =
    prepared.files.length > 0
      ? await uploadAttachments(saved.enquiry.id, prepared.files)
      : { uploaded: [], failures: [] }

  // The enquiry is now saved. Everything below is best-effort and must never
  // change the response into a failure.

  if (admin) {
    const activityRows = [
      {
        enquiry_id: saved.enquiry.id,
        activity_type: "ENQUIRY_CREATED",
        previous_value: null,
        new_value: "NEW",
        administrator: null,
      },
      ...uploadResult.failures.map((failure) => ({
        enquiry_id: saved.enquiry.id,
        activity_type: "ATTACHMENT_FAILED",
        previous_value: null,
        new_value: `${failure.filename}: ${failure.reason}`,
        administrator: null,
      })),
    ]

    await admin.from("enquiry_activity").insert(activityRows)

    if (isEmailConfigured()) {
      const status = await sendEnquiryEmails(saved.enquiry.reference, validation.data)
      if (!status.ownerSent || !status.customerSent) {
        await admin.from("enquiry_activity").insert({
          enquiry_id: saved.enquiry.id,
          activity_type: "EMAIL_NOTIFICATION_FAILED",
          previous_value: null,
          new_value: `owner:${status.ownerSent ? "sent" : "failed"}, customer:${
            status.customerSent ? "sent" : "failed"
          }`,
          administrator: null,
        })
      }
    }
  }

  return json(
    {
      success: true,
      reference: saved.enquiry.reference,
      attachmentsUploaded: uploadResult.uploaded.length,
      attachmentWarnings: uploadResult.failures.map(
        (failure) => `${failure.filename} could not be uploaded`
      ),
      emailDeliveryActive: isEmailConfigured(),
    },
    201
  )
}

export async function GET() {
  return json({ success: false, message: "Method not allowed" }, 405)
}
