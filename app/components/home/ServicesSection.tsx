import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Bug,
  Code2,
  LineChart,
  Repeat2,
  Terminal,
  Wrench,
} from "lucide-react"
import { PRICING_DISCLAIMER, pricingServices } from "@/lib/config"

const serviceIcons: Record<string, React.ElementType> = {
  "mt4-ea-development": Code2,
  "mt5-ea-development": Terminal,
  "tradingview-indicator": LineChart,
  "pine-script-strategy": BarChart3,
  "indicator-to-ea-conversion": Repeat2,
  "ea-modification": Wrench,
  "ea-bug-fixing": Bug,
  "custom-trading-automation": Bot,
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative border-y border-white/[0.06] bg-[#07151F] py-16 lg:py-24"
      aria-labelledby="services-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/3 h-[360px] w-[620px] rounded-full bg-emerald/[0.04] blur-[120px]" />
      </div>

      <div className="container-shell relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Full service menu</p>
            <h2
              id="services-heading"
              className="mt-4 text-[2rem] font-bold leading-[1.1] tracking-[-0.04em] text-ink sm:text-[2.35rem] lg:text-[2.5rem]"
            >
              Our Trading Automation Services
            </h2>
            <p className="mt-4 max-w-[620px] text-[15px] leading-relaxed text-ink-muted">
              End-to-end development for traders, investors and trading
              businesses. All prices listed in USD.
            </p>
          </div>

          <Link
            href="/pricing"
            className="group inline-flex w-fit items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-emerald/30 hover:text-emerald"
          >
            View pricing
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {pricingServices.map((service) => {
            const Icon = serviceIcons[service.id] ?? Code2
            return (
              <article
                key={service.id}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#102431]/75 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald/30 hover:bg-[#102431] hover:shadow-[0_20px_55px_rgba(0,0,0,0.38)]"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald/15 bg-emerald/[0.07] text-emerald transition-colors duration-300 group-hover:border-emerald/30 group-hover:bg-emerald/[0.11]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-emerald/15 bg-emerald/[0.06] px-2.5 py-1 text-[10px] font-semibold text-emerald">
                    From ${service.startingPrice} USD
                  </span>
                </div>

                <h3 className="mt-4 text-[15px] font-semibold leading-snug text-ink">
                  {service.name}
                </h3>
                <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-ink-muted">
                  {service.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {service.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.08em] text-ink-muted"
                    >
                      {platform}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/request-a-quote?service=${service.projectType}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[10px] font-semibold uppercase tracking-[0.15em] text-emerald transition-colors hover:text-[#45F0B7]"
                  aria-label={`Request a quote for ${service.name}`}
                >
                  Request a Quote
                  <ArrowRight
                    className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            )
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 md:p-8">
          <p className="text-center text-[13px] italic leading-relaxed text-ink-muted">
            {PRICING_DISCLAIMER}
          </p>
          <p className="mt-3 text-center text-[11.5px] leading-relaxed text-ink-muted/70">
            Submitting a quote request does not confirm the final price. We
            review your requirements first and send a detailed quotation.
          </p>
        </div>
      </div>
    </section>
  )
}
