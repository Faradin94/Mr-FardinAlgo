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
  country: string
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

export default function RequestsPage() {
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

      const { data: customerData } = await supabase
        .from("customers")
        .select("id, full_name, email, country")
        .eq("auth_user_id", user.id)
        .maybeSingle()

      const linked = (customerData as Customer | null) ?? null
      setCustomer(linked)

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
          // eslint-disable-next-line no-console
          console.error("Requests enquiries query error:", enquiriesError)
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
    router.push("/auth/login")
    router.refresh()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-8">
        <div className="animate-spin w-12 h-12 border-4 border-gray-700 border-t-electric-cyan rounded-full mx-auto mb-4"></div>
        <p className="text-gray-400">Loading requests...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-gray-400 mb-6">Please login to view your requests.</p>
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

  if (!customer) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-8">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-bold mb-4">Account not linked yet</h1>
          <p className="text-gray-400 mb-6">
            Your login works, but your account is not connected to a customer
            profile with quote requests. Contact us and we will link your
            existing records safely.
          </p>
          <p className="text-sm text-gray-400">
            Email: <span className="text-white">{businessContact.email}</span>{" "}
            &middot; WhatsApp:{" "}
            <span className="text-white">{businessContact.whatsapp}</span>
          </p>
        </div>
      </div>
    )
  }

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
              href="/dashboard"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <button
              onClick={handleLogout}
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

        {/* Request History Table */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
          <h3 className="text-xl font-bold mb-4">Your Request History</h3>
          {requests.length === 0 ? (
            <p className="text-gray-500">No quote requests found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-gray-400">
                <thead className="border-b border-gray-700 pb-4">
                  <tr>
                    <th className="text-left text-gray-500 py-2">Reference</th>
                    <th className="text-left text-gray-500 py-2">Service</th>
                    <th className="text-left text-gray-500 py-2">Platform</th>
                    <th className="text-left text-gray-500 py-2">Status</th>
                    <th className="text-left text-gray-500 py-2">Submitted</th>
                    <th className="text-left text-gray-500 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((req) => (
                    <tr
                      key={req.id}
                      className="border-b border-gray-700 hover:bg-gray-900/50 transition-colors"
                    >
                      <td className="py-2 text-gray-300 font-medium">
                        {req.reference}
                      </td>
                      <td className="py-2 text-gray-300">{req.project_type}</td>
                      <td className="py-2 text-gray-300">{req.platform}</td>
                      <td className="py-2">
                        <span
                          className={`px-2 py-1 rounded text-xs ${
                            req.status === "DELIVERED"
                              ? "bg-blue-500/20 text-blue-400"
                              : req.status === "APPROVED"
                                ? "bg-green-500/20 text-green-400"
                                : req.status === "QUOTATION SENT"
                                  ? "bg-emerald-500/20 text-emerald-400"
                                  : "bg-amber-500/20 text-amber-300"
                          }`}
                        >
                          {req.status}
                        </span>
                      </td>
                      <td className="py-2 text-gray-500">
                        {new Date(req.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-2">
                        <Link
                          href={`/dashboard/request/${req.id}`}
                          className="text-electric-cyan hover:underline text-sm"
                        >
                          View Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="mt-6">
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
