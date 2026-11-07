import type { Metadata } from "next"

const BRAND = "Mr.FardinAlgo"

interface PageSeoOptions {
  /** Page title without the brand suffix. */
  title: string
  description: string
  /** Route path, used for the canonical URL and Open Graph URL. */
  path: string
  /**
   * Use an absolute title instead of relying on the root title template.
   * Required for pages nested below a layout that overrides `title`,
   * because the root template does not reach those segments.
   */
  absoluteTitle?: boolean
}

/**
 * Builds consistent page metadata: unique title, description, canonical URL,
 * and matching Open Graph / Twitter tags. Canonical URLs resolve against the
 * configurable `metadataBase` in the root layout, so no domain is hardcoded.
 */
export function pageSeo({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageSeoOptions): Metadata {
  const socialTitle = `${title} | ${BRAND}`

  return {
    title: absoluteTitle ? { absolute: socialTitle } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      siteName: BRAND,
      title: socialTitle,
      description,
      url: path,
    },
    twitter: {
      card: "summary",
      title: socialTitle,
      description,
    },
  }
}
