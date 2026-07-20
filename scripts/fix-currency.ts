import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('💱 Updating existing records from USD to GHS...');

  const results = await Promise.all([
    prisma.creativeProfile.updateMany({ where: { currency: 'USD' }, data: { currency: 'GHS' } }),
    prisma.product.updateMany({ where: { currency: 'USD' }, data: { currency: 'GHS' } }),
    prisma.service.updateMany({ where: { currency: 'USD' }, data: { currency: 'GHS' } }),
    prisma.order.updateMany({ where: { currency: 'USD' }, data: { currency: 'GHS' } }),
    prisma.payment.updateMany({ where: { currency: 'USD' }, data: { currency: 'GHS' } }),
    prisma.booking.updateMany({ where: { currency: 'USD' }, data: { currency: 'GHS' } }),
    prisma.earning.updateMany({ where: { currency: 'USD' }, data: { currency: 'GHS' } }),
  ]);

  console.log('✅ Updated records:', results.map((r) => r.count));
}

main()
  .catch((e) => {
    console.error('❌ Update failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });