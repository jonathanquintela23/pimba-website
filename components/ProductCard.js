'use client'

import Link from 'next/link'
import { useCart } from './CartProvider'

export default function ProductCard({ product }) {
  const { addItem } = useCart()

  return (
    <div className="card-dark neon-border-hover" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <Link href={`/store/${product.id}`} style={{ textDecoration: 'none', display: 'block', position: 'relative', aspectRatio: '1 / 1', background: '#0d0d0d', overflow: 'hidden' }}>
        {product.image ? (
          <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }} onMouseEnter={e => e.target.style.transform='scale(1.06)'} onMouseLeave={e => e.target.style.transform='scale(1)'} />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1e1e1e', fontSize: '3rem' }}>◈</div>
        )}
        {product.featured && (
          <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem' }}>
            <span className="tag tag-cyan">FEATURED</span>
          </div>
        )}
        {product.stock === 0 && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span className="tag tag-purple" style={{ fontSize: '1rem', padding: '0.4rem 1rem' }}>SOLD OUT</span>
          </div>
        )}
      </Link>

      <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        {product.category && (
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.12em', color: '#555', textTransform: 'uppercase' }}>{product.category}</span>
        )}
        <Link href={`/store/${product.id}`} style={{ textDecoration: 'none' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', letterSpacing: '0.06em', color: '#eee', lineHeight: 1.1 }}>{product.name}</h3>
        </Link>
        <p style={{ color: '#00f5ff', fontFamily: 'var(--font-heading)', fontSize: '1.3rem', marginTop: 'auto' }}>
          €{Number(product.price).toFixed(2)}
        </p>
        <button
          onClick={() => addItem({ id: product.id, name: product.name, price: product.price, image: product.image })}
          disabled={product.stock === 0}
          className="btn-neon"
          style={{ width: '100%', marginTop: '0.5rem', fontSize: '0.95rem', padding: '0.5rem', opacity: product.stock === 0 ? 0.4 : 1 }}
        >
          {product.stock === 0 ? 'SOLD OUT' : 'ADD TO CART'}
        </button>
      </div>
    </div>
  )
}
