import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create sample students
  const students = await Promise.all([
    prisma.student.create({
      data: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@email.com',
        phone: '+1-555-123-4567',
        dateOfBirth: new Date('1999-05-15'),
        address: '123 Main St, Anytown, USA',
      },
    }),
    prisma.student.create({
      data: {
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@email.com',
        phone: '+1-555-987-6543',
        dateOfBirth: new Date('2000-08-22'),
        address: '456 Oak Ave, Another City, USA',
      },
    }),
    prisma.student.create({
      data: {
        firstName: 'Bob',
        lastName: 'Johnson',
        email: 'bob.johnson@email.com',
        phone: '+1-555-456-7890',
        dateOfBirth: new Date('1998-12-03'),
        address: '789 Pine Rd, Some Town, USA',
      },
    }),
  ]);

  console.log(`✅ Created ${students.length} students`);
  console.log('🌱 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:');
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });