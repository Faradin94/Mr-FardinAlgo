"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { businessContact, siteConfig } from "@/lib/config"

const socialLinks = [
  {
    label: "Twitter",
    href: siteConfig.links.twitter,
    icon: (
      <svg
        className="w-5 h-5"
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: siteConfig.links.linkedin,
    icon: (
      <svg
        className="w-5 h-5"
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "Telegram",
    href: siteConfig.links.telegram,
    icon: (
      <svg
        className="w-5 h-5"
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const pathname = usePathname()

  // The admin console renders its own private shell.
  if (pathname?.startsWith("/admin")) return null

  return (
    <footer
      className="border-t border-white/10 bg-navy/50 backdrop-blur-sm"
      aria-label="Footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold text-electric-cyan">Mr.</span>
              <span className="text-2xl font-bold text-neon-green">
                FardinAlgo
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              {siteConfig.tagline}
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-electric-cyan transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-white font-semibold mb-6">Services</h2>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <Link href="/services#mt4-mt5-ea-development" className="hover:text-electric-cyan transition-colors">
                  MT4/MT5 Expert Advisors
                </Link>
              </li>
              <li>
                <Link
                  href="/services#pine-script-conversion"
                  className="hover:text-electric-cyan transition-colors"
                >
                  Pine Script Conversion
                </Link>
              </li>
              <li>
                <Link
                  href="/services#custom-indicator-development"
                  className="hover:text-electric-cyan transition-colors"
                >
                  Custom Indicators
                </Link>
              </li>
              <li>
                <Link
                  href="/services#ea-modification-debugging"
                  className="hover:text-electric-cyan transition-colors"
                >
                  EA Debugging & Optimisation
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="text-white font-semibold mb-6">Company</h2>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <Link href="/about" className="hover:text-electric-cyan transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-electric-cyan transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-electric-cyan transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-electric-cyan transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-electric-cyan transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-electric-cyan transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-white font-semibold mb-6">Contact</h2>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 flex-shrink-0 text-electric-cyan">
                  <svg
                    className="w-full h-full"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m0 0a2 2 0 000-2.58l-7.89-5.26a2 2 0 00-2.22 0L3 5.42a2 2 0 000 2.58z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 18a2 2 0 01-2 2h-4a2 2 0 01-2-2v-4a2 2 0 012-2h4a2 2 0 012 2v4z"
                    />
                  </svg>
                </span>
                <p>{businessContact.address.line1}, {businessContact.address.city}, {businessContact.address.state}</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 flex-shrink-0 text-electric-cyan">
                  <svg
                    className="w-full h-full"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m0 0a2 2 0 000-2.58l-7.89-5.26a2 2 0 00-2.22 0L3 5.42a2 2 0 000 2.58z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 18a2 2 0 01-2 2h-4a2 2 0 01-2-2v-4a2 2 0 012-2h4a2 2 0 012 2v4z"
                    />
                  </svg>
                </span>
                <p>{businessContact.hours}</p>
              </li>
              <li className="flex items-start gap-3">
                <a
                  href={`mailto:${businessContact.email}`}
                  className="hover:text-electric-cyan transition-colors"
                >
                  {businessContact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <a
                  href={`https://wa.me/${businessContact.whatsapp.replace(/\D/g, "")}`}
                  className="hover:text-electric-cyan transition-colors"
                >
                  {businessContact.whatsapp}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} Mr.FardinAlgo. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <Link href="/privacy-policy" className="hover:text-electric-cyan transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-electric-cyan transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
