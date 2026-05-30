'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useCart } from './CartProvider'
import CartDrawer from './CartDrawer'

export default function Navbar() {
  const pathname = usePathname()
  const { count, setIsOpen } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: '/', label: 'Home' },
    { href: '/store', label: 'Store' },
    { href: '/articles', label: 'Articles' },
  ]

  const isAdmin = pathname.startsWith('/admin')
  if (isAdmin) return null

  return (
    <>
      <CartDrawer />
      <header style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(5,5,5,0.92)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #1a1a1a' }}>
        <nav style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>

          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none' }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', letterSpacing: '0.08em', color: '#00f5ff', textShadow: '0 0 15px #00f5ff80' }}>
              PIMBA
            </span>
          </Link>

          {/* Desktop links */}
          <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="hidden-mobile">
            {links.map(l => (
              <Link key={l.href} href={l.href} style={{
                textDecoration: 'none',
                fontFamily: 'var(--font-heading)',
                fontSize: '1.05rem',
                letterSpacing: '0.12em',
                color: pathname === l.href ? '#00f5ff' : '#aaa',
                textShadow: pathname === l.href ? '0 0 10px #00f5ff80' : 'none',
                transition: 'all 0.2s',
              }}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Cart button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={() => setIsOpen(true)}
              style={{ background: 'none', border: '1px solid #00f5ff40', color: '#00f5ff', padding: '0.4rem 1rem', cursor: 'pointer', fontFamily: 'var(--font-heading)', fontSize: '0.95rem', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s' }}
              className="btn-neon"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              CART {count > 0 && <span style={{ background: '#00f5ff', color: '#050505', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontFamily: 'var(--font-body)', fontWeight: 'bold' }}>{count}</span>}
            </button>

            {/* Hamburger */}
            <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', padding: '0.25rem', display: 'none' }} className="mobile-menu-btn">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {menuOpen ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></> : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ background: '#0a0a0a', borderTop: '1px solid #1a1a1a', padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }} className="mobile-menu">
            {links.map(l => (
              <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)} style={{ textDecoration: 'none', fontFamily: 'var(--font-heading)', fontSize: '1.4rem', letterSpacing: '0.1em', color: pathname === l.href ? '#00f5ff' : '#aaa' }}>
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <style>{`
        @media (max-width: 640px) {
          .hidden-mobile { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
        @media (min-width: 641px) {
          .mobile-menu { display: none !important; }
        }
      `}</style>
    </>
  )
}
