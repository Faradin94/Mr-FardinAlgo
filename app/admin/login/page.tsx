import type { Metadata } from "next"
import Link from "next/link"
import { ShieldCheck } from "lucide-react"

import LoginForm from "./LoginForm"
import { isAdminAllowlistConfigured } from "@/lib/admin-allowlist"
import { isSupabaseConfigured } from "@/lib/supabase"

export const metadata: Metadata = {
  title: "Administrator Login",
  description: "Private administrator access for Mr.FardinAlgo.",
  robots: { index: false, follow: false, nocache: true },
}

export const dynamic = "force-dynamic"

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>
}) {
  const resolvedSearchParams = await searchParams
  const requested =
    typeof resolvedSearchParams.next === "string" ? resolvedSearchParams.next : ""
  const nextPath =
    requested.startsWith("/admin") && !requested.startsWith("//")
      ? requested
      : "/admin"

  const configured = isSupabaseConfigured() && isAdminAllowlistConfigured()

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#070b18] px-4 py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="text-2xl font-bold text-electric-cyan">Mr.</span>
            <span className="text-2xl font-bold text-neon-green">FardinAlgo</span>
          </Link>
          <div className="mt-6 flex items-center justify-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
            <ShieldCheck className="h-4 w-4" />
            Private Admin Console
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0a0e20] p-6 shadow-2xl shadow-black/40 sm:p-8">
          <h1 className="text-2xl font-bold text-white">Administrator sign-in</h1>
          <p className="mt-2 text-sm text-gray-400">
            This area is restricted to authorised administrators. There is no
            public registration.
          </p>

          {!configured && (
            <div className="mt-6 rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
              Administrator access is not configured on this deployment yet. The
              server owner must set the Supabase keys, service-role key and the{" "}
              <code className="rounded bg-black/30 px-1">ADMIN_EMAILS</code>{" "}
              allowlist before sign-in can work.
            </div>
          )}

          <div className="mt-6">
            <LoginForm nextPath={nextPath} disabled={!configured} />
          </div>

          <p className="mt-6 text-center text-xs text-gray-500">
            All administrator actions are verified on the server. Customer data
            is never exposed to unauthenticated visitors.
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          <Link href="/" className="hover:text-electric-cyan">
            &larr; Back to website
          </Link>
        </p>
      </div>
    </div>
  )
}
