import Link from 'next/link'

export default function ArticleCard({ article }) {
  const date = new Date(article.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })

  return (
    <Link href={`/articles/${article.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
      <article className="card-dark neon-border-hover" style={{ overflow: 'hidden' }}>
        <div style={{ aspectRatio: '16 / 9', background: '#0d0d0d', position: 'relative', overflow: 'hidden' }}>
          {article.image ? (
            <img src={article.image} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease', display: 'block' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #0a0a0a 0%, #111 100%)' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', color: '#1e1e1e', letterSpacing: '0.2em' }}>PIMBA</span>
            </div>
          )}
        </div>
        <div style={{ padding: '1.25rem' }}>
          <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', letterSpacing: '0.12em', color: '#555', marginBottom: '0.5rem', textTransform: 'uppercase' }}>{date}</p>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', letterSpacing: '0.04em', color: '#eee', lineHeight: 1.15, marginBottom: '0.5rem' }}>{article.title}</h3>
          {article.excerpt && (
            <p style={{ color: '#777', fontSize: '0.9rem', lineHeight: 1.6, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{article.excerpt}</p>
          )}
          <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', letterSpacing: '0.1em', color: '#00f5ff', marginTop: '0.75rem' }}>READ MORE →</p>
        </div>
      </article>
    </Link>
  )
}
