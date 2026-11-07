"use client"

import { motion } from "framer-motion"
import { Bot, ShieldCheck, Clock } from "lucide-react"
import { useReducedMotion } from "framer-motion"

const stats = [
  {
    icon: Bot,
    label: "Rule-based execution",
    value: "Your strategy",
    desc: "Follows the exact entry and exit rules you define.",
  },
  {
    icon: ShieldCheck,
    label: "Consistent discipline",
    value: "No emotion",
    desc: "Removes impulsive decisions from trade execution.",
  },
  {
    icon: Clock,
    label: "Market-hours operation",
    value: "Session-based",
    desc: "Runs during your chosen trading sessions and timeframes.",
  },
]

export default function TradingRobotSection() {
  const isReducedMotion = useReducedMotion() ?? false

  return (
    <section
      id="robot-partner"
      className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8"
      aria-labelledby="robot-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: Robot visual */}
          <div className="order-2 lg:order-1 relative flex justify-center">
            <RobotIllustration isReducedMotion={isReducedMotion} />
          </div>

          {/* Right: Content */}
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
              className="mb-10"
            >
              <h2 id="robot-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink mb-6 text-balance">
                Meet Your Trading Automation Partner.
              </h2>
              <p className="text-lg text-ink-muted leading-relaxed max-w-[480px] mx-auto lg:mx-0">
                Your robot doesn&apos;t replace your trading knowledge. It helps
                execute your predefined trading rules automatically, accurately
                and consistently — always under your control.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-5"
            >
              {stats.map((s, i) => (
                <RobotStat key={s.label} {...s} index={i} />
              ))}
            </motion.div>
          </div>
        </div>

        <div className="mt-16">
          <div className="section-divider" />
        </div>
      </div>
    </section>
  )
}

function RobotStat({
  icon: IconComponent,
  label,
  value,
  desc,
  index,
}: {
  icon: any
  label: string
  value: string
  desc: string
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
      className="p-6 rounded-2xl border border-border bg-surface flex flex-col items-center text-center"
    >
      <div className="w-12 h-12 rounded-xl bg-emerald/10 flex items-center justify-center text-emerald mb-5">
        <IconComponent className="w-6 h-6" />
      </div>
      <div className="text-xl font-bold text-ink">{value}</div>
      <div className="mt-2 text-xs font-medium text-ink-muted uppercase tracking-wider">
        {label}
      </div>
      <p className="mt-3 text-sm text-ink-muted leading-relaxed">{desc}</p>
    </motion.div>
  )
}

function RobotIllustration({ isReducedMotion }: { isReducedMotion: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      whileHover={isReducedMotion ? {} : { scale: 1.01 }}
      className="relative w-full max-w-[420px] mx-auto"
    >
      <svg
        className="w-full h-auto drop-shadow-[0_0_25px_rgba(33,201,151,0.12)]"
        viewBox="0 0 460 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Premium trading automation robot illustration"
        role="img"
      >
        <defs>
          <linearGradient id="metal2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="40%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
          <linearGradient id="visor2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#21C997" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>
          <filter id="glow2" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <rect x="160" y="45" width="140" height="95" rx="22" fill="url(#metal2)" stroke="#94a3b8" strokeWidth="1.5" />
        <rect x="174" y="68" width="112" height="30" rx="7" fill="url(#visor2)" filter="url(#glow2)" />
        <rect x="186" y="78" width="10" height="12" fill="#0b0f1a" rx="2" />
        <rect x="264" y="78" width="10" height="12" fill="#0b0f1a" rx="2" />
        <rect x="174" y="68" width="112" height="30" rx="7" fill="none" stroke="#0f766e" strokeWidth="1" opacity="0.5" />
        <rect x="218" y="138" width="24" height="20" fill="#cbd5e1" rx="4" />
        <rect x="155" y="158" width="150" height="115" rx="14" fill="url(#metal2)" stroke="#94a3b8" strokeWidth="1.5" />
        <rect x="192" y="190" width="76" height="36" rx="6" fill="#0b1120" />
        <text x="230" y="212" fontFamily="monospace" fontSize="10" fontWeight="bold" fill="#21C997" textAnchor="middle" letterSpacing="1">MFA</text>
        <text x="230" y="223" fontFamily="monospace" fontSize="10" fontWeight="bold" fill="#cbd5e1" textAnchor="middle" letterSpacing="0.5">ALGO</text>
        <path d="M192 226 L230 226 M230 226 L268 226" stroke="#94a3b8" strokeWidth="1" opacity="0.5" />
        <path d="M155 185 Q130 210 120 250" stroke="#cbd5e1" strokeWidth="12" fill="none" strokeLinecap="round" />
        <path d="M120 250 Q115 270 112 285" stroke="#cbd5e1" strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M305 185 Q330 210 340 250" stroke="#cbd5e1" strokeWidth="12" fill="none" strokeLinecap="round" />
        <path d="M340 250 Q345 270 348 285" stroke="#cbd5e1" strokeWidth="9" fill="none" strokeLinecap="round" />
        <rect x="102" y="277" width="20" height="15" rx="4" fill="#94a3b8" />
        <rect x="338" y="277" width="20" height="15" rx="4" fill="#94a3b8" />
        <g opacity="0.5">
          <circle cx="75" cy="110" r="3" fill="#21C997" />
          <circle cx="95" cy="85" r="2.5" fill="#35CDE0" />
          <circle cx="385" cy="100" r="3" fill="#35CDE0" />
          <circle cx="405" cy="145" r="2.5" fill="#21C997" />
        </g>
      </svg>
    </motion.div>
  )
}
