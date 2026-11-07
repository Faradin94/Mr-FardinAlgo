import type { ReactNode } from "react"
import { pageSeo } from "@/lib/seo"

export const metadata = pageSeo({
  title: "How It Works",
  description:
    "Our simple development process: from requirement analysis to delivery and support. Get your custom trading software built in 4 easy steps.",
  path: "/how-it-works",
})

export default function HowItWorksLayout({ children }: { children: ReactNode }) {
  return children
}
