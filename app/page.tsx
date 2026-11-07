import Hero from "@/components/home/Hero"
import TrustStrip from "@/components/home/TrustStrip"
import TradingServicesIntro from "@/components/home/TradingServicesIntro"
import ServicesSection from "@/components/home/ServicesSection"
import HowItWorksSection from "@/components/home/HowItWorksSection"
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection"
import PlatformsSection from "@/components/home/PlatformsSection"
import CTASection from "@/components/home/CTASection"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <TrustStrip />
      <TradingServicesIntro />
      <ServicesSection />
      <HowItWorksSection />
      <WhyChooseUsSection />
      <PlatformsSection />
      <CTASection />
    </main>
  )
}
