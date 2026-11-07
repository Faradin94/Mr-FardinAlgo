import {
  FileCode2,
  Headphones,
  ShieldCheck,
  Target,
} from "lucide-react"

const standards = [
  {
    icon: Target,
    title: "Strategy-First Development",
    description:
      "Every build starts from your trading rules, not a template or a pre-packaged system.",
  },
  {
    icon: FileCode2,
    title: "Clean, Maintainable Code",
    description:
      "Readable source code you can own, review, and extend as your requirements evolve.",
  },
  {
    icon: ShieldCheck,
    title: "Structured Testing",
    description:
      "Validation and checks before delivery, with clear documentation of what was tested.",
  },
  {
    icon: Headphones,
    title: "Post-Delivery Support",
    description:
      "Technical assistance for the support period agreed in your project quotation.",
  },
]

export default function WhyChooseUsSection() {
  return (
    <section
      className="relative border-y border-white/[0.06] bg-[#081722] py-16 lg:py-24"
      aria-labelledby="standards-heading"
    >
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
          <div>
            <p className="eyebrow">Why Mr.FardinAlgo</p>
            <h2
              id="standards-heading"
              className="mt-4 text-[2rem] font-bold leading-[1.1] tracking-[-0.04em] text-ink sm:text-[2.35rem] lg:text-[2.5rem]"
            >
              A Transparent, Engineering-Led Approach.
            </h2>
            <p className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-ink-muted">
              We focus on the details that matter after delivery: readable code,
              predictable behaviour, and clear communication throughout the
              project.
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#030A0F] shadow-[0_24px_60px_rgba(0,0,0,0.3)]">
              <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-[#F05B6A]/70" />
                <span className="h-2 w-2 rounded-full bg-[#F4C95D]/70" />
                <span className="h-2 w-2 rounded-full bg-emerald/70" />
                <span className="ml-2 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-muted/60">
                  strategy.mq5
                </span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[10.5px] leading-[1.9] text-ink-muted sm:text-[11.5px]">
                <code>
                  <span className="text-cyan">input double</span>{" "}
                  RiskPercent = <span className="text-emerald">1.0</span>;{"\n"}
                  <span className="text-cyan">input int</span>{" "}
                  MaxSpreadPoints = <span className="text-emerald">20</span>;
                  {"\n\n"}
                  <span className="text-ink-muted/50">
                    {"// Entry logic follows your rules"}
                  </span>
                  {"\n"}
                  <span className="text-[#C792EA]">if</span> (signalValid &amp;&amp;
                  spreadOk){"\n"}
                  {"    "}ExecuteTrade();
                </code>
              </pre>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {standards.map((standard) => (
              <div
                key={standard.title}
                className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 transition-all duration-300 hover:border-emerald/20 hover:bg-white/[0.035]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald/15 bg-emerald/[0.06] text-emerald transition-colors duration-300 group-hover:border-emerald/30 group-hover:bg-emerald/[0.1]">
                  <standard.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[14px] font-semibold leading-snug text-ink">
                  {standard.title}
                </h3>
                <p className="mt-2 text-[12px] leading-relaxed text-ink-muted">
                  {standard.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
