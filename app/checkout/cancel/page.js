import Link from 'next/link'

export default function CancelPage() {
  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
      <div>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: '#eee', letterSpacing: '0.04em', marginBottom: '1rem' }}>ORDER CANCELLED</h1>
        <p style={{ color: '#888', fontSize: '1rem', marginBottom: '2rem' }}>No worries. Your cart is still there if you change your mind.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/store" className="btn-neon">BACK TO STORE</Link>
          <Link href="/" className="btn-neon">GO HOME</Link>
        </div>
      </div>
    </div>
  )
}
