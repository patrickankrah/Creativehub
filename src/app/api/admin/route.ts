import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma/client';
import { authOptions } from '@/lib/auth/config';

// Admin middleware check
async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id || session.user.role !== 'ADMIN') return null;
  return session;
}

// Admin dashboard stats
export async function GET(req: NextRequest) {
  try {
    const session = await requireAdmin();
    if (!session) return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });

    const { searchParams } = new URL(req.url);
    const action = searchParams.get('action') || 'stats';

    if (action === 'stats') {
      const [totalUsers, totalCreatives, totalProducts, totalOrders, totalRevenue, pendingReports, recentUsers] =
        await Promise.all([
          prisma.user.count(),
          prisma.user.count({ where: { role: 'CREATIVE' } }),
          prisma.product.count({ where: { isActive: true } }),
          prisma.order.count(),
          prisma.order.aggregate({ _sum: { total: true }, where: { paymentStatus: 'COMPLETED' } }),
          prisma.report.count({ where: { status: 'PENDING' } }),
          prisma.user.findMany({ take: 10, orderBy: { createdAt: 'desc' }, select: { id: true, name: true, email: true, role: true, image: true, createdAt: true } }),
        ]);

      return NextResponse.json({
        success: true,
        data: {
          totalUsers, totalCreatives, totalProducts, totalOrders,
          totalRevenue: Number(totalRevenue._sum.total || 0),
          pendingReports, recentUsers,
        },
      });
    }

    if (action === 'users') {
      const page = parseInt(searchParams.get('page') || '1');
      const role = searchParams.get('role');
      const where: any = {};
      if (role) where.role = role;

      const [users, total] = await Promise.all([
        prisma.user.findMany({
          where,
          skip: (page - 1) * 20,
          take: 20,
          orderBy: { createdAt: 'desc' },
          select: { id: true, name: true, email: true, image: true, role: true, isActive: true, isBanned: true, createdAt: true, _count: { select: { posts: true, products: true, orders: true } } },
        }),
        prisma.user.count({ where }),
      ]);

      return NextResponse.json({ success: true, data: { items: users, total, page, totalPages: Math.ceil(total / 20) } });
    }

    if (action === 'reports') {
      const reports = await prisma.report.findMany({
        orderBy: { createdAt: 'desc' },
        take: 50,
        include: { reporter: { select: { id: true, name: true, image: true } } },
      });
      return NextResponse.json({ success: true, data: reports });
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Admin error:', error);
    return NextResponse.json({ success: false, error: 'Admin action failed' }, { status: 500 });
  }
}

// Admin actions (ban, unban, delete, etc.)
export async function POST(req: NextRequest) {
  try {
    const session = await requireAdmin();
    if (!session) return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });

    const { action, targetId, data } = await req.json();

    switch (action) {
      case 'ban_user':
        await prisma.user.update({ where: { id: targetId }, data: { isBanned: true } });
        break;
      case 'unban_user':
        await prisma.user.update({ where: { id: targetId }, data: { isBanned: false } });
        break;
      case 'deactivate_user':
        await prisma.user.update({ where: { id: targetId }, data: { isActive: false } });
        break;
      case 'change_role':
        await prisma.user.update({ where: { id: targetId }, data: { role: data.role } });
        break;
      case 'resolve_report':
        await prisma.report.update({ where: { id: targetId }, data: { status: data.status, resolvedBy: session.user.id, resolvedAt: new Date() } });
        break;
      case 'delete_post':
        await prisma.post.delete({ where: { id: targetId } });
        break;
      case 'delete_product':
        await prisma.product.update({ where: { id: targetId }, data: { isActive: false } });
        break;
      default:
        return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: `Action ${action} completed` });
  } catch (error) {
    console.error('Admin action error:', error);
    return NextResponse.json({ success: false, error: 'Action failed' }, { status: 500 });
  }
}
