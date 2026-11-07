"use client"

import { useState } from "react"
import { Lock, Mail, Loader2, AlertCircle } from "lucide-react"

export default function LoginForm({
  nextPath,
  disabled,
}: {
  nextPath: string
  disabled: boolean
}) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setSubmitting(true)

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      const payload = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null

      if (!response.ok || !payload?.success) {
        setError(payload?.message || "Sign-in failed. Please try again.")
        setSubmitting(false)
        return
      }

      // Full navigation so the refreshed session cookie is applied server-side.
      window.location.assign(nextPath)
    } catch {
      setError("Network error. Please check your connection and try again.")
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="space-y-2">
        <label htmlFor="admin-email" className="text-sm font-medium text-gray-300">
          Administrator email
        </label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            disabled={disabled || submitting}
            className="w-full rounded-lg border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-white placeholder-gray-500 outline-none transition-colors focus:border-electric-cyan disabled:opacity-60"
            placeholder="owner@example.com"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="admin-password" className="text-sm font-medium text-gray-300">
          Password
        </label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            disabled={disabled || submitting}
            className="w-full rounded-lg border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-white placeholder-gray-500 outline-none transition-colors focus:border-electric-cyan disabled:opacity-60"
            placeholder="••••••••"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={disabled || submitting}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-electric-cyan px-4 py-3 font-semibold text-navy shadow-lg shadow-electric-cyan/20 transition-colors hover:bg-electric-cyan/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitting ? "Signing in..." : "Sign in to admin"}
      </button>
    </form>
  )
}
