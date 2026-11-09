"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { businessContact } from "@/lib/config"
import { createSupabaseBrowserClient } from "@/lib/supabase/client"

interface Customer {
  id: string
  full_name: string
  email: string
  whatsapp: string
  country: string
  preferred_contact_method: string
  created_at: string
  updated_at: string
  auth_user_id: string | null
}

interface Enquiry {
  id: string
  reference: string
  project_type: string
  platform: string
  instrument: string
  timeframe: string
  strategy_description: string
  budget: string
  expected_timeline: string
  status: string
  created_at: string
  updated_at: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [requests, setRequests] = useState<Enquiry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      const supabase = createSupabaseBrowserClient()

      if (!supabase) {
        setLoading(false)
        return
      }

      // getUser() verifies the cookie session with the Supabase auth server.
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        setIsAuthenticated(false)
        setCustomer(null)
        setRequests([])
        setLoading(false)
        return
      }

      setIsAuthenticated(true)

      // Fetch the customer profile linked via auth_user_id. RLS restricts the
      // query to the caller's own row.
      const { data: customerData } = await supabase
        .from("customers")
        .select("*")
        .eq("auth_user_id", user.id)
        .maybeSingle()

      const linked = (customerData as Customer | null) ?? null
      setCustomer(linked)

      // Fetch this customer's enquiries only (ownership also enforced by RLS).
      // Column-scoped SELECT: only customer-safe columns are requested.
      // Private columns (internal_notes, assigned_admin, source_ip_hash,
      // user_agent) are never exposed to customers.
      if (linked) {
        const { data: enquiriesData, error: enquiriesError } = await supabase
          .from("enquiries")
          .select(
            "id, reference, customer_id, project_type, platform, instrument, timeframe, strategy_description, entry_conditions, exit_conditions, stop_loss, take_profit, risk_management, lot_sizing, trailing_stop, indicators, additional_requirements, budget, expected_timeline, status, created_at, updated_at"
          )
          .eq("customer_id", linked.id)
          .is("deleted_at", null)
          .order("created_at", { ascending: false })

        if (enquiriesError) {
          // Do not silently convert a database error into an empty list.
          // Structured logging to diagnose Supabase query errors (e.g.
          // missing deleted_at column or missing SELECT grant after the
          // archive migration is applied).
          // eslint-disable-next-line no-console
          console.error("Dashboard enquiries query error:", {
            message: enquiriesError.message,
            code: enquiriesError.code,
            details: enquiriesError.details,
            hint: enquiriesError.hint,
            full: JSON.stringify(enquiriesError, Object.getOwnPropertyNames(enquiriesError)),
          })
        }

        setRequests(
          enquiriesError ? [] : ((enquiriesData as Enquiry[]) || [])
        )
      }

      setLoading(false)
    }

    fetchData()
  }, [])

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" })
    // Refresh clears the client router cache after the session cookie is
    // removed; the login page is then rendered unauthenticated.
    router.push("/auth/login")
    router.refresh()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-8">
        <div className="animate-spin w-12 h-12 border-4 border-gray-700 border-t-electric-cyan rounded-full mx-auto mb-4"></div>
        <p className="text-gray-400">Loading dashboard...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-gray-400 mb-6">
            Please login to access your dashboard.
          </p>
          <Link
            href="/auth/login"
            className="inline-block px-6 py-3 bg-electric-cyan text-navy font-semibold rounded-lg hover:bg-electric-cyan/90"
          >
            Go to Login
          </Link>
        </div>
      </div>
    )
  }

  // Authenticated, but the auth account is not linked to a customer record
  // yet (for example: signup when a guest record with the same email already
  // existed — linking is always done by a human, never by an email match).
  if (!customer) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-8">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-bold mb-4">Account not linked yet</h1>
          <p className="text-gray-400 mb-6">
            Your login works, but your account is not connected to a customer
            profile with your quote requests. Contact us and we will link your
            existing records safely.
          </p>
          <p className="text-sm text-gray-400 mb-2">
            Email: <span className="text-white">{businessContact.email}</span>
          </p>
          <p className="text-sm text-gray-400 mb-6">
            WhatsApp: <span className="text-white">{businessContact.whatsapp}</span>
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-electric-cyan text-navy font-semibold rounded-lg hover:bg-electric-cyan/90"
          >
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return renderDashboard(customer, requests, router, handleLogout)
}

function renderDashboard(
  customer: Customer,
  requests: Enquiry[],
  router: { push: (href: string) => void },
  onLogout: () => void
) {
  const statusCounts = {
    NEW: 0,
    "UNDER REVIEW": 0,
    "REQUIREMENTS DISCUSSION": 0,
    "QUOTATION SENT": 0,
    APPROVED: 0,
    "IN DEVELOPMENT": 0,
    TESTING: 0,
    DELIVERED: 0,
    CLOSED: 0,
  }

  requests.forEach((r) => {
    if (r.status in statusCounts) {
      statusCounts[r.status as keyof typeof statusCounts]++
    }
  })

  const pending =
    statusCounts["UNDER REVIEW"] + statusCounts["REQUIREMENTS DISCUSSION"]
  const quoted = statusCounts["QUOTATION SENT"]
  const completed = statusCounts.DELIVERED

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <nav className="bg-gray-800 border-b border-gray-700 pb-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-electric-cyan text-navy flex items-center justify-center font-bold text-sm">
              {customer.full_name?.charAt(0) || "U"}
            </div>
            <div>
              <h2 className="text-xl font-bold">Welcome, {customer.full_name}</h2>
              <p className="text-gray-400">Your Quote Tracking Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link
              href="/dashboard/requests"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Requests
            </Link>
            <button
              onClick={onLogout}
              className="px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:text-red-300 transition-colors text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <p className="text-sm text-gray-400 uppercase tracking-wider mb-2">
              Total Requests
            </p>
            <p className="text-3xl font-bold text-electric-cyan">{requests.length}</p>
          </div>
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <p className="text-sm text-gray-400 uppercase tracking-wider mb-2">
              Pending
            </p>
            <p className="text-3xl font-bold text-amber-400">{pending}</p>
          </div>
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <p className="text-sm text-gray-400 uppercase tracking-wider mb-2">
              Quoted
            </p>
            <p className="text-3xl font-bold text-green-400">{quoted}</p>
          </div>
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <p className="text-sm text-gray-400 uppercase tracking-wider mb-2">
              Completed
            </p>
            <p className="text-3xl font-bold text-lime-400">{completed}</p>
          </div>
        </div>

        {/* Request History */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 mb-8">
          <h3 className="text-xl font-bold mb-4">Your Request History</h3>
          {requests.length === 0 ? (
            <p className="text-gray-500">
              No quote requests found. Submit a new request to get started.
            </p>
          ) : (
            <div className="space-y-4">
              {requests.map((req) => (
                <div
                  key={req.id}
                  className="p-4 rounded-lg border border-gray-700 hover:border-electric-cyan transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400 font-medium">
                      {req.reference}
                    </span>
                    <span className="text-xs">{req.status}</span>
                  </div>
                  <p className="text-xs text-gray-500">
                    Submitted: {new Date(req.created_at).toLocaleDateString()} •{" "}
                    {req.platform}
                  </p>
                  <Link
                    href={`/dashboard/request/${req.id}`}
                    className="mt-2 inline-block text-electric-cyan hover:underline text-sm"
                  >
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <button
            className="px-6 py-3 rounded-lg bg-electric-cyan text-navy font-semibold hover:bg-electric-cyan/90 transition-colors"
            onClick={() => router.push("/request-a-quote")}
          >
            Submit New Quote Request
          </button>
        </div>
      </main>
    </div>
  )
}
