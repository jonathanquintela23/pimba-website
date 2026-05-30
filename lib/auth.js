import crypto from 'crypto'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

const SECRET = process.env.AUTH_SECRET || 'pimba-default-secret-change-me-in-prod'
const COOKIE_NAME = 'pimba-session'

export function createToken(payload) {
  const data = JSON.stringify(payload)
  const b64 = Buffer.from(data).toString('base64url')
  const sig = crypto.createHmac('sha256', SECRET).update(b64).digest('hex')
  return `${b64}.${sig}`
}

export function verifyToken(token) {
  if (!token) return null
  try {
    const dotIdx = token.lastIndexOf('.')
    if (dotIdx === -1) return null
    const b64 = token.slice(0, dotIdx)
    const sig = token.slice(dotIdx + 1)
    const expectedSig = crypto.createHmac('sha256', SECRET).update(b64).digest('hex')
    const sigBuf = Buffer.from(sig, 'hex')
    const expectedBuf = Buffer.from(expectedSig, 'hex')
    if (sigBuf.length !== expectedBuf.length) return null
    if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null
    return JSON.parse(Buffer.from(b64, 'base64url').toString())
  } catch {
    return null
  }
}

export async function getSession() {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  return verifyToken(token)
}

export async function requireAdmin() {
  const session = await getSession()
  if (!session?.isAdmin) {
    redirect('/admin/login')
  }
  return session
}

export async function setSession(payload) {
  const cookieStore = await cookies()
  const token = createToken(payload)
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  })
}

export async function clearSession() {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
}
