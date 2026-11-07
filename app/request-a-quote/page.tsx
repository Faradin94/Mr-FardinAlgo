import QuoteForm from "@/components/quote/QuoteForm"
import { pageSeo } from "@/lib/seo"
import { PROJECT_TYPES } from "@/lib/enquiries/types"

export const metadata = pageSeo({
  title: "Request a Quote",
  description:
    "Request a custom quote for your trading software project. MT4/MT5 Expert Advisors, Pine Script conversion, custom indicators, and EA debugging.",
  path: "/request-a-quote",
})

function resolveInitialProjectType(
  value: string | string[] | undefined
): (typeof PROJECT_TYPES)[number]["value"] {
  const candidate = Array.isArray(value) ? value[0] : value
  const match = PROJECT_TYPES.find((item) => item.value === candidate)
  return match ? match.value : "ea-development"
}

export default async function RequestAQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>
}) {
  const params = await searchParams
  const initialProjectType = resolveInitialProjectType(params.service)

  return (
    <main className="min-h-screen relative pt-20 pb-12">
      <QuoteForm initialProjectType={initialProjectType} />
    </main>
  )
}
