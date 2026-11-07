import SectionHeader from "@/components/ui/SectionHeader"
import ProjectGrid from "@/components/portfolio/ProjectGrid"
import { portfolioProjects } from "@/lib/config"
import { pageSeo } from "@/lib/seo"

export const metadata = pageSeo({
  title: "Portfolio",
  description:
    "Our portfolio of custom trading software projects. MT4/MT5 Expert Advisors, custom indicators, and Pine Script conversions.",
  path: "/portfolio",
})

export default function PortfolioPage() {
  return (
    <main className="min-h-screen relative pt-20">
      <section className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            as="h1"
            title="Featured Projects"
            subtitle="A selection of custom trading software we have developed. Sample/demo projects are labelled accordingly."
          />

          <ProjectGrid projects={portfolioProjects} />
        </div>
      </section>
    </main>
  )
}
