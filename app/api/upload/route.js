import { getSession } from '@/lib/auth'
import { writeFile, mkdir } from 'fs/promises'
import { join, extname } from 'path'

const ALLOWED = ['.jpg', '.jpeg', '.png', '.webp', '.gif']
const MAX_SIZE = 5 * 1024 * 1024 // 5MB

export async function POST(request) {
  const session = await getSession()
  if (!session?.isAdmin) return Response.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const formData = await request.formData()
    const file = formData.get('file')

    if (!file || typeof file === 'string') {
      return Response.json({ error: 'No file provided' }, { status: 400 })
    }

    const ext = extname(file.name).toLowerCase()
    if (!ALLOWED.includes(ext)) {
      return Response.json({ error: 'File type not allowed. Use JPG, PNG, WEBP or GIF.' }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    if (bytes.byteLength > MAX_SIZE) {
      return Response.json({ error: 'File too large. Max 5MB.' }, { status: 400 })
    }

    const buffer = Buffer.from(bytes)
    const uploadsDir = join(process.cwd(), 'public', 'uploads')
    await mkdir(uploadsDir, { recursive: true })

    const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`
    await writeFile(join(uploadsDir, filename), buffer)

    return Response.json({ url: `/uploads/${filename}` })
  } catch (e) {
    console.error(e)
    return Response.json({ error: 'Upload failed' }, { status: 500 })
  }
}
