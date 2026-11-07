"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, UserCheck } from "lucide-react"

import {
  ENQUIRY_STATUSES,
  ENQUIRY_STATUS_LABELS,
  type EnquiryStatus,
} from "@/lib/enquiries/types"

export default function StatusControls({
  enquiryId,
  currentStatus,
  assignedAdmin,
  currentAdmin,
}: {
  enquiryId: string
  currentStatus: EnquiryStatus
  assignedAdmin: string | null
  currentAdmin: string
}) {
  const router = useRouter()
  const [status, setStatus] = useState<EnquiryStatus>(currentStatus)
  const [busy, setBusy] = useState<"status" | "assign" | null>(null)
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null)

  async function send(body: Record<string, unknown>, kind: "status" | "assign") {
    setBusy(kind)
    setMessage(null)
    try {
      const response = await fetch(`/api/admin/enquiries/${enquiryId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; success?: boolean; message?: string }
        | null

      if (!response.ok || payload?.ok === false || payload?.success === false) {
        setMessage({
          tone: "error",
          text: payload?.message || "The update could not be saved.",
        })
        return
      }

      setMessage({ tone: "ok", text: payload?.message || "Saved." })
      router.refresh()
    } catch {
      setMessage({ tone: "error", text: "Network error. Please try again." })
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="enquiry-status" className="text-sm font-medium text-gray-300">
          Enquiry status
        </label>
        <select
          id="enquiry-status"
          value={status}
          onChange={(event) => setStatus(event.target.value as EnquiryStatus)}
          className="mt-2 w-full rounded-lg border border-white/10 bg-[#111827] px-3 py-2.5 text-sm text-white outline-none focus:border-electric-cyan"
        >
          {ENQUIRY_STATUSES.map((value) => (
            <option key={value} value={value}>
              {ENQUIRY_STATUS_LABELS[value]}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        onClick={() => send({ status }, "status")}
        disabled={busy !== null || status === currentStatus}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-electric-cyan px-4 py-2.5 text-sm font-semibold text-navy hover:bg-electric-cyan/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {busy === "status" && <Loader2 className="h-4 w-4 animate-spin" />}
        Update status
      </button>

      <div className="border-t border-white/10 pt-4">
        <p className="text-xs uppercase tracking-wider text-gray-500">Assigned to</p>
        <p className="mt-1 truncate text-sm text-gray-200" title={assignedAdmin ?? undefined}>
          {assignedAdmin ?? "Unassigned"}
        </p>
        {assignedAdmin?.toLowerCase() !== currentAdmin.toLowerCase() && (
          <button
            type="button"
            onClick={() => send({ assignToMe: true }, "assign")}
            disabled={busy !== null}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 disabled:opacity-50"
          >
            {busy === "assign" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <UserCheck className="h-4 w-4" />
            )}
            Assign to me
          </button>
        )}
      </div>

      {message && (
        <p
          role="status"
          className={`rounded-lg px-3 py-2 text-xs ${
            message.tone === "ok"
              ? "bg-emerald-500/10 text-emerald-200"
              : "bg-red-500/10 text-red-200"
          }`}
        >
          {message.text}
        </p>
      )}
    </div>
  )
}
