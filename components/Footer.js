import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: '#0a0a0a', borderTop: '1px solid #1a1a1a', marginTop: '6rem', padding: '3rem 1.5rem 2rem' }}>
      <style>{`
        .footer-link { color: #666; font-size: 0.9rem; text-decoration: none; display: block; margin-bottom: 0.5rem; transition: color 0.2s; }
        .footer-link:hover { color: #00f5ff; }
      `}</style>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', letterSpacing: '0.08em', color: '#00f5ff', textShadow: '0 0 15px #00f5ff60', marginBottom: '0.5rem' }}>PIMBA</div>
            <p style={{ color: '#555', fontSize: '0.85rem', lineHeight: 1.6 }}>Urban culture. Dark techno. Raw rap. No filters.</p>
          </div>
          <div>
            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', letterSpacing: '0.15em', color: '#444', marginBottom: '1rem', textTransform: 'uppercase' }}>Navigate</p>
            <Link href="/" className="footer-link">Home</Link>
            <Link href="/store" className="footer-link">Store</Link>
            <Link href="/articles" className="footer-link">Articles</Link>
          </div>
          <div>
            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', letterSpacing: '0.15em', color: '#444', marginBottom: '1rem', textTransform: 'uppercase' }}>Legal</p>
            <p style={{ color: '#555', fontSize: '0.85rem', lineHeight: 1.6 }}>All rights reserved © {new Date().getFullYear()} PIMBA</p>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <p style={{ color: '#333', fontSize: '0.8rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.1em' }}>© {new Date().getFullYear()} PIMBA. ALL RIGHTS RESERVED.</p>
          <p style={{ color: '#222', fontSize: '0.75rem' }}>Built with raw energy.</p>
        </div>
      </div>
    </footer>
  )
}
