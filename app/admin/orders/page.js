import { prisma } from '@/lib/db'
import { requireAdmin } from '@/lib/auth'

async function getOrders() {
  try {
    return await prisma.order.findMany({ orderBy: { createdAt: 'desc' } })
  } catch { return [] }
}

export default async function AdminOrdersPage() {
  await requireAdmin()
  const orders = await getOrders()

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', color: '#eee', letterSpacing: '0.04em', marginBottom: '0.25rem' }}>ORDERS</h1>
      <p style={{ color: '#444', fontSize: '0.9rem', marginBottom: '2rem' }}>{orders.length} total orders</p>

      {orders.length === 0 ? (
        <div style={{ color: '#444', padding: '3rem', textAlign: 'center', background: '#0a0a0a', border: '1px solid #1a1a1a' }}>
          <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>NO ORDERS YET</p>
          <p style={{ fontSize: '0.9rem' }}>Orders will appear here once customers checkout.</p>
        </div>
      ) : (
        <div style={{ background: '#0a0a0a', border: '1px solid #1a1a1a', overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #1a1a1a', background: '#080808' }}>
                  {['Order ID', 'Email', 'Total', 'Status', 'Date'].map(h => (
                    <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontFamily: 'var(--font-heading)', fontSize: '0.7rem', letterSpacing: '0.15em', color: '#444', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map(order => {
                  let items = []
                  try { items = JSON.parse(order.items) } catch {}
                  return (
                    <tr key={order.id} style={{ borderBottom: '1px solid #111' }}>
                      <td style={{ padding: '0.75rem 1rem', color: '#666', fontSize: '0.8rem', fontFamily: 'monospace' }}>{order.id.slice(0, 12)}...</td>
                      <td style={{ padding: '0.75rem 1rem', color: '#888', fontSize: '0.85rem' }}>{order.email || '—'}</td>
                      <td style={{ padding: '0.75rem 1rem', color: '#00f5ff', fontFamily: 'var(--font-heading)', fontSize: '0.95rem' }}>€{Number(order.total).toFixed(2)}</td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <span style={{
                          fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.1em',
                          color: order.status === 'paid' ? '#00ff41' : order.status === 'pending' ? '#ffea00' : '#888',
                          border: `1px solid ${order.status === 'paid' ? '#00ff4140' : order.status === 'pending' ? '#ffea0040' : '#33333340'}`,
                          padding: '0.2rem 0.5rem',
                        }}>
                          {order.status.toUpperCase()}
                        </span>
                      </td>
                      <td style={{ padding: '0.75rem 1rem', color: '#555', fontSize: '0.85rem' }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
