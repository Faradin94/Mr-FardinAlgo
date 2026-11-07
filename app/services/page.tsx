"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Code, Terminal, Zap, Shield } from "lucide-react"
import SectionHeader from "@/components/ui/SectionHeader"
import { services } from "@/lib/config"

const serviceIcons: Record<string, React.ElementType> = {
  Code,
  Terminal,
  Zap,
  Shield,
}

function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const Icon = serviceIcons[name] || Code
  return <Icon className={className} />
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen relative pt-20">
      <section className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            as="h1"
            title="Our Services"
            subtitle="Comprehensive trading software solutions tailored to your exact requirements"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative p-6 rounded-2xl bg-gradient-to-br from-[#111827] to-[#0f1428] border border-gray-800 hover:border-electric-cyan/50 hover:shadow-[0_0_30px_rgba(0,255,239,0.1)] transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-electric-cyan/5 via-transparent to-neon-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-electric-cyan/10 flex items-center justify-center text-electric-cyan group-hover:bg-electric-cyan/20 group-hover:text-electric-cyan transition-colors mb-4">
                    {serviceIcons[service.icon] ? (
                      <DynamicIcon name={service.icon} className="w-6 h-6" />
                    ) : (
                      <Code className="w-6 h-6" />
                    )}
                  </div>
                  <h2 className="text-xl font-bold mb-2">{service.shortTitle}</h2>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="px-2.5 py-1 rounded bg-white/5 text-xs text-gray-400 border border-white/10"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/services/${service.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-electric-cyan hover:text-neon-green transition-colors"
                  >
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-br from-[#111827] to-[#0f1428] border border-gray-800 rounded-3xl p-8 md:p-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
              Have a custom requirement?
            </h2>
            <p className="text-gray-400 text-center mb-8 max-w-2xl mx-auto">
              Don&apos;t see exactly what you need? We build fully custom trading
              software tailored to your strategy. Tell us about your project
              and we&apos;ll provide a free, no-obligation quote.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/request-a-quote"
                className="px-8 py-3 rounded-lg bg-electric-cyan text-navy font-semibold hover:bg-electric-cyan/90 transition-colors shadow-lg shadow-electric-cyan/25"
              >
                Request a Quote
              </Link>
              <Link
                href="/pricing"
                className="px-8 py-3 rounded-lg border border-electric-cyan/40 text-electric-cyan hover:bg-electric-cyan/10 transition-colors"
              >
                View Pricing
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
