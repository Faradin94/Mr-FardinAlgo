"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle } from "lucide-react"
import SectionHeader from "@/components/ui/SectionHeader"
import { pricingPackages } from "@/lib/config"

export default function PricingPage() {
  return (
    <main className="min-h-screen relative pt-20">
      <section className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            as="h1"
            title="Simple, Transparent Pricing"
            subtitle={
              <>
                All packages include source code delivery and post-delivery
                support. Exact pricing is custom-quoted based on your strategy
                complexity.
              </>
            }
          />

          <p className="text-center text-gray-400 text-sm mb-12 max-w-xl mx-auto">
            We do not publish fixed prices because every trading strategy is
            unique. Each project receives a custom quote after reviewing your
            requirements.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPackages.map((pkg: typeof pricingPackages[number]) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: pricingPackages.indexOf(pkg) * 0.1 }}
                className={`relative rounded-3xl p-8 md:p-10 border border-gray-800 bg-gradient-to-br from-[#111827] to-[#0f1428] transition-all duration-500 hover:border-electric-cyan/50 ${
                  pkg.popular
                    ? "border-electric-cyan/50 shadow-[0_0_40px_rgba(0,255,239,0.15)] scale-105"
                    : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-electric-cyan text-navy text-xs font-bold">
                    Most Popular
                  </div>
                )}
                <div className="flex flex-col">
                  <h2 className="text-2xl font-bold mb-2">{pkg.name}</h2>
                  <p className="text-electric-cyan text-3xl font-bold mb-1">
                    {pkg.price}
                  </p>
                  <p className="text-xs text-gray-500 mb-6 uppercase tracking-wider">
                    {pkg.priceNote}
                  </p>

                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                    Platforms
                  </h3>
                  <div className="flex gap-2 mb-6">
                    {pkg.platforms.map((p: string) => (
                      <span
                        key={p}
                        className="px-2.5 py-1 rounded bg-white/5 text-xs text-gray-400 border border-white/10"
                      >
                        {p}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                    Includes
                  </h3>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature: string) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-gray-300">
                        <CheckCircle className="w-4 h-4 text-neon-green flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/request-a-quote"
                    className={`w-full py-3.5 rounded-lg font-semibold transition-colors ${
                      pkg.popular
                        ? "bg-electric-cyan text-navy hover:bg-electric-cyan/90 shadow-lg shadow-electric-cyan/25"
                        : "border border-white/20 text-white hover:bg-white/10"
                    }`}
                  >
                    {pkg.cta} <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Custom Quote Section */}
          <div className="mt-16 bg-gradient-to-br from-[#111827] to-[#0f1428] border border-gray-800 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Need a Custom Quote?</h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Have a complex multi-strategy EA, Pine Script conversion, or
              institutional-grade requirement? Tell us about your project and
              we&apos;ll provide a tailored quote.
            </p>
            <Link
              href="/request-a-quote"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-electric-cyan text-navy font-semibold hover:bg-electric-cyan/90 transition-colors shadow-lg shadow-electric-cyan/25"
            >
              Request a Custom Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
