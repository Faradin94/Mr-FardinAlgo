import "server-only"

import { getSupabaseAdmin } from "@/lib/supabase/admin"
import {
  ENQUIRY_STATUSES,
  type EnquiryActivityRow,
  type EnquiryFileRow,
  type EnquiryStatus,
  type EnquiryWithCustomer,
} from "@/lib/enquiries/types"

export const ADMIN_PAGE_SIZE = 20

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function isUuid(value: unknown): value is string {
  return typeof value === "string" && UUID_PATTERN.test(value)
}

type Failure = { ok: false; message: string }

export interface DashboardCounts {
  total: number
  newCount: number
  underReview: number
  requirementsDiscussion: number
  quotationSent: number
  approved: number
  inDevelopment: number
  testing: number
  delivered: number
  closed: number
  open: number
  archived: number
}

export type CountsResult =
  | { ok: true; counts: DashboardCounts }
  | Failure

export async function getDashboardCounts(): Promise<CountsResult> {
  const admin = getSupabaseAdmin()
  if (!admin) {
    return {
      ok: false,
      message:
        "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.",
    }
  }

  const countFor = async (status: EnquiryStatus) => {
    const { count, error } = await admin
      .from("enquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", status)
      .is("deleted_at", null)
    if (error) return 0
    return count ?? 0
  }

  const [totalResult, ...statusCounts] = await Promise.all([
    admin.from("enquiries").select("id", { count: "exact", head: true }).is("deleted_at", null),
    ...ENQUIRY_STATUSES.map((status) => countFor(status)),
    countArchivedEnquiries(),
  ])

  if (totalResult.error) {
    return { ok: false, message: "Could not load dashboard counts." }
  }

  const [
    newCount,
    underReview,
    requirementsDiscussion,
    quotationSent,
    approved,
    inDevelopment,
    testing,
    delivered,
    closed,
    archivedCount,
  ] = statusCounts

  return {
    ok: true,
    counts: {
      total: totalResult.count ?? 0,
      newCount,
      underReview,
      requirementsDiscussion,
      quotationSent,
      approved,
      inDevelopment,
      testing,
      delivered,
      closed,
      open:
        newCount +
        underReview +
        requirementsDiscussion +
        quotationSent +
        approved +
        inDevelopment +
        testing,
      archived: archivedCount,
    },
  }
}

export async function countArchivedEnquiries(): Promise<number> {
  const admin = getSupabaseAdmin()
  if (!admin) return 0
  const { count, error } = await admin
    .from("enquiries")
    .select("id", { count: "exact", head: true })
    .not("deleted_at", "is", null)
  if (error) return 0
  return count ?? 0
}

export interface EnquiryListParams {
  q?: string
  status?: string
  page?: number
}

export type EnquiryListResult =
  | {
      ok: true
      enquiries: EnquiryWithCustomer[]
      total: number
      page: number
      totalPages: number
    }
  | Failure

function sanitizeSearch(value: string | undefined): string {
  if (!value) return ""
  return value
    .replace(/[^a-zA-Z0-9 @._+-]/g, "")
    .trim()
    .slice(0, 100)
}

export async function listEnquiries(
  params: EnquiryListParams
): Promise<EnquiryListResult> {
  const admin = getSupabaseAdmin()
  if (!admin) {
    return {
      ok: false,
      message:
        "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.",
    }
  }

  const q = sanitizeSearch(params.q)
  const status =
    params.status &&
    (ENQUIRY_STATUSES as ReadonlyArray<string>).includes(params.status)
      ? params.status
      : ""
  const page = Math.max(1, Math.floor(params.page ?? 1))
  const from = (page - 1) * ADMIN_PAGE_SIZE
  const to = from + ADMIN_PAGE_SIZE - 1

  let customerIds: string[] = []
  if (q) {
    const { data: customers } = await admin
      .from("customers")
      .select("id")
      .or(`full_name.ilike.%${q}%,email.ilike.%${q}%`)
      .limit(200)
    customerIds = (customers ?? []).map((row) => row.id as string)
  }

  let query = admin
    .from("enquiries")
    .select(
      "*, customers!inner(id, full_name, email, whatsapp, country, preferred_contact_method, created_at, updated_at)",
      { count: "exact" }
    )
    .is("deleted_at", null)
    .order("created_at", { ascending: false })
    .range(from, to)

  if (status) query = query.eq("status", status)

  if (q) {
    const filters = [`reference.ilike.%${q}%`]
    if (customerIds.length > 0) {
      filters.push(`customer_id.in.(${customerIds.join(",")})`)
    }
    query = query.or(filters.join(","))
  }

  const { data, count, error } = await query
  if (error) {
    return { ok: false, message: "Could not load enquiries." }
  }

  const total = count ?? 0
  return {
    ok: true,
    enquiries: (data ?? []) as unknown as EnquiryWithCustomer[],
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / ADMIN_PAGE_SIZE)),
  }
}

export type ArchivedEnquiryResult =
  | { ok: true; enquiries: EnquiryWithCustomer[]; total: number }
  | Failure

export async function listArchivedEnquiries(): Promise<ArchivedEnquiryResult> {
  const admin = getSupabaseAdmin()
  if (!admin) {
    return {
      ok: false,
      message:
        "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.",
    } as Failure
  }

  const { data, error } = await admin
    .from("enquiries")
    .select(
      "*, customers!inner(id, full_name, email, whatsapp, country, preferred_contact_method, created_at, updated_at)"
    )
    .not("deleted_at", "is", null)
    .order("deleted_at", { ascending: false })
    .limit(10)

  if (error) {
    return { ok: false, message: "Could not load archived enquiries." } as Failure
  }

  return {
    ok: true,
    enquiries: (data ?? []) as unknown as EnquiryWithCustomer[],
    total: (data ?? []).length,
  }
}

export interface EnquiryDetail {
  enquiry: EnquiryWithCustomer
  files: EnquiryFileRow[]
  activity: EnquiryActivityRow[]
}

export type EnquiryDetailResult = { ok: true; detail: EnquiryDetail } | Failure

export async function getEnquiryDetail(
  id: string
): Promise<EnquiryDetailResult> {
  if (!isUuid(id)) return { ok: false, message: "Enquiry not found." }

  const admin = getSupabaseAdmin()
  if (!admin) {
    return {
      ok: false,
      message:
        "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.",
    }
  }

  const { data: enquiry, error } = await admin
    .from("enquiries")
    .select(
      "*, customers!inner(id, full_name, email, whatsapp, country, preferred_contact_method, created_at, updated_at)"
    )
    .eq("id", id)
    .maybeSingle()

  if (error) return { ok: false, message: "Could not load this enquiry." }
  if (!enquiry) return { ok: false, message: "Enquiry not found." }

  const [filesResult, activityResult] = await Promise.all([
    admin
      .from("enquiry_files")
      .select("*")
      .eq("enquiry_id", id)
      .order("uploaded_at", { ascending: true }),
    admin
      .from("enquiry_activity")
      .select("*")
      .eq("enquiry_id", id)
      .order("created_at", { ascending: false }),
  ])

  return {
    ok: true,
    detail: {
      enquiry: enquiry as unknown as EnquiryWithCustomer,
      files: (filesResult.data ?? []) as EnquiryFileRow[],
      activity: (activityResult.data ?? []) as EnquiryActivityRow[],
    },
  }
}

export type MutationResult =
  | { ok: true; message: string }
  | Failure

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus,
  administrator: string
): Promise<MutationResult> {
  if (!isUuid(id)) return { ok: false, message: "Enquiry not found." }

  const admin = getSupabaseAdmin()
  if (!admin) return { ok: false, message: "Supabase is not configured." }

  const { data: current, error: readError } = await admin
    .from("enquiries")
    .select("status")
    .eq("id", id)
    .maybeSingle()

  if (readError) return { ok: false, message: "Could not load this enquiry." }
  if (!current) return { ok: false, message: "Enquiry not found." }

  if (current.status === status) {
    return { ok: true, message: "Status is already up to date." }
  }

  const { error: updateError } = await admin
    .from("enquiries")
    .update({ status })
    .eq("id", id)

  if (updateError) return { ok: false, message: "Could not update the status." }

  await admin.from("enquiry_activity").insert({
    enquiry_id: id,
    activity_type: "STATUS_CHANGE",
    previous_value: current.status,
    new_value: status,
    administrator,
  })

  return { ok: true, message: "Status updated." }
}

export async function assignEnquiryToAdmin(
  id: string,
  administrator: string
): Promise<MutationResult> {
  if (!isUuid(id)) return { ok: false, message: "Enquiry not found." }

  const admin = getSupabaseAdmin()
  if (!admin) return { ok: false, message: "Supabase is not configured." }

  const { data: current, error: readError } = await admin
    .from("enquiries")
    .select("assigned_admin")
    .eq("id", id)
    .maybeSingle()

  if (readError) return { ok: false, message: "Could not load this enquiry." }
  if (!current) return { ok: false, message: "Enquiry not found." }

  const { error: updateError } = await admin
    .from("enquiries")
    .update({ assigned_admin: administrator })
    .eq("id", id)

  if (updateError) return { ok: false, message: "Could not assign this enquiry." }

  await admin.from("enquiry_activity").insert({
    enquiry_id: id,
    activity_type: "ADMIN_ASSIGNED",
    previous_value: current.assigned_admin,
    new_value: administrator,
    administrator,
  })

  return { ok: true, message: "Enquiry assigned to you." }
}

export async function addEnquiryNote(
  id: string,
  note: string,
  administrator: string
): Promise<MutationResult> {
  if (!isUuid(id)) return { ok: false, message: "Enquiry not found." }

  const admin = getSupabaseAdmin()
  if (!admin) return { ok: false, message: "Supabase is not configured." }

  const { data: current, error: readError } = await admin
    .from("enquiries")
    .select("internal_notes")
    .eq("id", id)
    .maybeSingle()

  if (readError) return { ok: false, message: "Could not load this enquiry." }
  if (!current) return { ok: false, message: "Enquiry not found." }

  const timestamp = new Date().toISOString()
  const entry = `[${timestamp}] ${administrator}: ${note}`
  const internalNotes = current.internal_notes
    ? `${current.internal_notes}\n\n${entry}`
    : entry

  const { error: updateError } = await admin
    .from("enquiries")
    .update({ internal_notes: internalNotes })
    .eq("id", id)

  if (updateError) return { ok: false, message: "Could not save the note." }

  await admin.from("enquiry_activity").insert({
    enquiry_id: id,
    activity_type: "NOTE_ADDED",
    previous_value: null,
    new_value: note,
    administrator,
  })

  return { ok: true, message: "Note added." }
}

export async function archiveEnquiry(
  id: string,
  administrator: string
): Promise<MutationResult> {
  if (!isUuid(id)) return { ok: false, message: "Enquiry not found." }

  const admin = getSupabaseAdmin()
  if (!admin) return { ok: false, message: "Supabase is not configured." }

  const { data: current, error: readError } = await admin
    .from("enquiries")
    .select("status, deleted_at")
    .eq("id", id)
    .maybeSingle()

  if (readError) return { ok: false, message: "Could not load this enquiry." }
  if (!current) return { ok: false, message: "Enquiry not found." }

  if (current.deleted_at) {
    return { ok: true, message: "Enquiry is already archived." }
  }

  const { error: updateError } = await admin
    .from("enquiries")
    .update({
      deleted_at: new Date().toISOString(),
      deleted_by: administrator,
    })
    .eq("id", id)

  if (updateError) return { ok: false, message: "Could not archive the enquiry." }

  await admin.from("enquiry_activity").insert({
    enquiry_id: id,
    activity_type: "ENQUIRY_ARCHIVED",
    previous_value: current.status,
    new_value: "archived",
    administrator,
  })

  return { ok: true, message: "Enquiry archived." }
}

export async function restoreEnquiry(
  id: string,
  administrator: string
): Promise<MutationResult> {
  if (!isUuid(id)) return { ok: false, message: "Enquiry not found." }

  const admin = getSupabaseAdmin()
  if (!admin) return { ok: false, message: "Supabase is not configured." }

  const { data: current, error: readError } = await admin
    .from("enquiries")
    .select("status, deleted_at")
    .eq("id", id)
    .maybeSingle()

  if (readError) return { ok: false, message: "Could not load this enquiry." }
  if (!current) return { ok: false, message: "Enquiry not found." }

  if (!current.deleted_at) {
    return { ok: true, message: "Enquiry is not archived." }
  }

  const { error: updateError } = await admin
    .from("enquiries")
    .update({
      deleted_at: null,
      deleted_by: null,
    })
    .eq("id", id)

  if (updateError) return { ok: false, message: "Could not restore the enquiry." }

  await admin.from("enquiry_activity").insert({
    enquiry_id: id,
    activity_type: "ENQUIRY_RESTORED",
    previous_value: "archived",
    new_value: current.status,
    administrator,
  })

  return { ok: true, message: "Enquiry restored." }
}

export interface DownloadableFile {
  id: string
  enquiry_id: string
  storage_path: string
  original_filename: string
}

export type DownloadableFileResult =
  | { ok: true; file: DownloadableFile }
  | Failure

export async function getEnquiryFile(
  enquiryId: string,
  fileId: string
): Promise<DownloadableFileResult> {
  if (!isUuid(enquiryId) || !isUuid(fileId)) {
    return { ok: false, message: "File not found." }
  }

  const admin = getSupabaseAdmin()
  if (!admin) return { ok: false, message: "Supabase is not configured." }

  const { data, error } = await admin
    .from("enquiry_files")
    .select("id, enquiry_id, storage_path, original_filename")
    .eq("id", fileId)
    .eq("enquiry_id", enquiryId)
    .maybeSingle()

  if (error) return { ok: false, message: "Could not load this file." }
  if (!data) return { ok: false, message: "File not found." }

  return { ok: true, file: data as DownloadableFile }
}
