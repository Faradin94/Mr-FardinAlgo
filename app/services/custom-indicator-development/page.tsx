import ServiceDetailPage from "@/components/services/ServiceDetail"
import { services } from "@/lib/config"
import { pageSeo } from "@/lib/seo"

const service = services.find((s) => s.id === "custom-indicator-development")

export const metadata = pageSeo({
  title: "Custom Indicator Development",
  description:
    "Professional custom indicator development for MT4 and MT5 with advanced visualizations, multi-timeframe support, and custom alerts.",
  path: "/services/custom-indicator-development",
  absoluteTitle: true,
})

export default function CustomIndicatorDetailPage() {
  if (!service) return null
  return <ServiceDetailPage service={service} />
}
