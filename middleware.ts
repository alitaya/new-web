import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

const ADMIN_ROLES = ['SUPER_ADMIN', 'ADMIN', 'EDITOR', 'SUPPORT']

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Only protect /admin routes
  if (!pathname.startsWith('/admin')) return NextResponse.next()

  const isLoginPage = pathname === '/admin/login'

  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET ?? 'dev-secret-change-in-production',
  })

  // Redirect logged-in admin away from login page
  if (isLoginPage && token && ADMIN_ROLES.includes(token.role as string)) {
    return NextResponse.redirect(new URL('/admin', req.url))
  }

  // Allow login page without session
  if (isLoginPage) return NextResponse.next()

  // No token → send to login
  if (!token) {
    const loginUrl = new URL('/admin/login', req.url)
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Valid token but wrong role
  if (!ADMIN_ROLES.includes(token.role as string)) {
    return NextResponse.redirect(new URL('/admin/login?error=Unauthorized', req.url))
  }

  // EDITOR/SUPPORT cannot access destructive admin routes
  if (['EDITOR', 'SUPPORT'].includes(token.role as string)) {
    const blocked = ['/admin/users', '/admin/payments', '/admin/seo']
    if (blocked.some(b => pathname.startsWith(b))) {
      return NextResponse.redirect(new URL('/admin?error=forbidden', req.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
