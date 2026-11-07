import SectionHeader from "@/components/ui/SectionHeader"
import FAQAccordion from "@/components/faq/FAQAccordion"
import { faqItems } from "@/lib/config"
import { pageSeo } from "@/lib/seo"

export const metadata = pageSeo({
  title: "FAQ",
  description:
    "Frequently asked questions about our custom trading software development services, MT4/MT5 EAs, Pine Script conversion, and more.",
  path: "/faq",
})

export default function FAQPage() {
  return (
    <main className="min-h-screen relative pt-20">
      <section className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            as="h1"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about our custom trading software development services"
          />

          <FAQAccordion faqItems={faqItems} />

          <div className="mt-16 pt-12 border-t border-gray-800 text-center">
            <h2 className="text-xl font-bold mb-4">Still have questions?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Contact us directly and we&apos;ll be happy to help with your specific
              requirements.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-electric-cyan text-navy font-semibold hover:bg-electric-cyan/90 transition-colors shadow-lg shadow-electric-cyan/25"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
