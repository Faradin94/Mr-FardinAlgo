"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, LayoutDashboard, Inbox, LogOut, Menu, X } from "lucide-react"

const navigation = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox, exact: false },
]

export default function AdminShell({
  email,
  children,
}: {
  email: string
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  const isActive = (href: string, exact: boolean) =>
    exact
      ? pathname === href
      : pathname === href || (pathname?.startsWith(`${href}/`) ?? false)

  async function handleLogout() {
    setLoggingOut(true)
    try {
      await fetch("/api/admin/logout", { method: "POST" })
    } finally {
      // A full reload clears client-side caches after the session cookie is removed.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/admin/login")
    }
  }

  return (
    <div className="min-h-screen bg-[#070b18]">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070b18]/95 backdrop-blur lg:hidden">
        <div className="flex h-16 items-center justify-between px-4">
          <Link href="/admin" className="text-lg font-bold">
            <span className="gradient-text">Mr.FardinAlgo</span>
            <span className="ml-2 text-xs font-medium uppercase tracking-wider text-gray-500">
              Admin
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close admin menu" : "Open admin menu"}
            aria-expanded={mobileOpen}
            className="rounded-lg border border-white/10 p-2 text-gray-300 hover:bg-white/5"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {mobileOpen && (
          <nav className="space-y-1 border-t border-white/10 px-3 py-3">
            {navigation.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href, item.exact)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
                    active
                      ? "bg-electric-cyan/15 text-electric-cyan"
                      : "text-gray-300 hover:bg-white/5"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              )
            })}
            <Link
              href="/"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5"
            >
              <ArrowUpRight className="h-4 w-4" />
              View website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-300 hover:bg-red-500/10 disabled:opacity-60"
            >
              <LogOut className="h-4 w-4" />
              {loggingOut ? "Signing out..." : "Sign out"}
            </button>
          </nav>
        )}
      </header>

      <div className="lg:flex">
        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0a0e20] lg:flex lg:min-h-screen lg:flex-col">
          <div className="flex h-20 items-center border-b border-white/10 px-6">
            <Link href="/admin" className="text-lg font-bold">
              <span className="gradient-text">Mr.FardinAlgo</span>
              <span className="ml-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-gray-500">
                Admin Console
              </span>
            </Link>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-6">
            {navigation.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href, item.exact)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-electric-cyan/15 text-electric-cyan"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              )
            })}
            <Link
              href="/"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4" />
              View website
            </Link>
          </nav>

          <div className="border-t border-white/10 p-4">
            <p className="truncate text-xs text-gray-500" title={email}>
              {email}
            </p>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="mt-3 flex w-full items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 disabled:opacity-60"
            >
              <LogOut className="h-4 w-4" />
              {loggingOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-10">{children}</main>
      </div>
    </div>
  )
}
