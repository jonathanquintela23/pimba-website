import { prisma } from '@/lib/db'
import { notFound } from 'next/navigation'
import AddToCartBtn from './AddToCartBtn'

export async function generateMetadata({ params }) {
  const p = await params
  try {
    const product = await prisma.product.findUnique({ where: { id: p.id } })
    if (!product) return {}
    return { title: `${product.name} — PIMBA Store` }
  } catch { return {} }
}

export default async function ProductPage({ params }) {
  const p = await params
  let product
  try {
    product = await prisma.product.findUnique({ where: { id: p.id } })
  } catch { return notFound() }
  if (!product) return notFound()

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1.5rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start' }}>

        {/* Image */}
        <div style={{ position: 'sticky', top: '5rem' }}>
          <div style={{ aspectRatio: '1/1', background: '#0d0d0d', border: '1px solid #1a1a1a', overflow: 'hidden', position: 'relative' }}>
            {product.image ? (
              <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1e1e1e', fontSize: '4rem' }}>◈</div>
            )}
          </div>

          {/* Video */}
          {product.videoUrl && (
            <div style={{ marginTop: '1rem', position: 'relative', paddingBottom: '56.25%', background: '#0d0d0d', border: '1px solid #1a1a1a' }}>
              <iframe
                src={product.videoUrl.replace('watch?v=', 'embed/')}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
                allowFullScreen
              />
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          {product.category && (
            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '0.2em', color: '#555', marginBottom: '0.5rem', textTransform: 'uppercase' }}>{product.category}</p>
          )}
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#eee', letterSpacing: '0.04em', lineHeight: 1, marginBottom: '1rem' }}>{product.name}</h1>
          <div style={{ width: '40px', height: '2px', background: '#00f5ff', boxShadow: '0 0 8px #00f5ff', marginBottom: '1.5rem' }} />

          <p style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', color: '#00f5ff', textShadow: '0 0 15px #00f5ff60', marginBottom: '1.5rem' }}>
            €{Number(product.price).toFixed(2)}
          </p>

          {product.description && (
            <p style={{ color: '#888', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '2rem' }}>{product.description}</p>
          )}

          <div style={{ marginBottom: '2rem' }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '0.15em', color: product.stock > 0 ? '#00ff41' : '#ff4060', textShadow: product.stock > 0 ? '0 0 8px #00ff4160' : '0 0 8px #ff406060' }}>
              {product.stock > 5 ? '● IN STOCK' : product.stock > 0 ? `● ONLY ${product.stock} LEFT` : '● SOLD OUT'}
            </span>
          </div>

          <AddToCartBtn product={product} />
        </div>
      </div>
    </div>
  )
}
