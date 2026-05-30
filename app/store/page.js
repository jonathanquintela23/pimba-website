import { prisma } from '@/lib/db'
import ProductCard from '@/components/ProductCard'

export const metadata = { title: 'Store — PIMBA' }

async function getProducts(category) {
  try {
    const where = category ? { category } : {}
    return await prisma.product.findMany({ where, orderBy: { createdAt: 'desc' } })
  } catch { return [] }
}

async function getCategories() {
  try {
    const products = await prisma.product.findMany({ select: { category: true }, distinct: ['category'] })
    return products.map(p => p.category).filter(Boolean)
  } catch { return [] }
}

export default async function StorePage({ searchParams }) {
  const params = await searchParams
  const category = params?.category || ''
  const [products, categories] = await Promise.all([getProducts(category), getCategories()])

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1.5rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '3rem' }}>
        <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '0.3em', color: '#00f5ff', marginBottom: '0.25rem' }}>PIMBA</p>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(3rem, 8vw, 6rem)', color: '#eee', letterSpacing: '0.04em' }}>STORE</h1>
        <div style={{ width: '60px', height: '2px', background: '#00f5ff', boxShadow: '0 0 8px #00f5ff', marginTop: '0.5rem' }} />
      </div>

      {/* Category filters */}
      {categories.length > 0 && (
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          <a href="/store" className={category === '' ? 'btn-solid' : 'btn-neon'} style={{ fontSize: '0.85rem', padding: '0.4rem 1rem', textDecoration: 'none' }}>ALL</a>
          {categories.map(cat => (
            <a key={cat} href={`/store?category=${encodeURIComponent(cat)}`} className={category === cat ? 'btn-solid' : 'btn-neon'} style={{ fontSize: '0.85rem', padding: '0.4rem 1rem', textDecoration: 'none' }}>
              {cat.toUpperCase()}
            </a>
          ))}
        </div>
      )}

      {/* Products grid */}
      {products.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '6rem 1rem', color: '#333' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>NO DROPS YET</div>
          <p style={{ color: '#444' }}>Check back soon. New shit is coming.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  )
}
