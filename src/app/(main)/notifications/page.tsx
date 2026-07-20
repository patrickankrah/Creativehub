'use client';

import { useState, useEffect } from 'react';
import { Heart, MessageSquare, UserPlus, ShoppingBag, Star, Bell, CheckCheck, Loader2 } from 'lucide-react';
import { cn, timeAgo } from '@/lib/utils';
import type { NotificationData } from '@/types';

const ICON_MAP: Record<string, typeof Heart> = {
  LIKE: Heart, COMMENT: MessageSquare, FOLLOW: UserPlus,
  ORDER: ShoppingBag, REVIEW: Star, MESSAGE: MessageSquare,
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/notifications');
        const data = await res.json();
        if (data.success) setNotifications(data.data.notifications);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const markAllRead = async () => {
    try {
      await fetch('/api/notifications', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ markAll: true }) });
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-stone-900 dark:text-white">Notifications</h1>
        {notifications.some((n) => !n.isRead) && (
          <button onClick={markAllRead} className="flex items-center gap-1.5 text-sm text-brand-500 hover:text-brand-600 font-medium">
            <CheckCheck size={16} /> Mark all read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-20">
          <Bell className="w-16 h-16 text-stone-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No notifications</h3>
          <p className="text-stone-500">You&apos;re all caught up!</p>
        </div>
      ) : (
        <div className="space-y-1">
          {notifications.map((notif) => {
            const Icon = ICON_MAP[notif.type] || Bell;
            return (
              <div
                key={notif.id}
                className={cn(
                  'flex items-start gap-3 p-4 rounded-xl transition-colors',
                  notif.isRead ? 'bg-white dark:bg-stone-900' : 'bg-brand-50/50 dark:bg-brand-500/5'
                )}
              >
                <div className={cn('w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0', notif.isRead ? 'bg-stone-100 dark:bg-stone-800' : 'bg-brand-100 dark:bg-brand-900')}>
                  <Icon size={18} className={notif.isRead ? 'text-stone-500' : 'text-brand-500'} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-stone-700 dark:text-stone-300">{notif.message}</p>
                  <span className="text-xs text-stone-400 mt-1">{timeAgo(notif.createdAt)}</span>
                </div>
                {!notif.isRead && <div className="w-2 h-2 bg-brand-500 rounded-full mt-2 flex-shrink-0" />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
