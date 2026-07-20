import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma/client';
import { authOptions } from '@/lib/auth/config';

// List current user's saved posts/products
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const savedItems = await prisma.savedItem.findMany({
      where: { userId: session.user.id },
      include: {
        post: { include: { media: { orderBy: { order: 'asc' } }, user: { select: { id: true, name: true, image: true } } } },
        product: { include: { user: { select: { id: true, name: true, image: true } } } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      success: true,
      data: {
        posts: savedItems.filter((s) => s.post).map((s) => s.post),
        products: savedItems.filter((s) => s.product).map((s) => s.product),
      },
    });
  } catch (error) {
    console.error('Saved items error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch saved items' }, { status: 500 });
  }
}

// Toggle save/unsave for a post or product
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { postId, productId } = await req.json();
    if (!postId && !productId) {
      return NextResponse.json({ success: false, error: 'postId or productId required' }, { status: 400 });
    }

    const where = postId
      ? { userId_postId: { userId: session.user.id, postId } }
      : { userId_productId: { userId: session.user.id, productId } };

    const existing = await prisma.savedItem.findUnique({ where: where as any });

    if (existing) {
      await prisma.savedItem.delete({ where: { id: existing.id } });
      return NextResponse.json({ success: true, data: { saved: false } });
    } else {
      await prisma.savedItem.create({
        data: { userId: session.user.id, postId: postId || null, productId: productId || null },
      });
      return NextResponse.json({ success: true, data: { saved: true } });
    }
  } catch (error) {
    console.error('Toggle save error:', error);
    return NextResponse.json({ success: false, error: 'Failed to toggle save' }, { status: 500 });
  }
}