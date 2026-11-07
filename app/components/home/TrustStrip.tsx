import { Headphones, Settings2, ShieldCheck, Zap } from "lucide-react"

const trustItems = [
  {
    icon: Settings2,
    title: "Custom Development",
    description: "Built around your trading rules.",
  },
  {
    icon: Zap,
    title: "Reliable & Optimised",
    description: "Clean, efficient and maintainable code.",
  },
  {
    icon: ShieldCheck,
    title: "Structured Testing",
    description: "Thorough testing before delivery.",
  },
  {
    icon: Headphones,
    title: "Ongoing Support",
    description: "Technical assistance and troubleshooting.",
  },
]

export default function TrustStrip() {
  return (
    <section aria-label="Development standards" className="relative z-20 pb-2">
      <div className="container-shell">
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] shadow-[0_24px_70px_rgba(0,0,0,0.38)] backdrop-blur-xl">
          <div className="grid grid-cols-1 gap-px sm:grid-cols-2 xl:grid-cols-4">
            {trustItems.map((item) => (
              <div
                key={item.title}
                className="group flex items-center gap-3.5 bg-[#0B1925]/95 px-5 py-[18px] transition-colors duration-300 hover:bg-[#0E202D]/95 sm:px-6 sm:py-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald/15 bg-emerald/[0.06] text-emerald transition-colors duration-300 group-hover:border-emerald/30 group-hover:bg-emerald/[0.1]">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-[11px] font-semibold uppercase leading-tight tracking-[0.14em] text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-[12px] leading-snug text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
