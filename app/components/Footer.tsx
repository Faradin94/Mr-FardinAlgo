"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react"
import BrandLogo from "@/components/BrandLogo"
import { businessContact, siteConfig } from "@/lib/config"

const socialLinks = [
  {
    label: "Twitter",
    href: siteConfig.links.twitter,
    icon: (
      <svg
        className="h-4 w-4"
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
        className="h-4 w-4"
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
        className="h-4 w-4"
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
]

const serviceLinks = [
  {
    href: "/services#mt4-mt5-ea-development",
    label: "MT4/MT5 Expert Advisors",
  },
  {
    href: "/services#pine-script-conversion",
    label: "Pine Script Conversion",
  },
  {
    href: "/services#custom-indicator-development",
    label: "Custom Indicators",
  },
  {
    href: "/services#ea-modification-debugging",
    label: "EA Debugging & Optimisation",
  },
]

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact Us" },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const pathname = usePathname()

  // The admin console renders its own private shell.
  if (pathname?.startsWith("/admin")) return null

  return (
    <footer
      className="relative border-t border-white/[0.07] bg-[#050D15]"
      aria-label="Footer"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald/25 to-transparent"
      />

      <div className="container-shell py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1fr] lg:gap-12">
          {/* Brand */}
          <div>
            <BrandLogo />
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-ink-muted">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 max-w-xs text-[12px] leading-relaxed text-ink-muted/70">
              Custom MT4/MT5 Expert Advisors, TradingView indicators, and Pine
              Script solutions built around your trading rules.
            </p>
            <div className="mt-6 flex gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-ink-muted transition-colors hover:border-emerald/30 hover:bg-emerald/[0.06] hover:text-emerald"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
              Services
            </h2>
            <ul className="mt-5 space-y-3.5 text-[12.5px] text-ink-muted">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-emerald"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
              Company
            </h2>
            <ul className="mt-5 space-y-3.5 text-[12.5px] text-ink-muted">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-emerald"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
              Contact
            </h2>
            <ul className="mt-5 space-y-3.5 text-[12.5px] text-ink-muted">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald"
                  aria-hidden="true"
                />
                <span>
                  {businessContact.address.line1},{" "}
                  {businessContact.address.city},{" "}
                  {businessContact.address.state}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald"
                  aria-hidden="true"
                />
                <span>{businessContact.hours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${businessContact.email}`}
                  className="break-all transition-colors hover:text-emerald"
                >
                  {businessContact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${businessContact.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-emerald"
                >
                  {businessContact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald"
                  aria-hidden="true"
                />
                <a
                  href={`https://wa.me/${businessContact.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-emerald"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-6 text-[11.5px] text-ink-muted/70 md:flex-row">
          <p>
            &copy; {currentYear} Mr.FardinAlgo. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-emerald"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="transition-colors hover:text-emerald"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
