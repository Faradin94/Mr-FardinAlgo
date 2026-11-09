"use client"

import { ArrowRight, Trash2 } from "lucide-react"

interface EnquiryActionMenuProps {
  enquiryId: string
  reference: string
  customerName: string
  isArchived: boolean
}

export default function EnquiryActionMenu({
  enquiryId,
  reference,
  customerName,
  isArchived,
}: EnquiryActionMenuProps) {
  async function handleArchive() {
    if (
      window.confirm(
        `Archive enquiry ${reference} for ${customerName}?\n\nThis will hide it from normal lists and customer dashboards. It can be restored later from the Archived Enquiries section.`
      )
    ) {
      const res = await fetch(`/api/admin/enquiries/${enquiryId}/archive`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
      })
      if (res.ok) {
        window.location.reload()
      } else {
        const data = await res.json()
        alert(data.message || "Failed to archive enquiry.")
      }
    }
  }

  async function handleRestore() {
    if (
      window.confirm(
        `Restore enquiry ${reference}?\n\nThis will make it visible again in normal lists and customer dashboards.`
      )
    ) {
      const res = await fetch(`/api/admin/enquiries/${enquiryId}/restore`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
      })
      if (res.ok) {
        window.location.reload()
      } else {
        const data = await res.json()
        alert(data.message || "Failed to restore enquiry.")
      }
    }
  }

  if (isArchived) {
    return (
      <button
        onClick={handleRestore}
        className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400 transition-colors hover:bg-emerald-500/20"
      >
        <ArrowRight className="h-3 w-3" /> Restore
      </button>
    )
  }

  return (
    <button
      onClick={handleArchive}
      className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-amber-300 transition-colors hover:bg-white/5 hover:text-white"
    >
      <Trash2 className="h-3 w-3" /> Archive
    </button>
  )
}
