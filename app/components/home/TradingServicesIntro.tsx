import Link from "next/link"
import {
  ArrowRight,
  BarChart3,
  Code2,
  Layers,
  Plus,
  SlidersHorizontal,
} from "lucide-react"

const solutionCards = [
  {
    icon: BarChart3,
    title: "Build Custom EAs",
    description:
      "Turn your trading strategy into a fully automated Expert Advisor.",
    service: "ea-development",
  },
  {
    icon: Code2,
    title: "Convert & Automate",
    description:
      "Convert TradingView indicators or strategies into MT4/MT5 EAs.",
    service: "pine-conversion",
  },
  {
    icon: SlidersHorizontal,
    title: "Modify & Improve",
    description:
      "Enhance, add features or customise your existing trading bot.",
    service: "ea-modification",
  },
  {
    icon: Layers,
    title: "Develop Indicators",
    description: "Custom indicators for MT4, MT5 and TradingView.",
    service: "indicator-development",
  },
] as const

export default function TradingServicesIntro() {
  return (
    <section
      id="solutions"
      className="relative py-14 lg:py-20"
      aria-labelledby="solutions-heading"
    >
      <div className="container-shell">
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_2.1fr] lg:gap-10">
          <div className="max-w-[460px] lg:pt-1">
            <p className="eyebrow">What we build</p>
            <h2
              id="solutions-heading"
              className="mt-4 text-[2rem] font-bold leading-[1.1] tracking-[-0.04em] text-ink sm:text-[2.35rem] lg:text-[2.5rem]"
            >
              Trading Ideas Deserve{" "}
              <span className="relative inline-block text-emerald">
                Better Technology.
                <span
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 h-[2px] w-24 rounded-full bg-emerald/60"
                />
              </span>
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-ink-muted">
              We turn your trading concepts into reliable automated solutions so
              you can trade with a structured and disciplined approach.
            </p>
            <Link
              href="/services"
              className="group mt-6 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-emerald transition-colors hover:text-[#45F0B7]"
            >
              Explore all services
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {solutionCards.map((card) => (
              <article
                key={card.title}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#102431] to-[#0B1925] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald/30 hover:shadow-[0_20px_55px_rgba(0,0,0,0.38)]"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div
                  aria-hidden="true"
                  className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-emerald/[0.06] blur-2xl transition-opacity duration-300 group-hover:bg-emerald/[0.1]"
                />

                <div className="relative flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald/15 bg-emerald/[0.07] text-emerald transition-colors duration-300 group-hover:border-emerald/30 group-hover:bg-emerald/[0.11]">
                    <card.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <Plus
                    className="h-3.5 w-3.5 text-white/15 transition-colors duration-300 group-hover:text-emerald/40"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="relative mt-5 text-[15px] font-semibold leading-snug text-ink">
                  {card.title}
                </h3>
                <p className="relative mt-2 text-[12.5px] leading-relaxed text-ink-muted">
                  {card.description}
                </p>

                <Link
                  href={`/request-a-quote?service=${card.service}`}
                  className="relative mt-auto inline-flex items-center gap-1.5 pt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald transition-colors hover:text-[#45F0B7]"
                  aria-label={`Enquire about ${card.title}`}
                >
                  Enquire
                  <ArrowRight
                    className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
