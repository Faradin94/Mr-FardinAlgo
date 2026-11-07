import ServiceDetailPage from "@/components/services/ServiceDetail"
import { services } from "@/lib/config"
import { pageSeo } from "@/lib/seo"

const service = services.find((s) => s.id === "ea-modification-debugging")

export const metadata = pageSeo({
  title: "EA Modification and Debugging",
  description:
    "Expert debugging, modification, and performance optimisation of existing MetaTrader Expert Advisors and indicators.",
  path: "/services/ea-modification-debugging",
  absoluteTitle: true,
})

export default function EADebuggingDetailPage() {
  if (!service) return null
  return <ServiceDetailPage service={service} />
}
