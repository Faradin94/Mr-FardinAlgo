"use client"

import { motion } from "framer-motion"
import { Zap, RefreshCw, Clock, Layout } from "lucide-react"

const slogans = [
  {
    text: "Your Strategy. Our Technology. Automated Trading.",
    icon: Zap,
    accent: "text-emerald",
  },
  {
    text: "Trade Your Strategy. Automate the Execution.",
    icon: Layout,
    accent: "text-emerald",
  },
  {
    text: "Let Technology Handle the Repetition.",
    icon: RefreshCw,
    accent: "text-cyan",
  },
  {
    text: "Your Trading Journey, Powered by Automation.",
    icon: Clock,
    accent: "text-emerald",
  },
]

export default function TradingSlogans() {
  return (
    <section
      id="trading-slogans"
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-surface"
      aria-labelledby="slogans-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 id="slogans-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink mb-4 text-balance">
            Trading Principles Built on Automation
          </h2>
          <p className="text-lg text-ink-muted max-w-2xl mx-auto">
            Original trading slogans that capture our philosophy — strategy
            first, automation second, always under your control.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {slogans.map((slogan, index) => (
            <motion.div
              key={slogan.text}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
              className="p-8 rounded-2xl border border-border bg-card hover:border-emerald/40 transition-colors duration-500"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-5">
                  <slogan.icon className="w-5 h-5" />
                </div>
                <p className={`text-sm font-medium leading-tight text-ink ${slogan.accent}`}>
                  {slogan.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
