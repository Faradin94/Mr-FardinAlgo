import Link from "next/link"
import type { Metadata } from "next"
import {
  ArrowRight,
  ClipboardCheck,
  Clock,
  Code2,
  Inbox,
  MailWarning,
  Plus,
  Send,
  CheckCircle2,
  Trash2,
} from "lucide-react"

import { redirect } from "next/navigation"

import StatusBadge from "@/components/admin/StatusBadge"
import { getAdminSession } from "@/lib/admin-auth"
import { getDashboardCounts, listArchivedEnquiries, listEnquiries } from "@/lib/admin-data"
import { isEmailConfigured } from "@/lib/email/resend"
import { formatDateTime } from "@/lib/format"
import { getCustomer } from "@/lib/enquiries/types"

export const metadata: Metadata = {
  title: "Overview",
  robots: { index: false, follow: false, nocache: true },
}

export const dynamic = "force-dynamic"

export default async function AdminOverviewPage() {
  const session = await getAdminSession()
  if (!session) redirect("/admin/login")

  const [countsResult, recentResult, archivedResult] = await Promise.all([
    getDashboardCounts(),
    listEnquiries({ page: 1 }),
    listArchivedEnquiries(),
  ])

  if (!countsResult.ok) {
    return (
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold text-white">Admin setup required</h1>
        <div className="mt-6 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-6 text-sm leading-relaxed text-amber-100">
          <p className="font-semibold">The enquiry database is not reachable.</p>
          <p className="mt-2">{countsResult.message}</p>
          <p className="mt-4 text-amber-200/80">
            Run the migration in <code>supabase/migrations</code>, then add the
            Supabase URL, anon key and service-role key to <code>.env.local</code>.
          </p>
        </div>
      </div>
    )
  }

  const counts = countsResult.counts
  const enquiries = recentResult.ok ? recentResult.enquiries.slice(0, 5) : []
  const emailActive = isEmailConfigured()

  const metrics = [
    {
      label: "Total enquiries",
      value: counts.total,
      icon: Inbox,
      href: "/admin/enquiries",
      accent: "text-electric-cyan",
    },
    {
      label: "New enquiries",
      value: counts.newCount,
      icon: Plus,
      href: "/admin/enquiries?status=NEW",
      accent: "text-electric-cyan",
    },
    {
      label: "Pending quotations",
      value:
        counts.newCount +
        counts.underReview +
        counts.requirementsDiscussion,
      icon: Send,
      href: "/admin/enquiries",
      accent: "text-blue-300",
    },
    {
      label: "Active development",
      value: counts.inDevelopment + counts.testing,
      icon: Code2,
      href: "/admin/enquiries?status=IN%20DEVELOPMENT",
      accent: "text-cyan-300",
    },
    {
      label: "Completed projects",
      value: counts.delivered + counts.closed,
      icon: CheckCircle2,
      href: "/admin/enquiries?status=DELIVERED",
      accent: "text-emerald-300",
    },
    {
      label: "Open enquiries",
      value: counts.open,
      icon: Clock,
      href: "/admin/enquiries",
      accent: "text-amber-300",
    },
    {
      label: "Archived enquiries",
      value: counts.archived,
      icon: Trash2,
      href: "/admin/enquiries?status=archived",
      accent: "text-amber-300",
    },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-electric-cyan">
            Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-bold text-white">Overview</h1>
          <p className="mt-1 text-sm text-gray-400">
            A live summary of enquiries and delivery status.
          </p>
        </div>
        <Link
          href="/admin/enquiries"
          className="inline-flex items-center gap-2 rounded-lg bg-electric-cyan px-4 py-2.5 text-sm font-semibold text-navy hover:bg-electric-cyan/90"
        >
          Manage enquiries <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <Link
              key={metric.label}
              href={metric.href}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-electric-cyan/40 hover:bg-white/[0.06]"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">{metric.label}</span>
                <Icon className={`h-4 w-4 ${metric.accent}`} />
              </div>
              <p className="mt-3 text-3xl font-bold text-white">{metric.value}</p>
            </Link>
          )
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-white/10 bg-white/[0.03] xl:col-span-2">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <h2 className="font-semibold text-white">Recent enquiries</h2>
            <Link
              href="/admin/enquiries"
              className="text-sm text-electric-cyan hover:underline"
            >
              View all
            </Link>
          </div>

          {recentResult.ok && enquiries.length === 0 && (
            <p className="px-5 py-10 text-center text-sm text-gray-400">
              No enquiries have been submitted yet.
            </p>
          )}

          {!recentResult.ok && (
            <p className="px-5 py-10 text-center text-sm text-amber-200">
              {recentResult.message}
            </p>
          )}

          <ul className="divide-y divide-white/5">
            {enquiries.map((enquiry) => {
              const customer = getCustomer(enquiry)
              return (
                <li key={enquiry.id}>
                  <Link
                    href={`/admin/enquiries/${enquiry.id}`}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-white/[0.04]"
                  >
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white">
                        <span className="text-electric-cyan">{enquiry.reference}</span>
                        <span className="text-gray-600">/</span>
                        <span className="truncate">
                          {customer?.full_name ?? "Unknown customer"}
                        </span>
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {enquiry.project_type} &middot; {enquiry.platform} &middot;{" "}
                        {formatDateTime(enquiry.created_at)}
                      </p>
                    </div>
                    <StatusBadge status={enquiry.status} />
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>

        {archivedResult.ok && archivedResult.total > 0 && (
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] xl:col-span-2">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <h2 className="font-semibold text-white">Archived enquiries</h2>
              <Link
                href="/admin/enquiries?status=archived"
                className="text-sm text-electric-cyan hover:underline"
              >
                View all
              </Link>
            </div>
            <ul className="divide-y divide-white/5">
              {archivedResult.enquiries.map((enquiry) => {
                const customer = getCustomer(enquiry)
                return (
                  <li key={enquiry.id}>
                    <Link
                      href={`/admin/enquiries/${enquiry.id}`}
                      className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-white/[0.04]"
                    >
                      <div className="min-w-0">
                        <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white">
                          <span className="text-amber-400">{enquiry.reference}</span>
                          <span className="text-gray-600">/</span>
                          <span className="truncate">
                            {customer?.full_name ?? "Unknown customer"}
                          </span>
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          Archived by {enquiry.deleted_by ?? "Administrator"} &middot;{" "}
                          {formatDateTime(enquiry.deleted_at ?? enquiry.created_at)}
                        </p>
                      </div>
                      <span className="text-xs text-gray-500">Archived</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        )}

        <aside className="space-y-6">
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="font-semibold text-white">System status</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center justify-between gap-3">
                <span className="text-gray-400">Database</span>
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Connected
                </span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="text-gray-400">Email notifications</span>
                {emailActive ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Active
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-amber-300">
                    <MailWarning className="h-3.5 w-3.5" />
                    Not configured
                  </span>
                )}
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="text-gray-400">File storage</span>
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Private bucket
                </span>
              </li>
            </ul>
            {!emailActive && (
              <p className="mt-4 text-xs leading-relaxed text-gray-500">
                Enquiries are still saved. Add <code>RESEND_API_KEY</code>,{" "}
                <code>OWNER_NOTIFICATION_EMAIL</code> and{" "}
                <code>CONTACT_FROM_EMAIL</code> to enable email delivery.
              </p>
            )}
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="flex items-center gap-2 font-semibold text-white">
              <ClipboardCheck className="h-4 w-4 text-electric-cyan" />
              Pipeline
            </h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              {[
                ["Under review", counts.underReview],
                ["Requirements discussion", counts.requirementsDiscussion],
                ["Quotation sent", counts.quotationSent],
                ["Approved", counts.approved],
                ["Testing", counts.testing],
                ["Closed", counts.closed],
              ].map(([label, value]) => (
                <div key={String(label)} className="flex items-center justify-between">
                  <dt className="text-gray-400">{label}</dt>
                  <dd className="font-semibold text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </aside>
      </div>
    </div>
  )
}
