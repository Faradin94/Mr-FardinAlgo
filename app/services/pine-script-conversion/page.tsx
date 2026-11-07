import ServiceDetailPage from "@/components/services/ServiceDetail"
import { services } from "@/lib/config"
import { pageSeo } from "@/lib/seo"

const service = services.find((s) => s.id === "pine-script-conversion")

export const metadata = pageSeo({
  title: "TradingView Pine Script Conversion",
  description:
    "Seamless conversion of TradingView Pine Script strategies to MQL4/MQL5 for live trading on MetaTrader 4 and 5.",
  path: "/services/pine-script-conversion",
  absoluteTitle: true,
})

export default function PineScriptConversionDetailPage() {
  if (!service) return null
  return <ServiceDetailPage service={service} />
}
