import type { EnquiryStatus } from "@/lib/enquiries/types"
import { ENQUIRY_STATUS_LABELS } from "@/lib/enquiries/types"

const STATUS_STYLES: Record<EnquiryStatus, string> = {
  NEW: "bg-electric-cyan/15 text-electric-cyan border-electric-cyan/30",
  "UNDER REVIEW": "bg-amber-400/15 text-amber-300 border-amber-400/30",
  "REQUIREMENTS DISCUSSION": "bg-purple-400/15 text-purple-300 border-purple-400/30",
  "QUOTATION SENT": "bg-blue-400/15 text-blue-300 border-blue-400/30",
  APPROVED: "bg-lime-400/15 text-lime-300 border-lime-400/30",
  "IN DEVELOPMENT": "bg-cyan-400/15 text-cyan-300 border-cyan-400/30",
  TESTING: "bg-orange-400/15 text-orange-300 border-orange-400/30",
  DELIVERED: "bg-emerald-400/15 text-emerald-300 border-emerald-400/30",
  CLOSED: "bg-gray-400/15 text-gray-300 border-gray-400/30",
}

export default function StatusBadge({
  status,
  className = "",
}: {
  status: EnquiryStatus
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${STATUS_STYLES[status]} ${className}`}
    >
      {ENQUIRY_STATUS_LABELS[status]}
    </span>
  )
}
