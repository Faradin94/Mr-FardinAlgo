import type { ReactNode } from "react"
import { pageSeo } from "@/lib/seo"

export const metadata = pageSeo({
  title: "Pricing",
  description:
    "Custom trading software development packages. Starter, Professional, and Enterprise packages with custom quotes based on your strategy complexity.",
  path: "/pricing",
})

export default function PricingLayout({ children }: { children: ReactNode }) {
  return children
}
