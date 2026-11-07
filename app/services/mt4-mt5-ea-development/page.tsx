import ServiceDetailPage from "@/components/services/ServiceDetail"
import { services } from "@/lib/config"
import { pageSeo } from "@/lib/seo"

const service = services.find((s) => s.id === "mt4-mt5-ea-development")

export const metadata = pageSeo({
  title: "Custom MT4/MT5 EA Development",
  description:
    "Custom Expert Advisor development for MetaTrader 4 and MetaTrader 5 platforms with full strategy implementation, risk management, and execution logic.",
  path: "/services/mt4-mt5-ea-development",
  absoluteTitle: true,
})

export default function MT4MT5EADetailPage() {
  if (!service) return null
  return <ServiceDetailPage service={service} />
}
