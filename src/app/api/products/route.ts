import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma/client';
import { authOptions } from '@/lib/auth/config';
import { createProductSchema } from '@/lib/validators/schemas';
import { generateUniqueSlug } from '@/lib/utils';

// List products
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const singleId = searchParams.get('id');
    if (singleId) {
      const product = await prisma.product.findUnique({
        where: { id: singleId },
        include: {
          user: {
            select: {
              id: true, name: true, image: true,
              creativeProfile: { select: { slug: true, displayName: true, isVerified: true, category: true } },
            },
          },
          reviews: { select: { rating: true } },
          _count: { select: { orderItems: true, reviews: true } },
        },
      });
      if (!product) {
        return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
      }
      const productAny = product as any;
      const avgRating = productAny.reviews.length > 0
        ? productAny.reviews.reduce((sum: number, r: any) => sum + r.rating, 0) / productAny.reviews.length
        : 0;
      const imagesAsObjects = (Array.isArray(productAny.images) ? productAny.images : []).map((url: string) => ({ url }));
      return NextResponse.json({
        success: true,
        data: {
          ...productAny,
          images: imagesAsObjects,
          averageRating: avgRating,
          creativeProfile: {
            user: productAny.user,
            isVerified: productAny.user.creativeProfile?.isVerified ?? false,
            category: productAny.user.creativeProfile?.category ?? productAny.category,
          },
          reviews: undefined,
        },
      });
    }
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = parseInt(searchParams.get('pageSize') || '20');
    const category = searchParams.get('category');
    const type = searchParams.get('type');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const sortBy = searchParams.get('sortBy') || 'latest';
    const query = searchParams.get('q');

    const where: any = { isActive: true };
    if (category) where.category = category;
    if (type) where.type = type;
    if (minPrice) where.price = { ...where.price, gte: parseFloat(minPrice) };
    if (maxPrice) where.price = { ...where.price, lte: parseFloat(maxPrice) };
    if (query) {
      where.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
        { tags: { hasSome: [query.toLowerCase()] } },
      ];
    }

    const orderBy: any =
      sortBy === 'popular' ? { sold: 'desc' }
      : sortBy === 'price_asc' ? { price: 'asc' }
      : sortBy === 'price_desc' ? { price: 'desc' }
      : sortBy === 'rating' ? { rating: 'desc' }
      : { createdAt: 'desc' };

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip: (page - 1) * pageSize,
        take: pageSize,
        include: {
          user: {
            select: {
              id: true, name: true, image: true,
              creativeProfile: { select: { slug: true, displayName: true, isVerified: true, category: true } },
            },
          },
        },
      }),
      prisma.product.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: { items: products, total, page, pageSize, totalPages: Math.ceil(total / pageSize), hasMore: page * pageSize < total },
    });
  } catch (error) {
    console.error('Products error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch products' }, { status: 500 });
  }
}

// Create product
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id || session.user.role !== 'CREATIVE') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const validated = createProductSchema.parse(body);
    const slug = generateUniqueSlug(validated.title);

    const product = await prisma.product.create({
      data: {
        userId: session.user.id,
        title: validated.title,
        slug,
        description: validated.description,
        shortDesc: validated.shortDesc,
        type: validated.type as any,
        price: validated.price,
        comparePrice: validated.comparePrice,
        currency: validated.currency,
        category: validated.category as any,
        tags: validated.tags || [],
        images: validated.images as any,
        files: validated.files as any,
        stock: validated.stock,
        isFree: validated.isFree,
      },
    });

    return NextResponse.json({ success: true, data: product }, { status: 201 });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json({ success: false, error: error.errors[0].message }, { status: 400 });
    }
    console.error('Create product error:', error);
    return NextResponse.json({ success: false, error: 'Failed to create product' }, { status: 500 });
  }
}
