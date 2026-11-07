"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowRight,
  CheckCircle,
  Code,
  Terminal,
  Zap,
  Shield,
  Globe,
  ArrowUpRight,
} from "lucide-react"
import SectionHeader from "@/components/ui/SectionHeader"
import { services, siteConfig } from "@/lib/config"

export default function HomePage() {
  return (
    <main className="min-h-screen relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-[#0f1428] to-navy" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-electric-cyan/10 via-transparent to-neon-green/10" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-cyan/10 text-electric-cyan text-sm font-medium border border-electric-cyan/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric-cyan opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-electric-cyan"></span>
              </span>
              Worldwide Trading Software Development
            </span>

            <h1 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
              Mr.FardinAlgo
              <br />
              <span className="text-electric-cyan">Custom Trading</span>{" "}
              <span className="text-neon-green">Software</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {siteConfig.description}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/request-a-quote"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-electric-cyan text-navy font-semibold text-lg hover:bg-electric-cyan/90 transition-all duration-300 shadow-lg shadow-electric-cyan/25"
              >
                Request a Custom EA
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border-2 border-electric-cyan/50 text-electric-cyan font-semibold text-lg hover:bg-electric-cyan/10 transition-all duration-300"
              >
                Explore Our Services
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-neon-green" />
                <span>MT4 & MT5 Expert Advisors</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-neon-green" />
                <span>Pine Script → MQL4/MQL5</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-neon-green" />
                <span>VPS Installation & Support</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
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
                  <div className="w-12 h-12 rounded-xl bg-electric-cyan/10 flex items-center justify-center text-electric-cyan group-hover:bg-electric-cyan/20 group-hover:text-electric-cyan transition-colors">
                  {renderServiceIcon(service.icon)}
                </div>
                  <h3 className="mt-4 text-xl font-bold">{service.shortTitle}</h3>
                  <p className="mt-2 text-gray-400 leading-relaxed">
                    {service.description}
                  </p>
                  <Link
                    href={`/services/${service.id}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-electric-cyan hover:text-neon-green transition-colors"
                  >
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-lg border border-electric-cyan/40 px-6 py-3 text-sm font-semibold text-electric-cyan transition-colors hover:bg-electric-cyan/10"
            >
              View Pricing &amp; Starting Rates
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0a0e20] via-[#0f1428] to-[#0a0e20]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Why Choose Mr.FardinAlgo?"
            subtitle="Trusted by traders worldwide for professional, reliable, and secure trading solutions"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: "Secure Code",
                desc: "Industry-standard security practices with encrypted communication",
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                desc: "Optimized MQL code for minimal latency and maximum execution speed",
              },
              {
                icon: Globe,
                title: "Global Support",
                desc: "Technical support across time zones with VPS setup included",
              },
              {
                icon: Code,
                title: "Clean Architecture",
                desc: "Modular, maintainable code with comprehensive documentation",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-[#111827] to-[#0f1428] border border-gray-800 hover:border-electric-cyan/50 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-xl bg-electric-cyan/10 flex items-center justify-center text-electric-cyan mb-4">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms Supported */}
      <section className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Platforms We Support"
            subtitle="Expertise across MetaTrader 4, MetaTrader 5, and TradingView"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "MetaTrader 4",
                short: "MT4",
                desc:
                  "Custom Expert Advisors and indicators built specifically for the MT4 platform with MQL4.",
                icon: Code,
              },
              {
                name: "MetaTrader 5",
                short: "MT5",
                desc:
                  "Next-generation EAs and indicators for MT5 with MQL5, multi-currency, and multi-timeframe support.",
                icon: Terminal,
              },
              {
                name: "TradingView",
                short: "TV",
                desc:
                  "Pine Script strategies converted to MQL4/MQL5 for automated execution on MetaTrader.",
                icon: Zap,
              },
            ].map((platform, index) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-gradient-to-br from-[#111827] to-[#0f1428] border border-gray-800 hover:border-electric-cyan/50 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-electric-cyan/10 flex items-center justify-center text-electric-cyan mb-6">
                  <platform.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{platform.name}</h3>
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-white/70 text-xs font-mono mb-4">
                  {platform.short}
                </span>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {platform.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative p-10 lg:p-16 rounded-3xl bg-gradient-to-br from-[#111827] to-[#0f1428] border border-electric-cyan/30 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-electric-cyan/10 via-transparent to-neon-green/10" />
              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                  Ready to Automate Your
                  <br />
                  <span className="text-electric-cyan">Trading Strategy?</span>
                </h2>
                <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                  Get a free consultation and quote for your custom trading software project. 
                  We respond within 24 hours with a detailed project plan.
                </p>
                <Link
                  href="/request-a-quote"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-electric-cyan text-navy font-semibold text-lg hover:bg-electric-cyan/90 transition-all duration-300 shadow-lg shadow-electric-cyan/25"
                >
                  Start Your Project
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

function renderServiceIcon(name: string) {
  const icons: Record<string, React.ElementType> = {
    Code,
    Terminal,
    Zap,
    Shield,
    Globe,
    ArrowUpRight,
  }
  const Icon = icons[name] || Code
  return <Icon className="w-6 h-6" />
}

