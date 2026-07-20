import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma/client';
import { authOptions } from '@/lib/auth/config';

// Get user profile
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('id');
    const slug = searchParams.get('slug');
    const session = await getServerSession(authOptions);

    if (!userId && !slug) {
      return NextResponse.json({ success: false, error: 'User ID or slug required' }, { status: 400 });
    }

    const where = userId
      ? { id: userId }
      : { creativeProfile: { slug: slug! } };

    const user = await prisma.user.findFirst({
      where,
      select: {
        id: true, name: true, email: true, image: true, coverImage: true, bio: true, role: true, createdAt: true,
        creativeProfile: true,
        _count: { select: { followers: true, following: true, posts: true, receivedReviews: true } },
        ...(session?.user?.id ? {
        followers: { where: { followerId: session.user.id }, select: { id: true } },
      } : {}),
  },
    });

    if (!user) {
      return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
    }

    const userWithCounts = user as any;
    return NextResponse.json({
    success: true,
    data: {
    ...userWithCounts,
    isFollowing: userWithCounts.followers?.length > 0,
    followers: undefined,
    creativeProfile: userWithCounts.creativeProfile
      ? { ...userWithCounts.creativeProfile, _count: { reviews: userWithCounts._count.receivedReviews } }
      : null,
  },
});
  } catch (error) {
    console.error('User profile error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch profile' }, { status: 500 });
  }
}

// Follow / Unfollow

// Follow / Unfollow
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { action, targetId } = await req.json();

    if (session.user.id === targetId) {
      return NextResponse.json({ success: false, error: 'Cannot follow yourself' }, { status: 400 });
    }

    if (action === 'follow') {
      await prisma.follow.create({
        data: { followerId: session.user.id, followingId: targetId },
      });

      await prisma.notification.create({
        data: {
          userId: targetId,
          type: 'FOLLOW',
          title: 'New Follower',
          message: `${session.user.name || 'Someone'} started following you`,
          data: { followerId: session.user.id },
        },
      });
    } else {
      await prisma.follow.deleteMany({
        where: { followerId: session.user.id, followingId: targetId },
      });
    }

    return NextResponse.json({ success: true, data: { action } });
  } catch (error) {
    console.error('Follow error:', error);
    return NextResponse.json({ success: false, error: 'Action failed' }, { status: 500 });
  }
}
