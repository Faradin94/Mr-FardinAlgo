import Link from "next/link"
import {
  ArrowRight,
  Code2,
  MessageSquareText,
  PackageCheck,
  TestTube2,
} from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Share Your Strategy",
    description: "Explain your trading idea, indicator or EA requirements.",
    icon: MessageSquareText,
  },
  {
    number: "02",
    title: "Development",
    description:
      "We translate your trading logic into a technical solution.",
    icon: Code2,
  },
  {
    number: "03",
    title: "Testing",
    description:
      "Review and test the developed solution to ensure it works as expected.",
    icon: TestTube2,
  },
  {
    number: "04",
    title: "Delivery",
    description:
      "Receive your completed trading automation project, ready to use.",
    icon: PackageCheck,
  },
]

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative py-16 lg:py-24"
      aria-labelledby="how-heading"
    >
      <div className="container-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">How it works</p>
            <h2
              id="how-heading"
              className="mt-4 text-[2rem] font-bold leading-[1.1] tracking-[-0.04em] text-ink sm:text-[2.35rem] lg:text-[2.5rem]"
            >
              A Clear Path From Strategy to Delivery.
            </h2>
            <p className="mt-4 max-w-[620px] text-[15px] leading-relaxed text-ink-muted">
              A simple and transparent process from idea to a fully automated
              trading solution.
            </p>
          </div>

          <Link
            href="/how-it-works"
            className="group inline-flex w-fit items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-emerald transition-colors hover:text-[#45F0B7]"
          >
            See the full process
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-gradient-to-r from-emerald/10 via-emerald/35 to-emerald/10 lg:block"
          />

          {steps.map((step) => (
            <div key={step.number} className="relative">
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-emerald/20 bg-[#0B1925] text-emerald shadow-[0_0_24px_rgba(32,230,160,0.08)]">
                <step.icon className="h-5 w-5" aria-hidden="true" />
              </div>

              <div className="mt-5 rounded-2xl border border-white/[0.06] bg-[#0B1925]/60 p-5 transition-colors duration-300 hover:border-emerald/20 hover:bg-[#0B1925]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald">
                  Step {step.number}
                </span>
                <h3 className="mt-2 text-[15px] font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
