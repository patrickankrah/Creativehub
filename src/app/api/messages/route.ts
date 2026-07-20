import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma/client';
import { authOptions } from '@/lib/auth/config';

// Get conversations
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const conversations = await prisma.conversation.findMany({
      where: { participants: { some: { userId: session.user.id } } },
      orderBy: { lastActivity: 'desc' },
      include: {
        participants: {
          include: {
            user: {
              select: { id: true, name: true, image: true, creativeProfile: { select: { displayName: true } } },
            },
          },
        },
        messages: { take: 1, orderBy: { createdAt: 'desc' } },
      },
    });

    // Count unread messages per conversation
    const formatted = await Promise.all(
      conversations.map(async (conv) => {
        const unreadCount = await prisma.message.count({
          where: { conversationId: conv.id, receiverId: session.user.id, isRead: false },
        });
        return { ...conv, unreadCount };
      })
    );

    return NextResponse.json({ success: true, data: formatted });
  } catch (error) {
    console.error('Messages error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch conversations' }, { status: 500 });
  }
}

// Send message (creates conversation if needed)
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { receiverId, content, attachments } = await req.json();

    if (!receiverId || !content?.trim()) {
      return NextResponse.json({ success: false, error: 'Receiver and content are required' }, { status: 400 });
    }

    // Find or create conversation
    let conversation = await prisma.conversation.findFirst({
      where: {
        AND: [
          { participants: { some: { userId: session.user.id } } },
          { participants: { some: { userId: receiverId } } },
        ],
      },
    });

    if (!conversation) {
      conversation = await prisma.conversation.create({
        data: {
          participants: {
            create: [{ userId: session.user.id }, { userId: receiverId }],
          },
        },
      });
    }

    const message = await prisma.message.create({
      data: {
        conversationId: conversation.id,
        senderId: session.user.id,
        receiverId,
        content: content.trim(),
        attachments: attachments || undefined,
      },
    });

    // Update conversation last activity
    await prisma.conversation.update({
      where: { id: conversation.id },
      data: { lastMessage: content.trim(), lastActivity: new Date() },
    });

    // Create notification
    await prisma.notification.create({
      data: {
        userId: receiverId,
        type: 'MESSAGE',
        title: 'New Message',
        message: `${session.user.name || 'Someone'} sent you a message`,
        data: { conversationId: conversation.id, messageId: message.id },
      },
    });

    return NextResponse.json({ success: true, data: message }, { status: 201 });
  } catch (error) {
    console.error('Send message error:', error);
    return NextResponse.json({ success: false, error: 'Failed to send message' }, { status: 500 });
  }
}
