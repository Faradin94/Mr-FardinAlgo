"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, Send, X } from "lucide-react"
import BrandLogo from "@/components/BrandLogo"

const navItems: { href: string; label: string }[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
]

function isActiveRoute(pathname: string | null, href: string) {
  if (!pathname) return false
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false)
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [isOpen])

  // The admin console renders its own private shell.
  if (pathname?.startsWith("/admin")) return null

  return (
    <nav
      className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#06111B]/88 backdrop-blur-xl"
      aria-label="Main navigation"
    >
      <div className="container-shell">
        <div className="flex h-20 items-center justify-between gap-6">
          <BrandLogo />

          {/* Desktop navigation */}
          <div className="hidden items-center gap-5 xl:flex 2xl:gap-7">
            {navItems.map((item) => {
              const active = isActiveRoute(pathname, item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-2 text-[13px] font-medium transition-colors duration-200 ${
                    active
                      ? "text-emerald"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-emerald shadow-[0_0_10px_rgba(32,230,160,0.65)] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/request-a-quote"
              className="group hidden items-center gap-2 rounded-xl bg-emerald px-5 py-2.5 text-[13px] font-semibold text-[#04120C] shadow-[0_0_28px_rgba(32,230,160,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#45F0B7] hover:shadow-[0_0_36px_rgba(32,230,160,0.32)] sm:inline-flex"
            >
              <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              Request a Quote
            </Link>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-ink-muted transition-colors hover:border-emerald/30 hover:text-ink xl:hidden"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-white/[0.06] bg-[#07141F]/98 backdrop-blur-xl xl:hidden"
        >
          <div className="container-shell py-5">
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {navItems.map((item) => {
                const active = isActiveRoute(pathname, item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      active
                        ? "bg-emerald/[0.08] text-emerald"
                        : "text-ink-muted hover:bg-white/[0.04] hover:text-ink"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        active ? "bg-emerald" : "bg-white/10"
                      }`}
                    />
                  </Link>
                )
              })}
            </div>

            <Link
              href="/request-a-quote"
              onClick={() => setIsOpen(false)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald px-5 py-3.5 text-sm font-semibold text-[#04120C] shadow-[0_0_28px_rgba(32,230,160,0.2)] transition-colors hover:bg-[#45F0B7]"
            >
              <Send className="h-4 w-4" />
              Request a Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
