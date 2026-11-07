import Link from "next/link"
import SectionHeader from "@/components/ui/SectionHeader"

export interface LegalSection {
  heading: string
  paragraphs?: ReadonlyArray<string>
  bullets?: ReadonlyArray<string>
}

interface LegalPageProps {
  title: string
  subtitle: string
  lastUpdated: string
  sections: ReadonlyArray<LegalSection>
}

export default function LegalPage({
  title,
  subtitle,
  lastUpdated,
  sections,
}: LegalPageProps) {
  return (
    <main className="min-h-screen relative pt-20">
      <section className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <SectionHeader as="h1" title={title} subtitle={subtitle} />

          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 mb-10 text-sm text-amber-200 leading-relaxed">
            <p className="font-semibold mb-1">
              Draft template &mdash; legal review required
            </p>
            <p>
              This page is a working draft provided for website development
              purposes. Replace every bracketed placeholder with accurate
              business details and obtain review from qualified legal counsel
              in the applicable jurisdiction before publishing or relying on
              this document.
            </p>
          </div>

          <p className="text-sm text-gray-500 mb-10">
            Last updated: {lastUpdated}
          </p>

          <div className="space-y-10">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-bold text-white mb-4">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-gray-400 leading-relaxed mb-4"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc pl-6 space-y-2 text-gray-400 leading-relaxed">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-bold text-white mb-2">
              Contact information
            </h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              For questions about this document, contact the business using
              the details below. These placeholders must be replaced with
              verified information before publication.
            </p>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Business legal name: [Business legal name]</li>
              <li>Registered address: [Registered business address]</li>
              <li>Email: [Business email address]</li>
              <li>Jurisdiction: [Governing jurisdiction]</li>
            </ul>
            <p className="mt-4 text-sm text-gray-400">
              You can also use the{" "}
              <Link
                href="/contact"
                className="text-electric-cyan hover:text-neon-green transition-colors"
              >
                contact page
              </Link>{" "}
              for general enquiries.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
