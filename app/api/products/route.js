import { prisma } from '@/lib/db'
import { getSession } from '@/lib/auth'

export async function GET() {
  try {
    const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } })
    return Response.json(products)
  } catch (e) {
    return Response.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}

export async function POST(request) {
  const session = await getSession()
  if (!session?.isAdmin) return Response.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const product = await prisma.product.create({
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
    return Response.json(product, { status: 201 })
  } catch (e) {
    console.error(e)
    return Response.json({ error: 'Failed to create product' }, { status: 500 })
  }
}
