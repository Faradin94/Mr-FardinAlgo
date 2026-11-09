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
 *
 * CUSTOMER AUTH PROXY - Added for customer dashboard and auth routes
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

  // ==================== ADMIN ROUTES ====================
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
      loginUrl.searchParams.set("next", pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  // ==================== CUSTOMER AUTH ROUTES ====================

  // Protect dashboard routes
  const isDashboardRoute = pathname.startsWith("/dashboard") && !pathname.startsWith("/dashboard/request/")
  if (pathname.startsWith("/dashboard/request/")) {
    // Allow viewing individual request details if authenticated
    if (!user?.email) {
      const loginUrl = request.nextUrl.clone()
      loginUrl.pathname = "/auth/login"
      loginUrl.search = ""
      loginUrl.searchParams.set("redirect", pathname)
      return NextResponse.redirect(loginUrl)
    }
  } else if (isDashboardRoute || pathname === "/dashboard") {
    // Redirect to login if not authenticated
    if (!user?.email) {
      const loginUrl = request.nextUrl.clone()
      loginUrl.pathname = "/auth/login"
      loginUrl.search = ""
      loginUrl.searchParams.set("redirect", pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  // Redirect authenticated users away from public auth pages
  if (pathname.startsWith("/auth/")) {
    if (pathname !== "/auth/login" && pathname !== "/auth/signup" && pathname !== "/auth/forgot-password") {
      // If trying to access a protected auth route (like reset/confirm), allow
    } else if (user?.email) {
      return NextResponse.redirect(new URL("/dashboard", request.url))
    }
  }

  return response
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*", "/dashboard", "/auth/:path*", "/"],
}