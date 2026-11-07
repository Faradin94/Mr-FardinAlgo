import Link from "next/link"
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react"
import { businessContact } from "@/lib/config"

const whatsappHref = `https://wa.me/${businessContact.whatsapp.replace(/\D/g, "")}`

export default function CTASection() {
  return (
    <section
      id="contact"
      className="relative py-16 lg:py-24"
      aria-labelledby="cta-heading"
    >
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-3xl border border-emerald/20 bg-[#0B1925] px-6 py-10 shadow-[0_30px_90px_rgba(0,0,0,0.35)] sm:px-8 lg:px-12 lg:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="absolute -left-24 -top-32 h-[360px] w-[360px] rounded-full bg-emerald/[0.09] blur-[100px]" />
            <div className="absolute -bottom-40 right-0 h-[340px] w-[420px] rounded-full bg-cyan/[0.05] blur-[110px]" />
            <div className="dot-texture absolute inset-0 opacity-[0.045]" />
          </div>

          <div className="relative grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
            <div>
              <p className="eyebrow">Start a project</p>
              <h2
                id="cta-heading"
                className="mt-4 text-[2rem] font-bold leading-[1.08] tracking-[-0.04em] text-ink sm:text-[2.5rem] lg:text-[2.8rem]"
              >
                Have a Trading Strategy in Mind?
              </h2>
              <p className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-ink-muted">
                Tell us what you trade, the rules you use, and the platform you
                need. We will review your requirements and respond with a clear
                scope, timeline, and quotation.
              </p>

              <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/request-a-quote"
                  className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-emerald px-6 py-3.5 text-[14px] font-semibold text-[#04120C] shadow-[0_0_30px_rgba(32,230,160,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#45F0B7]"
                >
                  Request a Quote
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-[14px] font-semibold text-ink transition-colors duration-300 hover:border-emerald/35 hover:bg-emerald/[0.05] hover:text-emerald"
                >
                  Contact Us
                </Link>
              </div>

              <p className="mt-6 flex items-start gap-2 text-[11.5px] leading-relaxed text-ink-muted/70">
                <ShieldCheck
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald/70"
                  aria-hidden="true"
                />
                Trading involves risk. We develop software around your rules and
                do not guarantee trading results.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#06111B]/75 p-5 backdrop-blur-sm sm:p-6">
              <h3 className="text-sm font-semibold text-ink">
                Talk to us directly
              </h3>
              <p className="mt-1 text-[11.5px] text-ink-muted">
                Prefer a direct conversation? Use any of the channels below.
              </p>

              <div className="mt-5 space-y-2.5">
                <a
                  href={`mailto:${businessContact.email}`}
                  className="group flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3 transition-colors hover:border-emerald/25 hover:bg-emerald/[0.04]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald/[0.08] text-emerald">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink-muted/70">
                      Email
                    </span>
                    <span className="block truncate text-[12.5px] font-medium text-ink group-hover:text-emerald">
                      {businessContact.email}
                    </span>
                  </span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3 transition-colors hover:border-emerald/25 hover:bg-emerald/[0.04]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald/[0.08] text-emerald">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink-muted/70">
                      WhatsApp
                    </span>
                    <span className="block truncate text-[12.5px] font-medium text-ink group-hover:text-emerald">
                      {businessContact.whatsapp}
                    </span>
                  </span>
                </a>

                <a
                  href={`tel:${businessContact.phone.replace(/\s/g, "")}`}
                  className="group flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3 transition-colors hover:border-emerald/25 hover:bg-emerald/[0.04]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald/[0.08] text-emerald">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink-muted/70">
                      Phone
                    </span>
                    <span className="block truncate text-[12.5px] font-medium text-ink group-hover:text-emerald">
                      {businessContact.phone}
                    </span>
                  </span>
                </a>
              </div>

              <div className="mt-5 space-y-2 border-t border-white/[0.06] pt-4 text-[11px] text-ink-muted">
                <p className="flex items-start gap-2">
                  <Clock
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald/70"
                    aria-hidden="true"
                  />
                  {businessContact.hours}
                </p>
                <p className="flex items-start gap-2">
                  <MapPin
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald/70"
                    aria-hidden="true"
                  />
                  {businessContact.address.line1}, {businessContact.address.city},{" "}
                  {businessContact.address.state}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
