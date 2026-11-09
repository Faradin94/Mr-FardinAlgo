import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import type { Metadata } from "next"
import {
  ArrowLeft,
  Calendar,
  Globe2,
  History,
  Mail,
  MapPin,
  MessageCircle,
  Paperclip,
  Phone,
  ShieldCheck,
  StickyNote,
  UserRound,
} from "lucide-react"

import FileDownload from "./FileDownload"
import NotesForm from "./NotesForm"
import StatusControls from "./StatusControls"
import StatusBadge from "@/components/admin/StatusBadge"
import EnquiryActionMenu from "@/components/admin/EnquiryActionMenu"
import { getAdminSession } from "@/lib/admin-auth"
import { getEnquiryDetail } from "@/lib/admin-data"
import { formatDateTime, formatFileSize } from "@/lib/format"
import {
  ENQUIRY_STATUS_LABELS,
  getCustomer,
  isEnquiryStatus,
  type EnquiryActivityRow,
} from "@/lib/enquiries/types"

export const metadata: Metadata = {
  title: "Enquiry Details",
  robots: { index: false, follow: false, nocache: true },
}

export const dynamic = "force-dynamic"

function statusLabel(value: string | null): string {
  if (!value) return "None"
  return isEnquiryStatus(value) ? ENQUIRY_STATUS_LABELS[value] : value
}

function activityHeading(activity: EnquiryActivityRow): string {
  switch (activity.activity_type) {
    case "ENQUIRY_CREATED":
      return "Enquiry received"
    case "STATUS_CHANGED":
      return `Status changed: ${statusLabel(activity.previous_value)} → ${statusLabel(
        activity.new_value
      )}`
    case "NOTE_ADDED":
      return "Internal note added"
    case "ADMIN_ASSIGNED":
      return `Assigned to ${activity.new_value ?? "an administrator"}`
    case "ATTACHMENT_FAILED":
      return "Attachment upload failed"
    case "EMAIL_NOTIFICATION_FAILED":
      return "Email notification failed"
    default:
      return activity.activity_type.replace(/_/g, " ").toLowerCase()
  }
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wider text-gray-500">{label}</dt>
      <dd className="mt-1 break-words text-sm text-gray-200">{value}</dd>
    </div>
  )
}

function TextBlock({ title, value }: { title: string; value: string | null }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-gray-300">
        {value || "Not provided"}
      </p>
    </div>
  )
}

export default async function EnquiryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const session = await getAdminSession()
  if (!session) redirect("/admin/login")

  const { id } = await params
  const result = await getEnquiryDetail(id)
  if (!result.ok) {
    if (result.message === "Enquiry not found.") notFound()
    return (
      <div className="space-y-4">
        <Link
          href="/admin/enquiries"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-electric-cyan"
        >
          <ArrowLeft className="h-4 w-4" /> Back to enquiries
        </Link>
        <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-6 text-sm text-amber-100">
          {result.message}
        </div>
      </div>
    )
  }

  const { enquiry, files, activity } = result.detail
  const customer = getCustomer(enquiry)

  return (
    <div className="space-y-6">
      <Link
        href="/admin/enquiries"
        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-electric-cyan"
      >
        <ArrowLeft className="h-4 w-4" /> Back to enquiries
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-mono text-2xl font-bold text-electric-cyan sm:text-3xl">
              {enquiry.reference}
            </h1>
            <StatusBadge status={enquiry.status} />
          </div>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-400">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              Received {formatDateTime(enquiry.created_at)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <UserRound className="h-3.5 w-3.5" />
              {enquiry.assigned_admin ?? "Unassigned"}
            </span>
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-gray-400">
          Updated {formatDateTime(enquiry.updated_at)}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          {/* Customer */}
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <UserRound className="h-4 w-4 text-electric-cyan" />
              Customer
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <DetailItem label="Full name" value={customer?.full_name ?? "Unknown"} />
              <DetailItem label="Country" value={customer?.country ?? "Not provided"} />
              <div>
                <dt className="text-xs uppercase tracking-wider text-gray-500">Email</dt>
                <dd className="mt-1 break-all text-sm text-gray-200">
                  {customer?.email ? (
                    <a
                      href={`mailto:${customer.email}?subject=${encodeURIComponent(
                        `Enquiry ${enquiry.reference}`
                      )}`}
                      className="inline-flex items-center gap-1.5 text-electric-cyan hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {customer.email}
                    </a>
                  ) : (
                    "Not provided"
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-gray-500">
                  WhatsApp / mobile
                </dt>
                <dd className="mt-1 text-sm text-gray-200">
                  {customer?.whatsapp ? (
                    <a
                      href={`https://wa.me/${customer.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-electric-cyan hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {customer.whatsapp}
                    </a>
                  ) : (
                    "Not provided"
                  )}
                </dd>
              </div>
              <DetailItem
                label="Preferred contact"
                value={customer?.preferred_contact_method ?? "Not provided"}
              />
              <DetailItem
                label="Customer since"
                value={customer ? formatDateTime(customer.created_at) : "Unknown"}
              />
            </div>
          </section>

          {/* Project */}
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <Globe2 className="h-4 w-4 text-electric-cyan" />
              Project overview
            </h2>
            <dl className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <DetailItem label="Project type" value={enquiry.project_type} />
              <DetailItem label="Platform" value={enquiry.platform} />
              <DetailItem label="Instrument" value={enquiry.instrument} />
              <DetailItem label="Timeframe" value={enquiry.timeframe} />
              <DetailItem label="Budget" value={enquiry.budget} />
              <DetailItem label="Expected timeline" value={enquiry.expected_timeline} />
            </dl>
          </section>

          {/* Strategy */}
          <section className="space-y-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <ShieldCheck className="h-4 w-4 text-electric-cyan" />
              Strategy &amp; execution
            </h2>
            <TextBlock title="Strategy description" value={enquiry.strategy_description} />
            <div className="grid gap-6 sm:grid-cols-2">
              <TextBlock title="Entry conditions" value={enquiry.entry_conditions} />
              <TextBlock title="Exit conditions" value={enquiry.exit_conditions} />
            </div>
            <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <DetailItem label="Stop loss" value={enquiry.stop_loss || "Not provided"} />
              <DetailItem label="Take profit" value={enquiry.take_profit || "Not provided"} />
              <DetailItem
                label="Risk management"
                value={enquiry.risk_management || "Not provided"}
              />
              <DetailItem label="Lot sizing" value={enquiry.lot_sizing || "Not provided"} />
              <DetailItem
                label="Trailing stop"
                value={enquiry.trailing_stop || "Not provided"}
              />
              <DetailItem
                label="Indicators"
                value={enquiry.indicators || "Not provided"}
              />
            </dl>
            <TextBlock
              title="Additional requirements"
              value={enquiry.additional_requirements}
            />
          </section>

          {/* Files */}
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <Paperclip className="h-4 w-4 text-electric-cyan" />
              Attachments
              <span className="text-sm font-normal text-gray-500">({files.length})</span>
            </h2>
            <p className="mt-2 flex items-start gap-2 text-xs text-gray-500">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
              Files are stored privately. Downloads use short-lived signed links
              after a server-side administrator check.
            </p>

            {files.length === 0 ? (
              <p className="mt-4 text-sm text-gray-400">No files were uploaded with this enquiry.</p>
            ) : (
              <ul className="mt-4 divide-y divide-white/5">
                {files.map((file) => (
                  <li
                    key={file.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-gray-200">
                        {file.original_filename}
                      </p>
                      <p className="mt-0.5 text-xs text-gray-500">
                        {formatFileSize(file.file_size)} &middot;{" "}
                        {formatDateTime(file.uploaded_at)}
                      </p>
                    </div>
                    <FileDownload
                      enquiryId={enquiry.id}
                      fileId={file.id}
                      filename={file.original_filename}
                    />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
              Manage enquiry
            </h2>
            <div className="mt-4">
              <StatusControls
                enquiryId={enquiry.id}
                currentStatus={enquiry.status}
                assignedAdmin={enquiry.assigned_admin}
                currentAdmin={session.email}
              />
            </div>
            <EnquiryActionMenu
              enquiryId={enquiry.id}
              reference={enquiry.reference}
              customerName={customer?.full_name ?? "this customer"}
              isArchived={!!enquiry.deleted_at}
            />
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-400">
              <StickyNote className="h-4 w-4 text-electric-cyan" />
              Internal notes
            </h2>
            <div className="mt-4">
              <NotesForm enquiryId={enquiry.id} />
            </div>
            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="text-xs uppercase tracking-wider text-gray-500">
                Saved notes (private)
              </p>
              {enquiry.internal_notes ? (
                <pre className="mt-2 max-h-72 overflow-y-auto whitespace-pre-wrap break-words rounded-lg bg-black/20 p-3 text-xs leading-relaxed text-gray-300">
                  {enquiry.internal_notes}
                </pre>
              ) : (
                <p className="mt-2 text-sm text-gray-500">No internal notes yet.</p>
              )}
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-400">
              <History className="h-4 w-4 text-electric-cyan" />
              Activity history
            </h2>
            {activity.length === 0 ? (
              <p className="mt-4 text-sm text-gray-500">No activity recorded.</p>
            ) : (
              <ol className="mt-4 space-y-4">
                {activity.map((item) => (
                  <li key={item.id} className="relative border-l border-white/10 pl-4">
                    <span className="absolute -left-[3px] top-1.5 h-1.5 w-1.5 rounded-full bg-electric-cyan" />
                    <p className="text-sm text-gray-200">{activityHeading(item)}</p>
                    {item.activity_type === "NOTE_ADDED" && item.new_value && (
                      <p className="mt-1 whitespace-pre-wrap break-words rounded bg-black/20 p-2 text-xs text-gray-400">
                        {item.new_value}
                      </p>
                    )}
                    {item.activity_type === "ATTACHMENT_FAILED" && item.new_value && (
                      <p className="mt-1 break-words text-xs text-amber-300">
                        {item.new_value}
                      </p>
                    )}
                    {item.activity_type === "EMAIL_NOTIFICATION_FAILED" &&
                      item.new_value && (
                        <p className="mt-1 text-xs text-amber-300">{item.new_value}</p>
                      )}
                    <p className="mt-1 text-xs text-gray-500">
                      {item.administrator ?? "System"} &middot;{" "}
                      {formatDateTime(item.created_at)}
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-400">
              <MessageCircle className="h-4 w-4 text-electric-cyan" />
              Contact shortcuts
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {customer?.email && (
                <a
                  href={`mailto:${customer.email}?subject=${encodeURIComponent(
                    `Enquiry ${enquiry.reference}`
                  )}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-200 hover:bg-white/5"
                >
                  <Mail className="h-3.5 w-3.5" /> Email
                </a>
              )}
              {customer?.whatsapp && (
                <a
                  href={`https://wa.me/${customer.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-200 hover:bg-white/5"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                </a>
              )}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-gray-500">
              <MapPin className="h-3.5 w-3.5" />
              {customer?.country ?? "Country not provided"}
            </p>
          </section>
        </aside>
      </div>
    </div>
  )
}
