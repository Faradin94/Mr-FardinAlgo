/**
 * Administrator allowlist.
 *
 * The allowlist is configured with the server-side `ADMIN_EMAILS` environment
 * variable (comma-separated). An empty list disables admin access.
 *
 * This module intentionally has no `server-only` import because it is also used
 * by the Edge middleware. It must never be imported into a client component.
 */

export function getAdminAllowlist(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean)
}

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false
  return getAdminAllowlist().includes(email.trim().toLowerCase())
}

export function isAdminAllowlistConfigured(): boolean {
  return getAdminAllowlist().length > 0
}
