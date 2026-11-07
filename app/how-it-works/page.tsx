"use client"

import { motion } from "framer-motion"
import { Code, Terminal, Zap, Shield, ArrowRight, CheckCircle } from "lucide-react"
import SectionHeader from "@/components/ui/SectionHeader"

const steps = [
  {
    step: "1",
    title: "Submit Your Requirements",
    icon: Code,
    desc:
      "Fill out our Request a Quote form with your strategy details, platform preference (MT4 or MT5), and execution rules.",
  },
  {
    step: "2",
    title: "Review & Custom Quote",
    icon: Terminal,
    desc:
      "We review your requirements and provide a detailed quote with timeline, deliverables, and cost estimate.",
  },
  {
    step: "3",
    title: "Development & Testing",
    icon: Zap,
    desc:
      "Our developers code your EA or indicator in MQL4/MQL5, then test and validate it on historical data.",
  },
  {
    step: "4",
    title: "Delivery & Support",
    icon: Shield,
    desc:
      "You receive the source code, compiled files, and setup guide, plus post-delivery support for bug fixes.",
  },
]

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen relative pt-20">
      <section className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            as="h1"
            title="How It Works"
            subtitle="A simple, transparent process from your idea to a working automated trading system"
          />

          <div className="relative grid lg:grid-cols-2 gap-12 items-start">
            <div className="relative lg:pr-8">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative mb-16"
                >
                  {/* Step connector line */}
                  {index < steps.length - 1 && (
                    <div className="absolute -left-10 top-12 h-[calc(100%+40px)] w-px bg-gray-800 lg:block hidden" />
                  )}

                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-electric-cyan text-navy flex items-center justify-center text-xl font-bold shadow-lg shadow-electric-cyan/25 border border-white/20">
                      {step.step}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">{step.title}</h2>
                      <p className="text-gray-400 text-sm leading-relaxed mt-1">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  <step.icon className="w-5 h-5 text-electric-cyan" />
                </motion.div>
              ))}
            </div>

            <div className="lg:pl-8 glass-card">
              <h2 className="text-xl font-bold mb-6">Ready to Start?</h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Begin by submitting your trading strategy details through our
                quote form. We&apos;ll review everything and get back to you with a
                custom proposal within 24 hours.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle className="w-5 h-5 text-neon-green flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-white">No fixed pricing</h3>
                    <p className="text-xs text-gray-400 mt-1">
                      Every strategy is unique — we quote based on complexity.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle className="w-5 h-5 text-neon-green flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-white">Source code included</h3>
                    <p className="text-xs text-gray-400 mt-1">
                      You own the full MQL4/MQL5 source code.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle className="w-5 h-5 text-neon-green flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-white">Post-delivery support</h3>
                    <p className="text-xs text-gray-400 mt-1">
                      Support included with every package.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <a
                  href="/request-a-quote"
                  className="w-full py-4 rounded-lg bg-electric-cyan text-navy font-semibold text-center hover:bg-electric-cyan/90 transition-colors shadow-lg shadow-electric-cyan/25"
                >
                  Request a Quote <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
