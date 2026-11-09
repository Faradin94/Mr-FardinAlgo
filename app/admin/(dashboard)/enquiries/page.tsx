import Link from "next/link"
import { redirect } from "next/navigation"
import type { Metadata } from "next"
import { ChevronLeft, ChevronRight, Search, SlidersHorizontal } from "lucide-react"

import StatusBadge from "@/components/admin/StatusBadge"
import EnquiryActionMenu from "@/components/admin/EnquiryActionMenu"
import { getAdminSession } from "@/lib/admin-auth"
import { listEnquiries } from "@/lib/admin-data"
import { formatDateTime } from "@/lib/format"
import {
  ENQUIRY_STATUSES,
  ENQUIRY_STATUS_LABELS,
  getCustomer,
} from "@/lib/enquiries/types"

export const metadata: Metadata = {
  title: "Enquiries",
  robots: { index: false, follow: false, nocache: true },
}

export const dynamic = "force-dynamic"

function buildQuery(params: {
  q?: string
  status?: string
  page?: number
}): string {
  const search = new URLSearchParams()
  if (params.q) search.set("q", params.q)
  if (params.status) search.set("status", params.status)
  if (params.page && params.page > 1) search.set("page", String(params.page))
  const value = search.toString()
  return value ? `?${value}` : ""
}

export default async function EnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; page?: string }>
}) {
  const session = await getAdminSession()
  if (!session) redirect("/admin/login")

  const resolvedSearchParams = await searchParams
  const q = typeof resolvedSearchParams.q === "string" ? resolvedSearchParams.q : ""
  const status =
    typeof resolvedSearchParams.status === "string" ? resolvedSearchParams.status : ""
  const parsedPage = Number.parseInt(resolvedSearchParams.page ?? "1", 10)
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1

  const result = await listEnquiries({ q, status, page })

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-electric-cyan">
          Enquiries
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white">Customer enquiries</h1>
        <p className="mt-1 text-sm text-gray-400">
          Search by customer name or enquiry reference, then open a record to
          review requirements and manage delivery.
        </p>
      </div>

      <form
        method="get"
        className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Search customer name, email or MFA reference..."
            className="w-full rounded-lg border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 outline-none focus:border-electric-cyan"
          />
        </div>
        <div className="relative sm:w-64">
          <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
          <select
            name="status"
            defaultValue={status}
            aria-label="Filter by status"
            className="w-full appearance-none rounded-lg border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none focus:border-electric-cyan"
          >
            <option value="" className="bg-[#0a0e20]">
              All statuses
            </option>
            {ENQUIRY_STATUSES.map((value) => (
              <option key={value} value={value} className="bg-[#0a0e20]">
                {ENQUIRY_STATUS_LABELS[value]}
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            className="rounded-lg bg-electric-cyan px-5 py-2.5 text-sm font-semibold text-navy hover:bg-electric-cyan/90"
          >
            Apply
          </button>
          {(q || status) && (
            <Link
              href="/admin/enquiries"
              className="rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-gray-300 hover:bg-white/5"
            >
              Clear
            </Link>
          )}
        </div>
      </form>

      {!result.ok && (
        <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-6 text-sm text-amber-100">
          {result.message}
        </div>
      )}

      {result.ok && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-gray-400">
            <p>
              {result.total} {result.total === 1 ? "enquiry" : "enquiries"}
              {q && (
                <>
                  {" "}
                  matching <span className="text-white">&ldquo;{q}&rdquo;</span>
                </>
              )}
            </p>
            <p>
              Page {result.page} of {result.totalPages}
            </p>
          </div>

          {result.enquiries.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-16 text-center">
              <p className="font-medium text-white">No enquiries found</p>
              <p className="mt-2 text-sm text-gray-400">
                Try a different search term or clear the status filter.
              </p>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] lg:block">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-gray-500">
                    <tr>
                      <th scope="col" className="px-5 py-3 font-medium">Reference</th>
                      <th scope="col" className="px-5 py-3 font-medium">Customer</th>
                      <th scope="col" className="px-5 py-3 font-medium">Project</th>
                      <th scope="col" className="px-5 py-3 font-medium">Budget</th>
                      <th scope="col" className="px-5 py-3 font-medium">Status</th>
                      <th scope="col" className="px-5 py-3 font-medium">Received</th>
                      <th scope="col" className="px-5 py-3 font-medium text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {result.enquiries.map((enquiry) => {
                      const customer = getCustomer(enquiry)
                      return (
                        <tr key={enquiry.id} className="hover:bg-white/[0.03]">
                          <td className="px-5 py-4 font-mono text-xs font-semibold text-electric-cyan">
                            {enquiry.reference}
                          </td>
                          <td className="px-5 py-4">
                            <p className="font-medium text-white">
                              {customer?.full_name ?? "Unknown"}
                            </p>
                            <p className="mt-0.5 text-xs text-gray-500">
                              {customer?.email}
                            </p>
                          </td>
                          <td className="px-5 py-4 text-gray-300">
                            <p>{enquiry.project_type}</p>
                            <p className="mt-0.5 text-xs text-gray-500">
                              {enquiry.platform} &middot; {enquiry.instrument}
                            </p>
                          </td>
                          <td className="px-5 py-4 text-gray-300">{enquiry.budget}</td>
                          <td className="px-5 py-4">
                            <StatusBadge status={enquiry.status} />
                          </td>
                          <td className="px-5 py-4 text-xs text-gray-400">
                            {formatDateTime(enquiry.created_at)}
                          </td>
                          <td className="px-5 py-4 text-right">
                            <Link
                              href={`/admin/enquiries/${enquiry.id}`}
                              className="font-medium text-electric-cyan hover:underline"
                            >
                              View
                            </Link>
                            {enquiry.deleted_at ? null : (
                              <EnquiryActionMenu
                                enquiryId={enquiry.id}
                                reference={enquiry.reference}
                                customerName={
                                  customer?.full_name ?? "this customer"
                                }
                                isArchived={!!enquiry.deleted_at}
                              />
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <ul className="space-y-3 lg:hidden">
                {result.enquiries.map((enquiry) => {
                  const customer = getCustomer(enquiry)
                  return (
                    <li key={enquiry.id}>
                      <Link
                        href={`/admin/enquiries/${enquiry.id}`}
                        className="block rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-electric-cyan/40"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-mono text-xs font-semibold text-electric-cyan">
                              {enquiry.reference}
                            </p>
                            <p className="mt-1 truncate font-medium text-white">
                              {customer?.full_name ?? "Unknown"}
                            </p>
                            <p className="truncate text-xs text-gray-500">
                              {customer?.email}
                            </p>
                          </div>
                          <StatusBadge status={enquiry.status} />
                        </div>
                        <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <dt className="text-gray-500">Project</dt>
                            <dd className="mt-0.5 text-gray-300">{enquiry.project_type}</dd>
                          </div>
                          <div>
                            <dt className="text-gray-500">Budget</dt>
                            <dd className="mt-0.5 text-gray-300">{enquiry.budget}</dd>
                          </div>
                        </dl>
                        <p className="mt-3 text-xs text-gray-500">
                          {formatDateTime(enquiry.created_at)}
                        </p>
                        <EnquiryActionMenu
                          enquiryId={enquiry.id}
                          reference={enquiry.reference}
                          customerName={
                            customer?.full_name ?? "this customer"
                          }
                          isArchived={!!enquiry.deleted_at}
                        />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </>
          )}

          {result.totalPages > 1 && (
            <div className="flex items-center justify-between gap-4 pt-2">
              {result.page > 1 ? (
                <Link
                  href={`/admin/enquiries${buildQuery({
                    q,
                    status,
                    page: result.page - 1,
                  })}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 hover:bg-white/5"
                >
                  <ChevronLeft className="h-4 w-4" /> Previous
                </Link>
              ) : (
                <span />
              )}

              {result.page < result.totalPages ? (
                <Link
                  href={`/admin/enquiries${buildQuery({
                    q,
                    status,
                    page: result.page + 1,
                  })}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 hover:bg-white/5"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </Link>
              ) : (
                <span />
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}
