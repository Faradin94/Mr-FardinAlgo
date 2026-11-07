"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, StickyNote } from "lucide-react"

const MAX_NOTE_LENGTH = 5000

export default function NotesForm({ enquiryId }: { enquiryId: string }) {
  const router = useRouter()
  const [note, setNote] = useState("")
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = note.trim()
    if (!trimmed) return

    setBusy(true)
    setMessage(null)

    try {
      const response = await fetch(`/api/admin/enquiries/${enquiryId}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note: trimmed }),
      })
      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string }
        | null

      if (!response.ok || payload?.ok === false) {
        setMessage({
          tone: "error",
          text: payload?.message || "The note could not be saved.",
        })
        return
      }

      setNote("")
      setMessage({ tone: "ok", text: payload?.message || "Note added." })
      router.refresh()
    } catch {
      setMessage({ tone: "error", text: "Network error. Please try again." })
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label htmlFor="internal-note" className="flex items-center gap-2 text-sm font-medium text-gray-300">
        <StickyNote className="h-4 w-4 text-electric-cyan" />
        Add a private internal note
      </label>
      <textarea
        id="internal-note"
        rows={3}
        maxLength={MAX_NOTE_LENGTH}
        value={note}
        onChange={(event) => setNote(event.target.value)}
        placeholder="Private note for the team. Never shown to the customer."
        className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-electric-cyan"
      />
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-gray-500">
          {note.length}/{MAX_NOTE_LENGTH}
        </span>
        <button
          type="submit"
          disabled={busy || !note.trim()}
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-gray-200 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          Save note
        </button>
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
    </form>
  )
}
