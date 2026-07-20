import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma/client';
import { authOptions } from '@/lib/auth/config';
import { createPostSchema } from '@/lib/validators/schemas';
import { generateUniqueSlug } from '@/lib/utils';

// Create post
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const validated = createPostSchema.parse(body);
    const slug = generateUniqueSlug(validated.title);

    const post = await prisma.post.create({
      data: {
        userId: session.user.id,
        title: validated.title,
        description: validated.description,
        slug,
        category: validated.category as any,
        tags: validated.tags || [],
        visibility: validated.visibility as any,
        media: {
          create: validated.media.map((m, i) => ({
            url: m.url,
            publicId: m.publicId,
            type: m.type as any,
            width: m.width,
            height: m.height,
            order: m.order ?? i,
          })),
        },
      },
      include: {
        user: {
          select: {
            id: true, name: true, image: true,
            creativeProfile: { select: { slug: true, displayName: true, isVerified: true, category: true } },
          },
        },
        media: { orderBy: { order: 'asc' } },
      },
    });

    return NextResponse.json({ success: true, data: post }, { status: 201 });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json({ success: false, error: error.errors[0].message }, { status: 400 });
    }
    console.error('Create post error:', error);
    return NextResponse.json({ success: false, error: 'Failed to create post' }, { status: 500 });
  }
}
