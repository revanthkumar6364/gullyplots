import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Create a Builder
    await prisma.user.upsert({
        where: { email: 'builder@example.com' },
        update: {},
        create: {
            email: 'builder@example.com',
            password: hashedPassword,
            name: 'Test Builder',
            phone: '6364299518',
            role: 'builder',
            status: 'active',
        },
    });

    // Create an Admin
    await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            email: 'admin@example.com',
            password: hashedPassword,
            name: 'Test Admin',
            phone: '9999999999',
            role: 'admin',
            status: 'active',
        },
    });

    console.log('Seed completed successfully');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
