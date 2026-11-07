"use client"

import { useState } from "react"
import { Download, Loader2 } from "lucide-react"

export default function FileDownload({
  enquiryId,
  fileId,
  filename,
}: {
  enquiryId: string
  fileId: string
  filename: string
}) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  async function handleDownload() {
    setBusy(true)
    setError("")

    try {
      const response = await fetch(
        `/api/admin/enquiries/${enquiryId}/files/${fileId}`,
        { cache: "no-store" }
      )
      const payload = (await response.json().catch(() => null)) as
        | { success?: boolean; url?: string; message?: string }
        | null

      if (!response.ok || !payload?.success || !payload.url) {
        setError(payload?.message || "Download failed.")
        return
      }

      const anchor = document.createElement("a")
      anchor.href = payload.url
      anchor.download = filename
      anchor.rel = "noopener noreferrer"
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
    } catch {
      setError("Network error. Please try again.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleDownload}
        disabled={busy}
        className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-gray-200 hover:bg-white/5 disabled:opacity-60"
      >
        {busy ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Download className="h-3.5 w-3.5" />
        )}
        {busy ? "Preparing..." : "Secure download"}
      </button>
      {error && <p className="mt-2 text-xs text-red-300">{error}</p>}
    </div>
  )
}
