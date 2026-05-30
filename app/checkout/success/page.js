'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { useCart } from '@/components/CartProvider'

export default function SuccessPage() {
  const { clearCart } = useCart()
  useEffect(() => { clearCart() }, [])

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
      <div>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '4rem', color: '#00ff41', textShadow: '0 0 20px #00ff4160', marginBottom: '0.5rem' }}>✓</div>
        <h1 className="glow-green" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', marginBottom: '1rem' }}>ORDER CONFIRMED</h1>
        <p style={{ color: '#888', fontSize: '1rem', marginBottom: '2rem', maxWidth: '400px', lineHeight: 1.6 }}>
          Your order is confirmed. You&apos;ll receive an email with the details. Thanks for supporting PIMBA.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/store" className="btn-solid">SHOP MORE</Link>
          <Link href="/" className="btn-neon">GO HOME</Link>
        </div>
      </div>
    </div>
  )
}
