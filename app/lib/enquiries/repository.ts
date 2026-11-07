import "server-only"

import { createHash, randomBytes } from "crypto"

import { getSupabaseAdmin } from "@/lib/supabase/admin"
import { getBudgetLabel, getProjectTypeLabel, getTimelineLabel } from "@/lib/enquiries/validation"
import type { EnquiryInput } from "@/lib/enquiries/types"

export const ATTACHMENTS_BUCKET = "enquiry-attachments"

const REFERENCE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"

function randomReferenceSegment(length = 4): string {
  const bytes = randomBytes(length)
  let output = ""
  for (let i = 0; i < length; i += 1) {
    output += REFERENCE_ALPHABET[bytes[i] % REFERENCE_ALPHABET.length]
  }
  return output
}

export function generateEnquiryReference(now = new Date()): string {
  const date = [
    now.getUTCFullYear(),
    String(now.getUTCMonth() + 1).padStart(2, "0"),
    String(now.getUTCDate()).padStart(2, "0"),
  ].join("")
  return `MFA-${date}-${randomReferenceSegment()}`
}

export function hashIpAddress(ip: string): string {
  const salt = process.env.ENQUIRY_IP_SALT || "mrfardinalgo-enquiry-salt"
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex")
}

export function sanitizeOriginalFilename(filename: string): string {
  const base = filename.split(/[\\/]/).pop() ?? "file"
  return base
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .replace(/[<>:"|?*]/g, "_")
    .slice(-180) || "file"
}

export interface SavedEnquiry {
  id: string
  reference: string
  customerId: string
}

export type SaveEnquiryResult =
  | { ok: true; enquiry: SavedEnquiry }
  | {
      ok: false
      code: "UNAVAILABLE" | "SAVE_FAILED" | "DUPLICATE" | "REFERENCE_FAILED"
      message: string
    }

/**
 * Persists a validated enquiry. Retries reference generation on the unlikely
 * event of a unique-constraint collision.
 */
export async function saveEnquiry(
  input: EnquiryInput,
  context: { ipHash: string; userAgent: string }
): Promise<SaveEnquiryResult> {
  const admin = getSupabaseAdmin()
  if (!admin) {
    return {
      ok: false,
      code: "UNAVAILABLE",
      message:
        "The enquiry system is not configured yet. Please contact us directly by email or WhatsApp.",
    }
  }

  // Upsert the customer by email. Email is stored lowercased and unique.
  const { data: customer, error: customerError } = await admin
    .from("customers")
    .upsert(
      {
        full_name: input.fullName,
        email: input.email,
        whatsapp: input.whatsapp,
        country: input.country,
        preferred_contact_method: input.preferredContact,
      },
      { onConflict: "email" }
    )
    .select("id")
    .single()

  if (customerError || !customer) {
    return {
      ok: false,
      code: "SAVE_FAILED",
      message: "We could not save your details. Please try again.",
    }
  }

  // Duplicate protection: identical strategy from the same customer within
  // ten minutes is treated as a repeat submission.
  const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000).toISOString()
  const { data: duplicate } = await admin
    .from("enquiries")
    .select("reference")
    .eq("customer_id", customer.id)
    .eq("strategy_description", input.strategyDescription)
    .gte("created_at", tenMinutesAgo)
    .limit(1)
    .maybeSingle()

  if (duplicate?.reference) {
    return {
      ok: false,
      code: "DUPLICATE",
      message: `This request was already received (reference ${duplicate.reference}). Please check your inbox.`,
    }
  }

  const payload = {
    customer_id: customer.id,
    project_type: getProjectTypeLabel(input.projectType),
    platform: input.platform,
    instrument: input.instrument,
    timeframe: input.timeframe,
    strategy_description: input.strategyDescription,
    entry_conditions: input.entryConditions,
    exit_conditions: input.exitConditions,
    stop_loss: input.stopLoss || null,
    take_profit: input.takeProfit || null,
    risk_management: input.riskManagement || null,
    lot_sizing: input.lotSizing || null,
    trailing_stop: input.trailingStop || null,
    indicators: input.indicatorsUsed || null,
    additional_requirements: input.additionalRequirements || null,
    budget: getBudgetLabel(input.budget),
    expected_timeline: getTimelineLabel(input.timeline),
    status: "NEW" as const,
    source_ip_hash: context.ipHash,
    user_agent: context.userAgent.slice(0, 500),
  }

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const reference = generateEnquiryReference()
    const { data, error } = await admin
      .from("enquiries")
      .insert({ ...payload, reference })
      .select("id, reference, customer_id")
      .single()

    if (!error && data) {
      return {
        ok: true,
        enquiry: {
          id: data.id,
          reference: data.reference,
          customerId: data.customer_id,
        },
      }
    }

    // 23505 = unique_violation. Retry with a new reference.
    if (error?.code !== "23505") {
      return {
        ok: false,
        code: "SAVE_FAILED",
        message: "We could not save your enquiry. Please try again in a moment.",
      }
    }
  }

  return {
    ok: false,
    code: "REFERENCE_FAILED",
    message: "We could not generate a unique enquiry reference. Please try again.",
  }
}
