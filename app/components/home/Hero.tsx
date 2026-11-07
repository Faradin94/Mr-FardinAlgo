import Link from "next/link"
import {
  ArrowRight,
  CandlestickChart,
  Code2,
  Compass,
  Layers,
  LineChart,
  Rocket,
} from "lucide-react"
import RobotHeroVisual from "@/components/home/RobotHeroVisual"

const capabilities = [
  {
    label: "MT4 & MT5 Development",
    icon: CandlestickChart,
    accent: "text-emerald",
  },
  {
    label: "TradingView Solutions",
    icon: LineChart,
    accent: "text-cyan",
  },
  {
    label: "Pine Script Development",
    icon: Code2,
    accent: "text-emerald",
  },
  {
    label: "Custom Trading Automation",
    icon: Layers,
    accent: "text-cyan",
  },
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pb-6 pt-28 lg:pb-10 lg:pt-32"
      aria-labelledby="hero-heading"
    >
      <HeroBackground />

      <div className="container-shell relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-4 xl:gap-8">
          {/* Left: message and conversion actions */}
          <div className="max-w-[660px] text-center lg:text-left">
            <div className="animate-rise inline-flex items-center gap-2 rounded-full border border-emerald/25 bg-emerald/[0.06] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-emerald shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:text-[11px]">
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              Custom Trading Software Development
            </div>

            <h1
              id="hero-heading"
              className="animate-rise mt-6 text-[2.25rem] font-bold leading-[1.06] tracking-[-0.045em] text-ink [animation-delay:80ms] sm:text-[3rem] lg:text-[3.05rem] xl:text-[3.3rem]"
            >
              <span className="block">Your Trading Strategy.</span>
              <span className="block text-emerald">
                Engineered Into Software.
              </span>
            </h1>

            <p className="animate-rise mx-auto mt-6 max-w-[560px] text-[15px] leading-relaxed text-ink-muted [animation-delay:160ms] sm:text-base lg:mx-0 lg:text-[17px]">
              We develop custom MT4 and MT5 Expert Advisors, TradingView
              indicators, and Pine Script solutions built around your trading
              rules.
            </p>

            <div className="animate-rise mt-8 flex flex-col items-stretch gap-3 [animation-delay:240ms] sm:flex-row sm:items-center sm:justify-center lg:justify-start">
              <Link
                href="/request-a-quote"
                className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-emerald px-6 py-3.5 text-[15px] font-semibold text-[#04120C] shadow-[0_0_30px_rgba(32,230,160,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#45F0B7] hover:shadow-[0_0_38px_rgba(32,230,160,0.32)] sm:w-auto"
              >
                <Rocket
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                Request a Quote
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/services"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-[15px] font-semibold text-ink backdrop-blur-sm transition-colors duration-300 hover:border-emerald/35 hover:bg-emerald/[0.05] hover:text-emerald sm:w-auto"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore Our Services
              </Link>
            </div>

            <div className="animate-rise mt-9 grid grid-cols-2 gap-x-4 gap-y-3 [animation-delay:320ms] sm:flex sm:flex-wrap sm:gap-x-5">
              {capabilities.map((capability) => (
                <div
                  key={capability.label}
                  className="flex items-center gap-2.5 text-left"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03]">
                    <capability.icon
                      className={`h-4 w-4 ${capability.accent}`}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[11.5px] font-medium leading-[1.25] text-ink-muted">
                    {capability.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: product-grade robot visual */}
          <div className="animate-fade relative [animation-delay:180ms]">
            <RobotHeroVisual />
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#06111B]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_72%_62%_at_70%_38%,rgba(32,230,160,0.075),transparent_66%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_52%_50%_at_100%_72%,rgba(36,206,219,0.05),transparent_62%)]" />
      <div className="hero-grid absolute inset-0" />

      <svg
        className="absolute -bottom-24 right-[-8%] w-[72%] max-w-[980px] opacity-[0.14]"
        viewBox="0 0 900 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="mfa-dot-wave"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1.5" cy="1.5" r="1.1" fill="#20E6A0" />
          </pattern>
          <linearGradient id="mfa-dot-fade" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <mask id="mfa-dot-mask" maskUnits="userSpaceOnUse">
            <rect width="900" height="320" fill="url(#mfa-dot-fade)" />
          </mask>
        </defs>
        <path
          d="M0 238 C170 128 330 286 470 188 C610 90 730 190 900 62 L900 320 L0 320 Z"
          fill="url(#mfa-dot-wave)"
          mask="url(#mfa-dot-mask)"
        />
      </svg>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy to-transparent" />
    </div>
  )
}
