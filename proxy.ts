import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

import { isAdminEmail } from "@/lib/admin-allowlist"

/**
 * Refreshes the Supabase session cookie and gates the /admin area.
 *
 * Next.js 16 renamed the `middleware` file convention to `proxy`. The proxy
 * always runs on the Node.js runtime.
 *
 * The allowlist is checked here for a fast redirect, and checked again on every
 * server render and API mutation. Browser-supplied roles are never trusted.
 */
export async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  let response = NextResponse.next({ request })

  if (!url || !anonKey) {
    if (request.nextUrl.pathname === "/admin/login") return response
    const loginUrl = request.nextUrl.clone()
    loginUrl.pathname = "/admin/login"
    loginUrl.search = ""
    return NextResponse.redirect(loginUrl)
  }

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
        response = NextResponse.next({ request })
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options)
        })
      },
    },
  })

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const pathname = request.nextUrl.pathname

  if (pathname === "/admin/login") {
    if (user?.email && isAdminEmail(user.email)) {
      const dashboardUrl = request.nextUrl.clone()
      dashboardUrl.pathname = "/admin"
      dashboardUrl.search = ""
      return NextResponse.redirect(dashboardUrl)
    }
    return response
  }

  if (pathname.startsWith("/admin")) {
    if (!user?.email || !isAdminEmail(user.email)) {
      const loginUrl = request.nextUrl.clone()
      loginUrl.pathname = "/admin/login"
      loginUrl.search = ""
      // Preserve only a safe internal path for post-login navigation.
      loginUrl.searchParams.set("next", pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  return response
}

export const config = {
  matcher: ["/admin/:path*"],
}
