'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

export default function AdminLayout({ children }) {
  const pathname = usePathname()
  const router = useRouter()

  if (pathname === '/admin/login') return <>{children}</>

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: '◈' },
    { href: '/admin/products', label: 'Products', icon: '◉' },
    { href: '/admin/articles', label: 'Articles', icon: '◆' },
    { href: '/admin/orders', label: 'Orders', icon: '◇' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#050505', display: 'flex' }}>
      {/* Sidebar */}
      <aside style={{ width: '220px', background: '#0a0a0a', borderRight: '1px solid #1a1a1a', padding: '1.5rem 0', flexShrink: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '0 1.5rem 1.5rem', borderBottom: '1px solid #1a1a1a', marginBottom: '1rem' }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', color: '#00f5ff', textShadow: '0 0 12px #00f5ff60', letterSpacing: '0.1em' }}>PIMBA</div>
          </Link>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.7rem', letterSpacing: '0.2em', color: '#333', textTransform: 'uppercase', marginTop: '0.1rem' }}>Admin</div>
        </div>

        <nav style={{ flex: 1, padding: '0 0.75rem' }}>
          {navItems.map(item => {
            const active = pathname === item.href
            return (
              <Link key={item.href} href={item.href} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.65rem 0.75rem', textDecoration: 'none', marginBottom: '0.2rem', background: active ? '#00f5ff10' : 'transparent', borderLeft: active ? '2px solid #00f5ff' : '2px solid transparent', transition: 'all 0.2s' }}>
                <span style={{ color: active ? '#00f5ff' : '#444', fontSize: '0.9rem' }}>{item.icon}</span>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.95rem', letterSpacing: '0.08em', color: active ? '#00f5ff' : '#666', textTransform: 'uppercase' }}>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid #1a1a1a' }}>
          <button onClick={handleLogout} className="btn-danger" style={{ width: '100%', justifyContent: 'center', fontSize: '0.8rem', letterSpacing: '0.1em', fontFamily: 'var(--font-heading)' }}>LOGOUT</button>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, overflowY: 'auto', padding: '2rem' }}>
        {children}
      </main>
    </div>
  )
}
