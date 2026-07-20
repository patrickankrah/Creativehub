import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma/client';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q') || '';
    const type = searchParams.get('type') || 'all'; // all, creatives, posts, products
    const limit = parseInt(searchParams.get('limit') || '10');

    if (!query.trim()) {
      return NextResponse.json({ success: true, data: { creatives: [], posts: [], products: [] } });
    }

    const results: any = {};

    if (type === 'all' || type === 'creatives') {
      results.creatives = await prisma.creativeProfile.findMany({
        where: {
          OR: [
            { displayName: { contains: query, mode: 'insensitive' } },
            { tagline: { contains: query, mode: 'insensitive' } },
            { skills: { hasSome: [query.toLowerCase()] } },
          ],
        },
        take: limit,
        include: {
          user: { select: { id: true, name: true, image: true } },
        },
      });
    }

    if (type === 'all' || type === 'posts') {
      results.posts = await prisma.post.findMany({
        where: {
          visibility: 'PUBLIC',
          OR: [
            { title: { contains: query, mode: 'insensitive' } },
            { description: { contains: query, mode: 'insensitive' } },
            { tags: { hasSome: [query.toLowerCase()] } },
          ],
        },
        take: limit,
        include: {
          user: {
            select: { id: true, name: true, image: true,
              creativeProfile: { select: { slug: true, displayName: true, isVerified: true, category: true } } },
          },
          media: { take: 1, orderBy: { order: 'asc' } },
        },
      });
    }

    if (type === 'all' || type === 'products') {
      results.products = await prisma.product.findMany({
        where: {
          isActive: true,
          OR: [
            { title: { contains: query, mode: 'insensitive' } },
            { description: { contains: query, mode: 'insensitive' } },
            { tags: { hasSome: [query.toLowerCase()] } },
          ],
        },
        take: limit,
        include: {
          user: {
            select: { id: true, name: true, image: true,
              creativeProfile: { select: { slug: true, displayName: true, isVerified: true, category: true } } },
          },
        },
      });
    }

    return NextResponse.json({ success: true, data: results });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json({ success: false, error: 'Search failed' }, { status: 500 });
  }
}
