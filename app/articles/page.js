import { prisma } from '@/lib/db'
import ArticleCard from '@/components/ArticleCard'

export const metadata = { title: 'Articles — PIMBA' }

async function getArticles() {
  try {
    return await prisma.article.findMany({ where: { published: true }, orderBy: { createdAt: 'desc' } })
  } catch { return [] }
}

export default async function ArticlesPage() {
  const articles = await getArticles()

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1.5rem' }}>
      <div style={{ marginBottom: '3rem' }}>
        <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '0.3em', color: '#bf00ff', marginBottom: '0.25rem', textTransform: 'uppercase' }}>Culture</p>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(3rem, 8vw, 6rem)', color: '#eee', letterSpacing: '0.04em' }}>ARTICLES</h1>
        <div style={{ width: '60px', height: '2px', background: '#bf00ff', boxShadow: '0 0 8px #bf00ff', marginTop: '0.5rem' }} />
      </div>

      {articles.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '6rem 1rem', color: '#333' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>NO ARTICLES YET</div>
          <p style={{ color: '#444' }}>Words are coming. Stay tuned.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {articles.map(a => <ArticleCard key={a.id} article={a} />)}
        </div>
      )}
    </div>
  )
}
