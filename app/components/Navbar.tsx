"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"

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

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  // The admin console renders its own private shell.
  if (pathname?.startsWith("/admin")) return null

  return (
    <nav
      className="fixed w-full z-50 top-0 start-0 border-b border-white/5 bg-navy/80 backdrop-blur-md"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label="Mr.FardinAlgo homepage"
          >
            <span className="text-xl font-bold text-electric-cyan">Mr.</span>
            <span className="text-xl font-bold text-neon-green">FardinAlgo</span>
          </Link>

          {/* Desktop menu */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? "text-electric-cyan"
                    : "text-gray-300 hover:text-electric-cyan"
                }`}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/request-a-quote"
              className="px-5 py-2.5 rounded-lg bg-electric-cyan text-navy font-semibold text-sm hover:bg-electric-cyan/90 transition-colors shadow-lg shadow-electric-cyan/25"
            >
              Request a Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-b border-white/5 bg-navy"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block py-3 text-base font-medium transition-colors ${
                    pathname === item.href
                      ? "text-electric-cyan"
                      : "text-gray-300 hover:text-electric-cyan"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/request-a-quote"
                onClick={() => setIsOpen(false)}
                className="block py-3 px-4 rounded-lg bg-electric-cyan/10 text-electric-cyan font-semibold text-base border border-electric-cyan/30 text-center"
              >
                Request a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
