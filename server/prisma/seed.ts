import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const adminEmail = 'admin@qlpm.com'

    const existingAdmin = await prisma.user.findUnique({
        where: { email: adminEmail }
    })

    if (!existingAdmin) {
        const admin = await prisma.user.create({
            data: {
                email: adminEmail,
                name: 'Super Admin',
                password: 'admin_password_hash_placeholder', // TODO: Hash this in real app
                role: 'ADMIN',
            },
        })
        console.log('Created admin user:', admin)
    } else {
        console.log('Admin user already exists')
    }
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
