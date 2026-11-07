import type { ReactNode } from "react"
import { pageSeo } from "@/lib/seo"

export const metadata = pageSeo({
  title: "About Us",
  description:
    "Learn about Mr.FardinAlgo, your trusted partner for custom trading software development. MT4/MT5 Expert Advisors, Pine Script conversion, and custom indicators.",
  path: "/about",
})

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children
}
