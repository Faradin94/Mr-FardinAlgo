import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import PlatformGlyph, {
  type PlatformKind,
} from "@/components/home/PlatformGlyph"

const platforms: Array<{
  kind: PlatformKind
  name: string
  short: string
  description: string
  tags: string[]
  quoteService: string
}> = [
  {
    kind: "mt4",
    name: "MetaTrader 4",
    short: "MT4",
    description:
      "Custom Expert Advisors and indicators built specifically for MT4 with MQL4, from entry and exit logic to risk controls.",
    tags: ["MQL4", "Expert Advisors", "Indicators"],
    quoteService: "ea-development",
  },
  {
    kind: "mt5",
    name: "MetaTrader 5",
    short: "MT5",
    description:
      "Next-generation EAs and indicators for MT5 with MQL5, multi-currency support, and multi-timeframe logic.",
    tags: ["MQL5", "Expert Advisors", "Multi-timeframe"],
    quoteService: "ea-development",
  },
  {
    kind: "tradingview",
    name: "TradingView",
    short: "Pine Script",
    description:
      "Custom Pine Script indicators and strategies, or conversion of TradingView logic to MQL4/MQL5 for automated execution.",
    tags: ["Pine Script", "Indicators", "Conversion"],
    quoteService: "indicator-development",
  },
]

export default function PlatformsSection() {
  return (
    <section
      className="relative py-16 lg:py-24"
      aria-labelledby="platforms-heading"
    >
      <div className="container-shell">
        <div className="max-w-2xl">
          <p className="eyebrow">Platforms we support</p>
          <h2
            id="platforms-heading"
            className="mt-4 text-[2rem] font-bold leading-[1.1] tracking-[-0.04em] text-ink sm:text-[2.35rem] lg:text-[2.5rem]"
          >
            Built for the Platforms You Trade With.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
            Focused development across MetaTrader 4, MetaTrader 5, and
            TradingView.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {platforms.map((platform) => (
            <article
              key={platform.kind}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#102431]/90 to-[#0B1925]/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald/25 hover:shadow-[0_20px_55px_rgba(0,0,0,0.35)]"
            >
              <div
                aria-hidden="true"
                className="dot-texture pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-[0.08]"
              />

              <div className="flex items-start justify-between gap-3">
                <PlatformGlyph kind={platform.kind} />
                <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  {platform.short}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold text-ink">
                {platform.name}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">
                {platform.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {platform.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[9.5px] font-medium text-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={`/request-a-quote?service=${platform.quoteService}`}
                className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[10px] font-semibold uppercase tracking-[0.15em] text-emerald transition-colors hover:text-[#45F0B7]"
                aria-label={`Request a quote for ${platform.name} development`}
              >
                Discuss your project
                <ArrowUpRight
                  className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
