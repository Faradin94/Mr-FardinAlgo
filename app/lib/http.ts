/**
 * Server-side request helpers for route handlers.
 */

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim()
    if (first) return first
  }

  return request.headers.get("x-real-ip")?.trim() || "unknown"
}

/**
 * Basic CSRF guard for cookie-authenticated admin mutations.
 *
 * Browsers send an Origin header on cross-site POST requests. Requests without
 * an Origin header are allowed so server-to-server tools and local tests can
 * call the API; they cannot ride an administrator's browser cookies cross-site.
 */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin")
  if (!origin) return true

  const allowed = new Set<string>()
  try {
    allowed.add(new URL(request.url).origin)
  } catch {
    return false
  }

  const configured = process.env.NEXT_PUBLIC_SITE_URL
  if (configured) {
    try {
      allowed.add(new URL(configured).origin)
    } catch {
      // Ignore malformed configuration; request origin is still checked.
    }
  }

  return allowed.has(origin)
}
