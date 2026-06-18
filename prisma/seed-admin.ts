import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import bcrypt from 'bcryptjs'

async function main() {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
  const prisma  = new PrismaClient({ adapter })

  const email    = process.env.ADMIN_EMAIL    ?? 'admin@melifa.ir'
  const password = process.env.ADMIN_PASSWORD ?? 'Admin@12345'
  const name     = process.env.ADMIN_NAME     ?? 'مدیر ارشد'

  const existing = await prisma.adminUser.findUnique({ where: { email } })

  if (existing) {
    console.log(`✓ AdminUser already exists: ${email}`)
    await prisma.$disconnect()
    return
  }

  const hashed = await bcrypt.hash(password, 12)

  await prisma.adminUser.create({
    data: {
      email,
      password: hashed,
      name,
      role:     'SUPER_ADMIN',
      isActive: true,
    },
  })

  console.log(`✓ Created SUPER_ADMIN: ${email}`)
  console.log(`  Password: ${password}`)
  console.log('  ⚠️  Change the password immediately in production!')

  await prisma.$disconnect()
}

main().catch(e => { console.error(e); process.exit(1) })
