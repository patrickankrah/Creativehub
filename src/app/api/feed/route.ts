import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma/client';
import { authOptions } from '@/lib/auth/config';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = parseInt(searchParams.get('pageSize') || '20');
    const category = searchParams.get('category');
    const sortBy = searchParams.get('sortBy') || 'latest';
    const query = searchParams.get('q');

    const where: any = { visibility: 'PUBLIC' };
    if (category) where.category = category;
    if (query) {
      where.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
        { tags: { hasSome: [query.toLowerCase()] } },
      ];
    }

    const orderBy: any =
      sortBy === 'popular'
        ? { likeCount: 'desc' }
        : sortBy === 'trending'
        ? { viewCount: 'desc' }
        : { createdAt: 'desc' };

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        orderBy,
        skip: (page - 1) * pageSize,
        take: pageSize,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              image: true,
              creativeProfile: {
                select: { slug: true, displayName: true, isVerified: true, category: true },
              },
            },
          },
          media: { orderBy: { order: 'asc' } },
          ...(session?.user?.id
            ? {
                likes: { where: { userId: session.user.id }, select: { id: true } },
                savedBy: { where: { userId: session.user.id }, select: { id: true } },
              }
            : {}),
        },
      }),
      prisma.post.count({ where }),
    ]);

    const formattedPosts = posts.map((post: any) => ({
      ...post,
      isLiked: post.likes?.length > 0,
      isSaved: post.savedBy?.length > 0,
      likes: undefined,
      savedBy: undefined,
    }));

    return NextResponse.json({
      success: true,
      data: {
        items: formattedPosts,
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize),
        hasMore: page * pageSize < total,
      },
    });
  } catch (error) {
    console.error('Feed error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch feed' }, { status: 500 });
  }
}
