import { MetadataRoute } from "next"
import { siteConfig } from "@/lib/config"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url

  const routes = [
    "",
    "/about",
    "/contact",
    "/faq",
    "/how-it-works",
    "/portfolio",
    "/pricing",
    "/privacy-policy",
    "/request-a-quote",
    "/services",
    "/terms-of-service",
  ]

  const serviceRoutes = [
    "mt4-mt5-ea-development",
    "pine-script-conversion",
    "custom-indicator-development",
    "ea-modification-debugging",
  ]

  const staticRoutes = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }))

  const servicePages = serviceRoutes.map((id) => ({
    url: `${baseUrl}/services/${id}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...servicePages]
}
