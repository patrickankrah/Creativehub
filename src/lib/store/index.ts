import { create } from 'zustand';
import { ConversationData, NotificationData, PostData } from '@/types';

// ─── UI Store ────────────────────────────────────────────

interface UIState {
  sidebarOpen: boolean;
  mobileMenuOpen: boolean;
  searchOpen: boolean;
  createModalOpen: boolean;
  uploadModalOpen: boolean;
  theme: 'light' | 'dark';
  toggleSidebar: () => void;
  toggleMobileMenu: () => void;
  toggleSearch: () => void;
  setCreateModalOpen: (open: boolean) => void;
  setUploadModalOpen: (open: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  mobileMenuOpen: false,
  searchOpen: false,
  createModalOpen: false,
  uploadModalOpen: false,
  theme: 'light',
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleMobileMenu: () => set((s) => ({ mobileMenuOpen: !s.mobileMenuOpen })),
  toggleSearch: () => set((s) => ({ searchOpen: !s.searchOpen })),
  setCreateModalOpen: (open) => set({ createModalOpen: open }),
  setUploadModalOpen: (open) => set({ uploadModalOpen: open }),
  setTheme: (theme) => set({ theme }),
}));

// ─── Feed Store ──────────────────────────────────────────

interface FeedState {
  posts: PostData[];
  page: number;
  hasMore: boolean;
  isLoading: boolean;
  setPosts: (posts: PostData[]) => void;
  addPosts: (posts: PostData[]) => void;
  updatePost: (id: string, data: Partial<PostData>) => void;
  removePost: (id: string) => void;
  setPage: (page: number) => void;
  setHasMore: (hasMore: boolean) => void;
  setIsLoading: (loading: boolean) => void;
  reset: () => void;
}

export const useFeedStore = create<FeedState>((set) => ({
  posts: [],
  page: 1,
  hasMore: true,
  isLoading: false,
  setPosts: (posts) => set({ posts }),
  addPosts: (posts) => set((s) => ({ posts: [...s.posts, ...posts] })),
  updatePost: (id, data) =>
    set((s) => ({
      posts: s.posts.map((p) => (p.id === id ? { ...p, ...data } : p)),
    })),
  removePost: (id) => set((s) => ({ posts: s.posts.filter((p) => p.id !== id) })),
  setPage: (page) => set({ page }),
  setHasMore: (hasMore) => set({ hasMore }),
  setIsLoading: (isLoading) => set({ isLoading }),
  reset: () => set({ posts: [], page: 1, hasMore: true, isLoading: false }),
}));

// ─── Messaging Store ─────────────────────────────────────

interface MessagingState {
  conversations: ConversationData[];
  activeConversationId: string | null;
  unreadCount: number;
  setConversations: (convs: ConversationData[]) => void;
  setActiveConversation: (id: string | null) => void;
  setUnreadCount: (count: number) => void;
  updateConversation: (id: string, data: Partial<ConversationData>) => void;
}

export const useMessagingStore = create<MessagingState>((set) => ({
  conversations: [],
  activeConversationId: null,
  unreadCount: 0,
  setConversations: (conversations) => set({ conversations }),
  setActiveConversation: (id) => set({ activeConversationId: id }),
  setUnreadCount: (count) => set({ unreadCount: count }),
  updateConversation: (id, data) =>
    set((s) => ({
      conversations: s.conversations.map((c) => (c.id === id ? { ...c, ...data } : c)),
    })),
}));

// ─── Notifications Store ─────────────────────────────────

interface NotificationState {
  notifications: NotificationData[];
  unreadCount: number;
  setNotifications: (notifs: NotificationData[]) => void;
  addNotification: (notif: NotificationData) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  setUnreadCount: (count: number) => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  unreadCount: 0,
  setNotifications: (notifications) => set({ notifications }),
  addNotification: (notif) =>
    set((s) => ({
      notifications: [notif, ...s.notifications],
      unreadCount: s.unreadCount + 1,
    })),
  markAsRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
      unreadCount: Math.max(0, s.unreadCount - 1),
    })),
  markAllAsRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, isRead: true })),
      unreadCount: 0,
    })),
  setUnreadCount: (count) => set({ unreadCount: count }),
}));

// ─── Cart Store ──────────────────────────────────────────

interface CartItem {
  productId: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
  creativeId: string;
  creativeName: string;
}


interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: () => number;
  itemCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (item) =>
    set((s) => {
      const existing = s.items.find((i) => i.productId === item.productId);
      if (existing) {
        return {
          items: s.items.map((i) =>
            i.productId === item.productId ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { items: [...s.items, { ...item, quantity: 1 }] };
    }),
  removeItem: (productId) => set((s) => ({ items: s.items.filter((i) => i.productId !== productId) })),
  updateQuantity: (productId, quantity) =>
    set((s) => ({
      items: quantity <= 0
        ? s.items.filter((i) => i.productId !== productId)
        : s.items.map((i) => (i.productId === productId ? { ...i, quantity } : i)),
    })),
  clearCart: () => set({ items: [] }),
  total: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
  itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
}));
