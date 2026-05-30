import { NextResponse } from 'next/server'

const SECRET = process.env.AUTH_SECRET || 'pimba-default-secret-change-me-in-prod'

async function verifyTokenEdge(token) {
  if (!token) return false
  try {
    const dotIdx = token.lastIndexOf('.')
    if (dotIdx === -1) return false
    const b64 = token.slice(0, dotIdx)
    const sig = token.slice(dotIdx + 1)
    if (!sig || sig.length === 0) return false

    const enc = new TextEncoder()
    const key = await crypto.subtle.importKey(
      'raw', enc.encode(SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']
    )
    const sigBytes = new Uint8Array(sig.match(/.{1,2}/g).map(h => parseInt(h, 16)))
    return await crypto.subtle.verify('HMAC', key, sigBytes, enc.encode(b64))
  } catch {
    return false
  }
}

export async function proxy(request) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    const token = request.cookies.get('pimba-session')?.value
    const valid = await verifyTokenEdge(token)
    if (!valid) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
