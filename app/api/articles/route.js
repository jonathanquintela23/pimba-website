import { prisma } from '@/lib/db'
import { getSession } from '@/lib/auth'

export async function GET() {
  try {
    const articles = await prisma.article.findMany({ orderBy: { createdAt: 'desc' } })
    return Response.json(articles)
  } catch {
    return Response.json({ error: 'Failed to fetch articles' }, { status: 500 })
  }
}

export async function POST(request) {
  const session = await getSession()
  if (!session?.isAdmin) return Response.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const article = await prisma.article.create({
      data: {
        title: body.title,
        slug,
        excerpt: body.excerpt || '',
        content: body.content || '',
        image: body.image || '',
        published: Boolean(body.published),
      }
    })
    return Response.json(article, { status: 201 })
  } catch (e) {
    if (e.code === 'P2002') return Response.json({ error: 'Slug already exists. Change the title or slug.' }, { status: 409 })
    console.error(e)
    return Response.json({ error: 'Failed to create article' }, { status: 500 })
  }
}
