import { PrismaClient, UserRole, CreativeCategory, ProductType } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

function slugify(name: string) {
  return name.toLowerCase().replace(/\s+/g, '-');
}

async function main() {
  console.log('🌱 Seeding database...');

  // ─── Admin user ───
  const adminPassword = await bcrypt.hash('admin123456', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@creativehub.com' },
    update: {},
    create: {
      email: 'admin@creativehub.com',
      name: 'Admin',
      hashedPassword: adminPassword,
      role: UserRole.ADMIN,
      emailVerified: new Date(),
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // ─── Sample creatives ───
  const creatives = [
    { name: 'Adwoa Mensah', email: 'adwoa@demo.com', category: CreativeCategory.GRAPHIC_DESIGNER, tagline: 'Brand Identity & Visual Design', location: 'Accra, Ghana' },
    { name: 'Kwame Frimpong', email: 'kwame@demo.com', category: CreativeCategory.PHOTOGRAPHER, tagline: 'Capturing moments that matter', location: 'Kumasi, Ghana' },
    { name: 'Efua Sarpong', email: 'efua@demo.com', category: CreativeCategory.FASHION_DESIGNER, tagline: 'Contemporary African Fashion', location: 'Accra, Ghana' },
    { name: 'Kofi Agyeman', email: 'kofi@demo.com', category: CreativeCategory.ILLUSTRATOR, tagline: 'Digital & Traditional Illustration', location: 'Takoradi, Ghana' },
    { name: 'Nana Ama Darko', email: 'nana@demo.com', category: CreativeCategory.MOTION_DESIGNER, tagline: 'Motion Graphics & Animation', location: 'Accra, Ghana' },
    { name: 'Yaw Boateng', email: 'yaw@demo.com', category: CreativeCategory.VIDEOGRAPHER, tagline: 'Cinematic Stories', location: 'Tema, Ghana' },
    { name: 'Abena Osei', email: 'abena@demo.com', category: CreativeCategory.MAKEUP_ARTIST, tagline: 'Beauty & Glam', location: 'Accra, Ghana' },
    { name: 'Kwesi Appiah', email: 'kwesi@demo.com', category: CreativeCategory.MUSIC_PRODUCER, tagline: 'Afrobeats & Beyond', location: 'Accra, Ghana' },
  ];

  const password = await bcrypt.hash('demo123456', 12);

  for (const creative of creatives) {
    const user = await prisma.user.upsert({
      where: { email: creative.email },
      update: {},
      create: {
        email: creative.email,
        name: creative.name,
        hashedPassword: password,
        role: UserRole.CREATIVE,
        emailVerified: new Date(),
        creativeProfile: {
          create: {
            slug: slugify(creative.name),
            displayName: creative.name,
            category: creative.category,
            tagline: creative.tagline,
            about: `${creative.name} is a talented ${creative.category.toLowerCase().replace('_', ' ')} based in ${creative.location}. With years of experience, they bring creativity and passion to every project.`,
            location: creative.location,
            skills: ['Creative Direction', 'Digital Art', 'Branding'],
            availableForHire: true,
          },
        },
      },
    });

    // Create sample posts for each creative
    for (let i = 0; i < 3; i++) {
      await prisma.post.create({
        data: {
          userId: user.id,
          title: `${creative.name}'s Work #${i + 1}`,
          description: `A showcase piece by ${creative.name} demonstrating their expertise in ${creative.category.toLowerCase().replace('_', ' ')}.`,
          slug: `${slugify(creative.name)}-work-${i + 1}`,
          category: creative.category,
          tags: [creative.category.toLowerCase(), 'portfolio'],
          media: {
            create: {
              url: `https://picsum.photos/seed/${user.id}-${i}/800/600`,
              type: 'IMAGE',
              width: 800,
              height: 600,
            },
          },
        },
      });
    }

    // Create sample products
    await prisma.product.create({
      data: {
        userId: user.id,
        title: `${creative.category.replace('_', ' ')} Starter Pack`,
        slug: `${slugify(creative.name)}-starter-pack`,
        description: `A curated collection of ${creative.category.toLowerCase().replace('_', ' ')} resources to kickstart your project.`,
        type: ProductType.DIGITAL,
        price: Math.floor(Math.random() * 50 + 10),
        category: creative.category,
        tags: [creative.category.toLowerCase(), 'starter', 'digital'],
        images: ['https://picsum.photos/seed/product-' + user.id + '/600/400'],
      },
    });

    console.log(`✅ Created creative: ${creative.name}`);
  }

  // ─── Sample consumer users ───
  const consumers = [
    { name: 'Akua Owusu', email: 'akua@demo.com' },
    { name: 'Kojo Mensah', email: 'kojo@demo.com' },
    { name: 'Ama Serwaa', email: 'ama@demo.com' },
  ];

  for (const consumer of consumers) {
    await prisma.user.upsert({
      where: { email: consumer.email },
      update: {},
      create: {
        email: consumer.email,
        name: consumer.name,
        hashedPassword: password,
        role: UserRole.CONSUMER,
        emailVerified: new Date(),
      },
    });
    console.log(`✅ Created consumer: ${consumer.name}`);
  }

  console.log('\n🎉 Database seeded successfully!');
  console.log('\nDemo Credentials:');
  console.log('  Admin:    admin@creativehub.com / admin123456');
  console.log('  Creative: adwoa@demo.com / demo123456');
  console.log('  Consumer: akua@demo.com / demo123456');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });