import Link from "next/link"
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
} from "lucide-react"
import SectionHeader from "@/components/ui/SectionHeader"
import { businessContact } from "@/lib/config"
import { pageSeo } from "@/lib/seo"

export const metadata = pageSeo({
  title: "Contact Us",
  description:
    "Get in touch with Mr.FardinAlgo for custom trading software development. MT4/MT5 Expert Advisors, Pine Script conversion, custom indicators, and EA debugging.",
  path: "/contact",
})

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: businessContact.email,
    href: `mailto:${businessContact.email}`,
  },
  {
    icon: Phone,
    label: "WhatsApp / Mobile",
    value: businessContact.whatsapp,
    href: `https://wa.me/${businessContact.whatsapp.replace(/\D/g, "")}`,
  },
  {
    icon: MapPin,
    label: "Address",
    value: `${businessContact.address.line1}, ${businessContact.address.city}, ${businessContact.address.state} - ${businessContact.address.postalCode}, ${businessContact.address.country}`,
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: businessContact.hours,
  },
]

export default function ContactPage() {
  return (
    <main className="min-h-screen relative pt-20">
      <section className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            as="h1"
            title="Get In Touch"
            subtitle="Have a project in mind? Send us a message and we will respond within 24 hours."
          />

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="glass-card p-8">
                <h2 className="text-xl font-bold mb-6">Contact Details</h2>
                <div className="space-y-6">
                  {contactItems.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start gap-4"
                    >
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-electric-cyan/10 flex items-center justify-center text-electric-cyan">
                        <item.icon />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-white text-lg hover:text-electric-cyan transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-white text-lg">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card p-8">
                <h2 className="text-xl font-bold mb-6">Send a Message</h2>
                <p className="text-gray-400 mb-6">
                  For enquiries about custom EA development, Pine Script
                  conversion, indicators, or debugging, use our contact form or
                  reach out directly.
                </p>
                <Link
                  href="/request-a-quote"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-electric-cyan text-navy font-semibold hover:bg-electric-cyan/90 transition-colors shadow-lg shadow-electric-cyan/25"
                >
                  Request a Quote <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Contact Form UI */}
            <div className="glass-card p-8 md:p-12">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-gray-700 text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-gray-700 text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">
                    WhatsApp / Mobile
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-gray-700 text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">
                    Subject
                  </label>
                  <select
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-gray-700 text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors"
                  >
                    <option>MT4/MT5 EA Development</option>
                    <option>Pine Script Conversion</option>
                    <option>Custom Indicator</option>
                    <option>EA Debugging & Modification</option>
                    <option>General Enquiry</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your trading software requirement..."
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-gray-700 text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 rounded-lg bg-electric-cyan text-navy font-semibold hover:bg-electric-cyan/90 transition-colors shadow-lg shadow-electric-cyan/25"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
