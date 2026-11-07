"use client"

import { motion } from "framer-motion"
import { Code, Shield, Globe, Zap } from "lucide-react"
import SectionHeader from "@/components/ui/SectionHeader"
import { siteConfig } from "@/lib/config"

export default function AboutPage() {
  return (
    <main className="min-h-screen relative pt-20">
      <section className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            as="h1"
            title="About Mr.FardinAlgo"
            subtitle={siteConfig.tagline}
          />

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative rounded-3xl overflow-hidden border border-gray-800 bg-gradient-to-br from-[#111827] to-[#0f1428] aspect-video"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,229,255,0.22),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(57,255,20,0.16),transparent_45%)]" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-electric-cyan/20 flex items-center justify-center text-electric-cyan border border-electric-cyan/30 backdrop-blur-sm animate-pulse">
                    <Code className="w-8 h-8" />
                  </div>
                </div>
              </motion.div>
              <div className="mt-8 flex items-center gap-4 text-gray-400 text-sm">
                <Code className="w-5 h-5 text-electric-cyan" />
                <p>Custom trading software built with precision and care</p>
              </div>
            </div>

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <h2 className="text-2xl font-bold mb-4">
                  Custom Trading Software for Traders Worldwide
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  Mr.FardinAlgo is a specialist in custom trading software
                  development. We help traders in India and worldwide automate
                  their strategies with professional MT4 and MT5 Expert
                  Advisors, custom indicators, and Pine Script conversions.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  We believe in clean code, transparent pricing, and honest
                  communication. Every project includes full source code
                  delivery and post-delivery support.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: Shield, label: "Secure Development", value: "Industry-standard" },
                  { icon: Globe, label: "Global Clients", value: "India & Worldwide" },
                  { icon: Zap, label: "Fast Delivery", value: "Optimized Process" },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-5 rounded-2xl bg-[#111827] border border-gray-800"
                  >
                    <div className="w-10 h-10 rounded-xl bg-electric-cyan/10 flex items-center justify-center text-electric-cyan mb-3">
                      <stat.icon className="w-5 h-5" />
                    </div>
                    <p className="text-gray-400 text-sm font-mono">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-20 border-t border-gray-800 pt-12">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Our <span className="text-electric-cyan">Commitment</span>
            </h2>
            <div className="grid md:grid-cols-4 gap-8 text-center">
              {[
                {
                  title: "No Profit Guarantees",
                  desc: "We build software, we do not promise trading results.",
                },
                {
                  title: "Full Source Code",
                  desc: "You own every line of MQL4/MQL5 code we deliver.",
                },
                {
                  title: "Transparent Pricing",
                  desc: "Custom quotes based on complexity, no hidden fees.",
                },
                {
                  title: "Post-Delivery Support",
                  desc: "Bug fixes and support after every delivery.",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-[#111827] border border-gray-800"
                >
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
