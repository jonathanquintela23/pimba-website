import { prisma } from '@/lib/db'
import { getSession } from '@/lib/auth'

export async function GET(request, { params }) {
  const p = await params
  try {
    const product = await prisma.product.findUnique({ where: { id: p.id } })
    if (!product) return Response.json({ error: 'Not found' }, { status: 404 })
    return Response.json(product)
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
    const product = await prisma.product.update({
      where: { id: p.id },
      data: {
        name: body.name,
        description: body.description || '',
        price: parseFloat(body.price),
        image: body.image || '',
        videoUrl: body.videoUrl || '',
        category: body.category || '',
        stock: parseInt(body.stock) || 0,
        featured: Boolean(body.featured),
      }
    })
    return Response.json(product)
  } catch (e) {
    console.error(e)
    return Response.json({ error: 'Failed to update product' }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  const session = await getSession()
  if (!session?.isAdmin) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  const p = await params

  try {
    await prisma.product.delete({ where: { id: p.id } })
    return Response.json({ ok: true })
  } catch {
    return Response.json({ error: 'Failed to delete product' }, { status: 500 })
  }
}
