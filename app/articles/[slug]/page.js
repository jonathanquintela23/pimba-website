import { prisma } from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export async function generateMetadata({ params }) {
  const p = await params
  try {
    const article = await prisma.article.findUnique({ where: { slug: p.slug } })
    if (!article) return {}
    return { title: `${article.title} — PIMBA` }
  } catch { return {} }
}

export default async function ArticlePage({ params }) {
  const p = await params
  let article
  try {
    article = await prisma.article.findUnique({ where: { slug: p.slug, published: true } })
  } catch { return notFound() }
  if (!article) return notFound()

  const date = new Date(article.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <article style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem 1.5rem' }}>
      <Link href="/articles" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', letterSpacing: '0.15em', color: '#555', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '2rem', transition: 'color 0.2s' }}>
        ← BACK TO ARTICLES
      </Link>

      {article.image && (
        <div style={{ aspectRatio: '16/9', overflow: 'hidden', marginBottom: '2.5rem', background: '#0d0d0d', border: '1px solid #1a1a1a' }}>
          <img src={article.image} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      )}

      <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '0.2em', color: '#555', marginBottom: '0.75rem', textTransform: 'uppercase' }}>{date}</p>
      <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', color: '#eee', letterSpacing: '0.04em', lineHeight: 1.05, marginBottom: '1rem' }}>{article.title}</h1>
      <div style={{ width: '60px', height: '2px', background: '#bf00ff', boxShadow: '0 0 8px #bf00ff', marginBottom: '2rem' }} />

      {article.excerpt && (
        <p style={{ color: '#888', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '2rem', fontStyle: 'italic', borderLeft: '3px solid #bf00ff40', paddingLeft: '1rem' }}>{article.excerpt}</p>
      )}

      <div
        style={{ color: '#aaa', lineHeight: 1.9, fontSize: '1rem' }}
        dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br/>') }}
      />

      <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #1a1a1a', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/articles" className="btn-neon" style={{ fontSize: '0.9rem', borderColor: '#bf00ff', color: '#bf00ff' }}>← MORE ARTICLES</Link>
        <Link href="/store" className="btn-neon" style={{ fontSize: '0.9rem' }}>SHOP NOW →</Link>
      </div>
    </article>
  )
}
