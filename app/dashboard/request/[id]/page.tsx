import { redirect } from "next/navigation"

import { isUuid } from "@/lib/admin-data"
import type { EnquiryStatus } from "@/lib/enquiries/types"
import { getSupabaseAdmin } from "@/lib/supabase/admin"
import { createSupabaseServerClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"

/**
 * Customer-side request detail page.
 *
 * Authorization is enforced server-side:
 *   1. The cookie session is validated with the Supabase auth server.
 *   2. The linked customer record is resolved via auth_user_id.
 *   3. The enquiry is fetched with an explicit `.eq("customer_id", ...)` filter
 *      through the service-role client — a customer can never read someone
 *      else's request, even by guessing another id.
 * 4. Internal admin notes (enquiries.internal_notes) are never selected.
 */

const ENQUIRY_COLUMNS =
  "id, reference, project_type, platform, instrument, timeframe, strategy_description, entry_conditions, exit_conditions, stop_loss, take_profit, risk_management, lot_sizing, trailing_stop, indicators, additional_requirements, budget, expected_timeline, status, created_at, updated_at"

interface EnquiryDetail {
  id: string
  reference: string
  project_type: string
  platform: string
  instrument: string
  timeframe: string
  strategy_description: string
  entry_conditions: string
  exit_conditions: string
  stop_loss: string | null
  take_profit: string | null
  risk_management: string | null
  lot_sizing: string | null
  trailing_stop: string | null
  indicators: string | null
  additional_requirements: string | null
  budget: string
  expected_timeline: string
  status: EnquiryStatus
  created_at: string
  updated_at: string
}

interface Activity {
  id: string
  activity_type: string
  new_value: string | null
  customer_visible_update: string | null
  created_at: string
}

export default async function RequestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  if (!isUuid(id)) {
    redirect("/dashboard/requests")
  }

  const supabase = await createSupabaseServerClient()

  // Validate the session server-side via the auth server.
  const {
    data: { user },
    error: userError,
  } = supabase ? await supabase.auth.getUser() : { data: { user: null }, error: null }

  if (userError || !user) {
    redirect("/auth/login")
  }

  const admin = getSupabaseAdmin()
  if (!admin) {
    redirect("/dashboard/requests")
  }

  // Resolve the linked customer record via auth_user_id.
  const { data: customerData, error: customerError } = await admin
    .from("customers")
    .select("id, full_name")
    .eq("auth_user_id", user!.id)
    .single()

  if (customerError || !customerData) {
    redirect("/dashboard/requests")
  }

  // Ownership check: the row must belong to this exact customer.
  const { data: requestData, error: requestError } = await admin
    .from("enquiries")
    .select(ENQUIRY_COLUMNS)
    .eq("id", id)
    .eq("customer_id", customerData.id)
    .is("deleted_at", null)
    .maybeSingle()

  if (requestError || !requestData) {
    // Not found, or owned by someone else — same response either way so the
    // existence of another customer's request is never revealed.
    return (
      <div className="min-h-screen bg-gray-900 text-white p-8">
        <a
          href="/dashboard/requests"
          className="text-electric-cyan mb-4 inline-block hover:underline"
        >
          &larr; Back to Requests
        </a>
        <h1 className="text-2xl font-bold mb-6">Request not found</h1>
        <p className="text-gray-400">
          This request does not exist or does not belong to your account.
        </p>
      </div>
    )
  }

  const request = requestData as unknown as EnquiryDetail

  // Customer-visible activity only — the `administrator` column is never
  // selected, and internal notes live only on the enquiry row (never fetched).
  const { data: activityData } = await admin
    .from("enquiry_activity")
    .select(
      "id, activity_type, new_value, customer_visible_update, created_at"
    )
    .eq("enquiry_id", id)
    .order("created_at", { ascending: false })

  const activity: Activity[] = (activityData ?? []).map((a) => ({
    id: a.id,
    activity_type: a.activity_type,
    new_value: a.new_value,
    customer_visible_update: a.customer_visible_update,
    created_at: a.created_at,
  }))

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <a
        href="/dashboard/requests"
        className="text-electric-cyan mb-4 inline-block hover:underline"
      >
        &larr; Back to Requests
      </a>

      <h1 className="text-2xl font-bold mb-6">Request: {request.reference}</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Details Section */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
          <h2 className="text-lg font-bold mb-4">Request Details</h2>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-400">Service Type</p>
              <p className="text-white">{request.project_type}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Platform</p>
              <p className="text-white">{request.platform}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Instrument</p>
              <p className="text-white">{request.instrument}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Timeframe</p>
              <p className="text-white">{request.timeframe}</p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm text-gray-400">Strategy Description</p>
            <p className="text-gray-300 mt-1 text-sm">
              {request.strategy_description}
            </p>
          </div>

          {request.entry_conditions ? (
            <div className="mt-4">
              <p className="text-sm text-gray-400">Entry Conditions</p>
              <p className="text-gray-300 mt-1 text-sm">
                {request.entry_conditions}
              </p>
            </div>
          ) : null}

          {request.exit_conditions ? (
            <div className="mt-4">
              <p className="text-sm text-gray-400">Exit Conditions</p>
              <p className="text-gray-300 mt-1 text-sm">
                {request.exit_conditions}
              </p>
            </div>
          ) : null}
        </div>

        {/* Status History Section */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
          <h2 className="text-lg font-bold mb-4">Status Timeline</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-900">
              <span className="text-xs text-gray-400">Current Status</span>
              <span className="text-sm font-medium">{request.status}</span>
            </div>
            {activity.length > 0 ? (
              activity.map((a) => (
                <div key={a.id} className="border-l-2 border-gray-700 pl-3 py-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">
                      {a.activity_type.replace(/_/g, " ")}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(a.created_at).toLocaleString()}
                    </span>
                  </div>
                  {a.new_value && a.activity_type === "STATUS_CHANGE" ? (
                    <p className="text-xs text-gray-500">&rarr; {a.new_value}</p>
                  ) : null}
                  {a.customer_visible_update ? (
                    <p className="text-xs text-gray-400 mt-1">
                      {a.customer_visible_update}
                    </p>
                  ) : null}
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-500">No activity history yet.</p>
            )}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
          <h3 className="text-sm text-gray-400 mb-2">Budget Range</h3>
          <p className="text-white">{request.budget}</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
          <h3 className="text-sm text-gray-400 mb-2">Expected Timeline</h3>
          <p className="text-white">{request.expected_timeline}</p>
        </div>
      </div>
    </div>
  )
}
