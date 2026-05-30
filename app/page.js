import Link from 'next/link'
import { prisma } from '@/lib/db'
import ProductCard from '@/components/ProductCard'
import ArticleCard from '@/components/ArticleCard'

async function getFeaturedProducts() {
  try {
    return await prisma.product.findMany({ where: { featured: true, stock: { gt: 0 } }, take: 4, orderBy: { createdAt: 'desc' } })
  } catch { return [] }
}

async function getLatestArticles() {
  try {
    return await prisma.article.findMany({ where: { published: true }, take: 3, orderBy: { createdAt: 'desc' } })
  } catch { return [] }
}

export default async function HomePage() {
  const [featuredProducts, latestArticles] = await Promise.all([getFeaturedProducts(), getLatestArticles()])

  return (
    <div>
      {/* Hero */}
      <section className="grid-bg scanlines" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '4rem 1.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '20%', left: '10%', width: '400px', height: '400px', background: 'radial-gradient(circle, #00f5ff08 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '20%', right: '10%', width: '300px', height: '300px', background: 'radial-gradient(circle, #bf00ff06 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', zIndex: 2 }}>
          <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', letterSpacing: '0.4em', color: '#555', marginBottom: '1rem', textTransform: 'uppercase' }}>Urban Culture ✦ Dark Techno ✦ Raw Rap</p>

          <h1 className="glow-cyan" style={{ fontSize: 'clamp(5rem, 20vw, 14rem)', lineHeight: 0.9, marginBottom: '1rem' }}>
            PIMBA
          </h1>

          <p style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', color: '#666', maxWidth: '540px', lineHeight: 1.6, marginBottom: '2.5rem' }}>
            Where the underground meets the street. No compromise. No filters. Pure energy.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/store" className="btn-solid" style={{ fontSize: '1.1rem' }}>SHOP NOW</Link>
            <Link href="/articles" className="btn-neon" style={{ fontSize: '1.1rem' }}>READ ARTICLES</Link>
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: '#333' }}>
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', fontFamily: 'var(--font-heading)' }}>SCROLL</span>
          <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, #333, transparent)' }} />
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section style={{ padding: '5rem 1.5rem' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '0.3em', color: '#00f5ff', marginBottom: '0.25rem', textTransform: 'uppercase' }}>Shop</p>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#eee', letterSpacing: '0.04em' }}>FEATURED DROPS</h2>
              </div>
              <Link href="/store" className="btn-neon" style={{ fontSize: '0.95rem' }}>VIEW ALL →</Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
              {featuredProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* Brand statement */}
      <section style={{ padding: '5rem 1.5rem', background: '#0a0a0a', borderTop: '1px solid #111', borderBottom: '1px solid #111' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <h2 className="glitch" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', letterSpacing: '0.06em', lineHeight: 1.1 }}>
            <span className="glow-purple">DARK</span>{' '}
            <span style={{ color: '#eee' }}>BEATS.</span>{' '}
            <span className="glow-pink">RAW</span>{' '}
            <span style={{ color: '#eee' }}>VIBES.</span>{' '}
            <span className="glow-cyan">NO</span>{' '}
            <span style={{ color: '#eee' }}>RULES.</span>
          </h2>
          <p style={{ color: '#555', fontSize: '1rem', lineHeight: 1.8, maxWidth: '600px', margin: '1.5rem auto 0' }}>
            Born from the underground. Shaped by dark techno nights and raw rap sessions. PIMBA is more than a brand — it&apos;s a state of mind.
          </p>
        </div>
      </section>

      {/* Latest Articles */}
      {latestArticles.length > 0 && (
        <section style={{ padding: '5rem 1.5rem' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '0.3em', color: '#bf00ff', marginBottom: '0.25rem', textTransform: 'uppercase' }}>Culture</p>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#eee', letterSpacing: '0.04em' }}>LATEST DROPS</h2>
              </div>
              <Link href="/articles" className="btn-neon" style={{ fontSize: '0.95rem', borderColor: '#bf00ff', color: '#bf00ff' }}>ALL ARTICLES →</Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {latestArticles.map(a => <ArticleCard key={a.id} article={a} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
