import { prisma } from '@/lib/db'
import { getSession } from '@/lib/auth'

export async function GET(request, { params }) {
  const p = await params
  try {
    const article = await prisma.article.findUnique({ where: { id: p.id } })
    if (!article) return Response.json({ error: 'Not found' }, { status: 404 })
    return Response.json(article)
  } catch {
    return Response.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function PUT(request, { params }) {
  const session = await getSession()
  if (!session?.isAdmin) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  const p = await params

  try {
    const body = await request.json()
    const slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const article = await prisma.article.update({
      where: { id: p.id },
      data: {
        title: body.title,
        slug,
        excerpt: body.excerpt || '',
        content: body.content || '',
        image: body.image || '',
        published: Boolean(body.published),
      }
    })
    return Response.json(article)
  } catch (e) {
    if (e.code === 'P2002') return Response.json({ error: 'Slug already exists' }, { status: 409 })
    return Response.json({ error: 'Failed to update article' }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  const session = await getSession()
  if (!session?.isAdmin) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  const p = await params

  try {
    await prisma.article.delete({ where: { id: p.id } })
    return Response.json({ ok: true })
  } catch {
    return Response.json({ error: 'Failed to delete article' }, { status: 500 })
  }
}
