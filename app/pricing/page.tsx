"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle } from "lucide-react"
import SectionHeader from "@/components/ui/SectionHeader"
import { pricingServices, PRICING_DISCLAIMER } from "@/lib/config"

export default function PricingPage() {
  return (
    <main className="min-h-screen relative pt-20">
      <section className="relative py-24 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Ambient background accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-48 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-electric-cyan/10 blur-[120px]" />
          <div className="absolute bottom-24 right-0 h-[320px] w-[420px] rounded-full bg-neon-green/10 blur-[120px]" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          <SectionHeader
            as="h1"
            title="Transparent Pricing. Custom Trading Solutions."
            subtitle={
              <>
                Choose the service you need. We engineer trading automation
                around your strategy and requirements.
              </>
            }
          />

          <p className="mb-12 text-center text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
            All prices listed in USD
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {pricingServices.map((service, index) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.06 }}
                className="group relative flex h-full flex-col rounded-3xl border border-gray-800 bg-gradient-to-br from-[#111827] to-[#0f1428] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-electric-cyan/50 hover:shadow-[0_0_35px_rgba(0,255,239,0.12)] md:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-electric-cyan/5 via-transparent to-neon-green/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative z-10 flex h-full flex-col">
                  <h2 className="text-xl font-bold leading-snug text-white">
                    {service.name}
                  </h2>

                  <div className="mt-4 mb-5">
                    <p className="text-3xl font-bold tracking-tight text-electric-cyan">
                      Starting from ${service.startingPrice}
                      <span className="ml-2 align-middle text-sm font-medium text-gray-500">
                        USD
                      </span>
                    </p>
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-gray-400">
                    {service.description}
                  </p>

                  <div className="mb-5 flex flex-wrap gap-2">
                    {service.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-gray-400"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>

                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Key features
                  </h3>
                  <ul className="mb-8 space-y-2.5">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm leading-snug text-gray-300"
                      >
                        <CheckCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-neon-green" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/request-a-quote?service=${service.projectType}`}
                    aria-label={`Request a quote for ${service.name}`}
                    className="mt-auto flex w-full items-center justify-center gap-2 rounded-lg bg-electric-cyan py-3 font-semibold text-navy shadow-lg shadow-electric-cyan/25 transition-colors hover:bg-electric-cyan/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f1428]"
                  >
                    Request a Quote
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Pricing disclaimer */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
            <p className="text-center text-sm italic leading-relaxed text-gray-400">
              {PRICING_DISCLAIMER}
            </p>
            <p className="mt-3 text-center text-xs leading-relaxed text-gray-500">
              Submitting a quote request does not confirm the final price. We
              review your requirements first and send a detailed quotation.
            </p>
          </div>

          {/* Custom quote */}
          <div className="mt-16 rounded-3xl border border-gray-800 bg-gradient-to-br from-[#111827] to-[#0f1428] p-8 text-center md:p-12">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Need a Custom Quote?
            </h2>
            <p className="mx-auto mt-4 mb-8 max-w-xl text-gray-400">
              Have a complex multi-strategy EA, Pine Script conversion, or
              institutional-grade requirement? Tell us about your project and
              we&apos;ll provide a tailored quotation.
            </p>
            <Link
              href="/request-a-quote"
              className="inline-flex items-center gap-2 rounded-lg bg-electric-cyan px-8 py-3 font-semibold text-navy shadow-lg shadow-electric-cyan/25 transition-colors hover:bg-electric-cyan/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f1428]"
            >
              Request a Custom Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
