import { prisma } from '@/lib/db'
import { requireAdmin } from '@/lib/auth'
import Link from 'next/link'

async function getStats() {
  try {
    const [products, articles, orders] = await Promise.all([
      prisma.product.count(),
      prisma.article.count(),
      prisma.order.count(),
    ])
    return { products, articles, orders }
  } catch { return { products: 0, articles: 0, orders: 0 } }
}

async function getRecentOrders() {
  try {
    return await prisma.order.findMany({ orderBy: { createdAt: 'desc' }, take: 5 })
  } catch { return [] }
}

export default async function AdminDashboard() {
  await requireAdmin()
  const [stats, recentOrders] = await Promise.all([getStats(), getRecentOrders()])

  const statCards = [
    { label: 'Products', value: stats.products, href: '/admin/products', color: '#00f5ff' },
    { label: 'Articles', value: stats.articles, href: '/admin/articles', color: '#bf00ff' },
    { label: 'Orders', value: stats.orders, href: '/admin/orders', color: '#00ff41' },
  ]

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', color: '#eee', letterSpacing: '0.04em', marginBottom: '0.25rem' }}>DASHBOARD</h1>
      <p style={{ color: '#444', fontSize: '0.9rem', marginBottom: '2rem' }}>Welcome back. Here&apos;s what&apos;s happening with PIMBA.</p>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
        {statCards.map(card => (
          <Link key={card.label} href={card.href} style={{ textDecoration: 'none' }}>
            <div style={{ background: '#0d0d0d', border: `1px solid ${card.color}20`, padding: '1.5rem', transition: 'all 0.2s', cursor: 'pointer' }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', color: card.color, textShadow: `0 0 15px ${card.color}60`, lineHeight: 1 }}>{card.value}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '0.15em', color: '#555', marginTop: '0.25rem', textTransform: 'uppercase' }}>{card.label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: '#eee', letterSpacing: '0.08em', marginBottom: '1rem', textTransform: 'uppercase' }}>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link href="/admin/products" className="btn-neon" style={{ fontSize: '0.9rem' }}>+ ADD PRODUCT</Link>
          <Link href="/admin/articles" className="btn-neon" style={{ fontSize: '0.9rem', borderColor: '#bf00ff', color: '#bf00ff' }}>+ ADD ARTICLE</Link>
          <Link href="/" target="_blank" className="btn-neon" style={{ fontSize: '0.9rem', borderColor: '#555', color: '#666' }}>VIEW SITE ↗</Link>
        </div>
      </div>

      {/* Recent orders */}
      {recentOrders.length > 0 && (
        <div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: '#eee', letterSpacing: '0.08em', marginBottom: '1rem', textTransform: 'uppercase' }}>Recent Orders</h2>
          <div style={{ background: '#0d0d0d', border: '1px solid #1a1a1a', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #1a1a1a' }}>
                  {['ID', 'Total', 'Status', 'Date'].map(h => (
                    <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.15em', color: '#444', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => (
                  <tr key={order.id} style={{ borderBottom: '1px solid #111' }}>
                    <td style={{ padding: '0.75rem 1rem', color: '#666', fontSize: '0.8rem', fontFamily: 'monospace' }}>{order.id.slice(0, 8)}...</td>
                    <td style={{ padding: '0.75rem 1rem', color: '#00f5ff', fontFamily: 'var(--font-heading)', fontSize: '0.95rem' }}>€{Number(order.total).toFixed(2)}</td>
                    <td style={{ padding: '0.75rem 1rem' }}><span className={`tag ${order.status === 'paid' ? 'tag-green' : 'tag-cyan'}`}>{order.status.toUpperCase()}</span></td>
                    <td style={{ padding: '0.75rem 1rem', color: '#555', fontSize: '0.85rem' }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
