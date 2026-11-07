"use client"

import { motion } from "framer-motion"
import { Code } from "lucide-react"

export default function ServicesSection() {
  return (
    <section className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Our <span className="text-electric-cyan">Services</span>
          </h2>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Comprehensive trading software solutions tailored to your exact requirements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "MT4/MT5 Expert Advisors",
              description: "Custom EA development for MetaTrader 4 and 5 platforms with full strategy implementation."
            },
            {
              title: "Pine Script to MQL Conversion",
              description: "Seamless conversion of TradingView Pine Script strategies to MQL4/MQL5 for live trading."
            },
            {
              title: "Custom Indicators",
              description: "Professional custom indicator development with advanced visualizations and alerts."
            },
            {
              title: "EA Debugging & Optimisation",
              description: "Expert debugging, modification, and performance optimisation of existing Expert Advisors."
            },
            {
              title: "Strategy Automation",
              description: "Complete trading strategy automation from concept to deployment with risk management."
            },
            {
              title: "Backtesting & Reporting",
              description: "Comprehensive backtesting with detailed technical reports and performance analytics."
            }
          ].map((service: { title: string; description: string }, index: number) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative p-6 rounded-2xl bg-gradient-to-br from-[#111827] to-[#0f1428] border border-gray-800 hover:border-electric-cyan/50 hover:shadow-[0_0_30px_rgba(0,255,239,0.1)] transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-electric-cyan/5 via-transparent to-neon-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-electric-cyan/10 flex items-center justify-center text-electric-cyan group-hover:bg-electric-cyan/20 group-hover:text-electric-cyan transition-colors">
                  <Code className="w-6 h-6" />
                </div>
                <h3 className="mt-4 text-xl font-bold">{service.title}</h3>
                <p className="mt-2 text-gray-400 leading-relaxed">{service.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
