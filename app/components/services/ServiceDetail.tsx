"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle } from "lucide-react"
import { ServiceDetail } from "@/types"

interface ServiceDetailPageProps {
  service: ServiceDetail
}

export default function ServiceDetailPage({
  service,
}: ServiceDetailPageProps) {
  return (
    <main className="min-h-screen relative pt-20">
      {/* Page Header */}
      <section className="relative py-16 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/40 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 rounded-full bg-electric-cyan/10 text-electric-cyan text-xs font-medium border border-electric-cyan/20">
              {service.category.toUpperCase()}
            </span>
            <span className="text-xs text-gray-500">
              {service.platforms.join(" • ")}
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            {service.title}
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            {service.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/request-a-quote"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-electric-cyan text-navy font-semibold hover:bg-electric-cyan/90 transition-colors shadow-lg shadow-electric-cyan/25"
            >
              Request a Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* What the Service Includes */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl font-bold mb-6">
                <span className="text-electric-cyan">What</span> the Service
                Includes
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                {service.description}
              </p>
              <div className="space-y-4">
                {service.features.map((feature) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-neon-green flex-shrink-0 mt-0.5" />
                    <p className="text-gray-300 leading-relaxed">{feature}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="glass-card">
              <h3 className="text-lg font-bold mb-6 text-center">Get Started</h3>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">
                    Step 1
                  </p>
                  <p className="text-sm text-gray-300">
                    Submit your requirements via our quote form
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">
                    Step 2
                  </p>
                  <p className="text-sm text-gray-300">
                    We review and provide a custom quote with timeline
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">
                    Step 3
                  </p>
                  <p className="text-sm text-gray-300">
                    Development, testing & delivery with source code
                  </p>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-white/10">
                <Link
                  href="/request-a-quote"
                  className="w-full py-3 rounded-lg bg-electric-cyan text-navy font-semibold text-center hover:bg-electric-cyan/90 transition-colors shadow-lg shadow-electric-cyan/25"
                >
                  Request a Custom Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How the Development Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0a0e20] via-[#0f1428] to-[#0a0e20]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-12 text-center">
            How <span className="text-electric-cyan">Development Works</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Requirement Analysis",
                desc:
                  "We review your strategy, rules, and preferred platform (MT4, MT5, or TradingView).",
              },
              {
                step: "2",
                title: "Development & Coding",
                desc:
                  "Our developers write clean, modular MQL4/MQL5 code implementing your exact logic.",
              },
              {
                step: "3",
                title: "Testing & Backtesting",
                desc:
                  "We test the EA/indicator on historical data and validate execution logic.",
              },
              {
                step: "4",
                title: "Delivery & Support",
                desc:
                  "You receive source code, compiled files, and a setup guide with post-delivery support.",
              },
            ].map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-[#111827] border border-gray-800 hover:border-electric-cyan/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-electric-cyan text-navy flex items-center justify-center text-lg font-bold mb-4 mx-auto">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold mb-2 text-center">{step.title}</h3>
                <p className="text-gray-400 text-sm text-center leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Requirements */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-10 text-center">
            Information <span className="text-electric-cyan">You Need to Provide</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-lg font-bold">Platform & Strategy</h3>
              <ul className="space-y-3 text-gray-400 text-sm list-disc pl-6">
                <li>MT4 or MT5 platform preference</li>
                <li>Trading instrument(s) (forex, crypto, indices, etc.)</li>
                <li>Preferred timeframe(s)</li>
                <li>Detailed strategy description</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold">Execution Rules</h3>
              <ul className="space-y-3 text-gray-400 text-sm list-disc pl-6">
                <li>Entry conditions and signals</li>
                <li>Exit conditions and profit targets</li>
                <li>Stop loss and take profit levels</li>
                <li>Lot sizing and risk management rules</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold">Additional Details</h3>
              <ul className="space-y-3 text-gray-400 text-sm list-disc pl-6">
                <li>Trailing stop requirements</li>
                <li>Indicators to be used</li>
                <li>Any additional requirements</li>
                <li>Expected timeline and budget</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Expected Deliverables */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0a0e20] via-[#0f1428] to-[#0a0e20]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-10 text-center">
            Expected <span className="text-electric-cyan">Deliverables</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "MQL4/MQL5 source code (.mq4 / .mq5)",
              "Compiled executable (.ex4 / .ex5)",
              "Installation & setup guide",
              "Parameter documentation",
              "Post-delivery support",
            ].map((deliverable, index) => (
              <motion.div
                key={deliverable}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="p-6 rounded-2xl bg-[#111827] border border-gray-800 text-center"
              >
                <CheckCircle className="w-6 h-6 text-neon-green mx-auto mb-3" />
                <p className="text-gray-300 text-sm">{deliverable}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
