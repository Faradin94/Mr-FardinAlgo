import QuoteForm from "@/components/quote/QuoteForm"
import { pageSeo } from "@/lib/seo"

export const metadata = pageSeo({
  title: "Request a Quote",
  description:
    "Request a custom quote for your trading software project. MT4/MT5 Expert Advisors, Pine Script conversion, custom indicators, and EA debugging.",
  path: "/request-a-quote",
})

export default function RequestAQuotePage() {
  return (
    <main className="min-h-screen relative pt-20 pb-12">
      <QuoteForm />
    </main>
  )
}
