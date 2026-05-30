'use client'

import { useCart } from './CartProvider'
import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function CartDrawer() {
  const { items, removeItem, updateQty, total, isOpen, setIsOpen, clearCart } = useCart()
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleCheckout() {
    if (items.length === 0) return
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert(data.error || 'Checkout failed')
      }
    } catch (e) {
      alert('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <>
      <div onClick={() => setIsOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 200 }} />
      <div style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: 'min(420px, 100vw)', background: '#0a0a0a', borderLeft: '1px solid #1e1e1e', zIndex: 201, display: 'flex', flexDirection: 'column', boxShadow: '-4px 0 30px #00f5ff10' }}>

        {/* Header */}
        <div style={{ padding: '1.5rem', borderBottom: '1px solid #1a1a1a', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', letterSpacing: '0.08em', color: '#00f5ff', textShadow: '0 0 10px #00f5ff60' }}>YOUR CART</span>
          <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: '1px solid #2a2a2a', color: '#888', cursor: 'pointer', padding: '0.4rem 0.7rem', fontSize: '1.1rem' }}>✕</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', color: '#444', padding: '3rem 1rem' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🛒</div>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', letterSpacing: '0.08em', color: '#333' }}>CART IS EMPTY</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {items.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: '0.75rem', background: '#111', border: '1px solid #1a1a1a', padding: '0.75rem' }}>
                  <div style={{ width: '70px', height: '70px', background: '#0d0d0d', flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
                    {item.image ? (
                      <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#333', fontSize: '1.5rem' }}>◈</div>
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', letterSpacing: '0.05em', color: '#eee', marginBottom: '0.25rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</p>
                    <p style={{ color: '#00f5ff', fontSize: '0.9rem', marginBottom: '0.5rem' }}>€{(item.price * item.qty).toFixed(2)}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#aaa', width: '26px', height: '26px', cursor: 'pointer', fontSize: '0.9rem' }}>−</button>
                      <span style={{ color: '#eee', minWidth: '24px', textAlign: 'center', fontSize: '0.9rem' }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#aaa', width: '26px', height: '26px', cursor: 'pointer', fontSize: '0.9rem' }}>+</button>
                      <button onClick={() => removeItem(item.id)} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#444', cursor: 'pointer', fontSize: '0.9rem' }}>✕</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: '1.5rem', borderTop: '1px solid #1a1a1a' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', letterSpacing: '0.08em', color: '#888' }}>TOTAL</span>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', color: '#00f5ff', textShadow: '0 0 8px #00f5ff60' }}>€{total.toFixed(2)}</span>
            </div>
            <button onClick={handleCheckout} disabled={loading} className="btn-solid" style={{ width: '100%', fontSize: '1.2rem', padding: '0.9rem', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'PROCESSING...' : 'CHECKOUT'}
            </button>
          </div>
        )}
      </div>
    </>
  )
}
