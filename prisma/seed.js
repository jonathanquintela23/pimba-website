const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  const email = process.env.ADMIN_EMAIL || 'admin@pimba.com'
  const password = process.env.ADMIN_PASSWORD || 'pimba2024!'

  const existing = await prisma.admin.findUnique({ where: { email } })
  if (existing) {
    console.log(`Admin already exists: ${email}`)
    return
  }

  const hashed = await bcrypt.hash(password, 12)
  await prisma.admin.create({ data: { email, password: hashed } })
  console.log(`✓ Admin created: ${email}`)
  console.log(`  Password: ${password}`)
  console.log('  Change this password after first login!')
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
