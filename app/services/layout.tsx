import type { ReactNode } from "react"
import { pageSeo } from "@/lib/seo"

export const metadata = pageSeo({
  title: "Services",
  description:
    "Our complete range of custom trading software development services. MT4/MT5 Expert Advisors, Pine Script conversion, custom indicators, EA debugging, and more.",
  path: "/services",
})

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return children
}
