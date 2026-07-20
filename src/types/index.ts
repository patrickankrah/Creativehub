import {
  UserRole,
  CreativeCategory,
  ProductType,
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  BookingStatus,
  NotificationType,
  MediaType,
  ContentVisibility,
} from '@prisma/client';

// Re-export enums
export {
  UserRole,
  CreativeCategory,
  ProductType,
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  BookingStatus,
  NotificationType,
  MediaType,
  ContentVisibility,
};

// ─── User Types ──────────────────────────────────────────

export interface UserProfile {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  coverImage: string | null;
  bio: string | null;
  role: UserRole;
  creativeProfile: CreativeProfileData | null;
  _count: {
    followers: number;
    following: number;
    posts: number;
  };
  isFollowing?: boolean;
}

export interface CreativeProfileData {
  id: string;
  slug: string;
  displayName: string;
  tagline: string | null;
  about: string | null;
  category: CreativeCategory;
  subcategories: string[];
  skills: string[];
  location: string | null;
  website: string | null;
  socialLinks: SocialLinks | null;
  isVerified: boolean;
  isFeatured: boolean;
  hourlyRate: number | null;
  currency: string;
  availableForHire: boolean;
  rating: number;
  reviewCount: number;
  totalViews: number;
  totalLikes: number;
}

export interface SocialLinks {
  twitter?: string;
  instagram?: string;
  linkedin?: string;
  behance?: string;
  dribbble?: string;
  github?: string;
  youtube?: string;
  tiktok?: string;
}

// ─── Post Types ──────────────────────────────────────────

export interface PostData {
  id: string;
  title: string;
  description: string | null;
  slug: string;
  category: CreativeCategory;
  tags: string[];
  visibility: ContentVisibility;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  shareCount: number;
  createdAt: string;
  user: PostUser;
  media: PostMediaData[];
  isLiked?: boolean;
  isSaved?: boolean;
}

export interface PostUser {
  id: string;
  name: string | null;
  image: string | null;
  creativeProfile: {
    slug: string;
    displayName: string;
    isVerified: boolean;
    category: CreativeCategory;
  } | null;
}

export interface PostMediaData {
  id: string;
  url: string;
  type: MediaType;
  width: number | null;
  height: number | null;
  order: number;
}

// ─── Product Types ───────────────────────────────────────

export interface ProductData {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDesc: string | null;
  type: ProductType;
  price: number;
  comparePrice: number | null;
  currency: string;
  category: CreativeCategory;
  tags: string[];
  images: ProductImage[];
  previewUrl: string | null;
  stock: number | null;
  sold: number;
  isActive: boolean;
  isFree: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
  user: PostUser;
}

export interface ProductImage {
  url: string;
  alt?: string;
}

// ─── Order Types ─────────────────────────────────────────

export interface OrderData {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  subtotal: number;
  tax: number;
  total: number;
  currency: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  createdAt: string;
  items: OrderItemData[];
}

export interface OrderItemData {
  id: string;
  quantity: number;
  unitPrice: number;
  total: number;
  product: {
    id: string;
    title: string;
    images: ProductImage[];
  };
}

// ─── Conversation & Message Types ────────────────────────

export interface ConversationData {
  id: string;
  lastMessage: string | null;
  lastActivity: string;
  participants: ConversationParticipantData[];
  unreadCount?: number;
}

export interface ConversationParticipantData {
  user: {
    id: string;
    name: string | null;
    image: string | null;
    creativeProfile: { displayName: string } | null;
  };
}

export interface MessageData {
  id: string;
  content: string;
  senderId: string;
  receiverId: string;
  isRead: boolean;
  createdAt: string;
  attachments: MessageAttachment[] | null;
}

export interface MessageAttachment {
  url: string;
  name: string;
  type: string;
  size: number;
}

// ─── Notification Types ──────────────────────────────────

export interface NotificationData {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  data: Record<string, unknown> | null;
  isRead: boolean;
  createdAt: string;
}

// ─── Booking Types ───────────────────────────────────────

export interface BookingData {
  id: string;
  status: BookingStatus;
  date: string;
  endDate: string | null;
  notes: string | null;
  price: number;
  currency: string;
  service: {
    title: string;
    category: CreativeCategory;
  };
  client: { id: string; name: string | null; image: string | null };
  creative: { id: string; name: string | null; image: string | null };
}

// ─── Dashboard Analytics ─────────────────────────────────

export interface DashboardStats {
  totalViews: number;
  totalLikes: number;
  totalFollowers: number;
  totalEarnings: number;
  totalOrders: number;
  recentOrders: OrderData[];
  topPosts: PostData[];
  earningsChart: ChartDataPoint[];
  viewsChart: ChartDataPoint[];
}

export interface ChartDataPoint {
  label: string;
  value: number;
}

// ─── API Response Types ──────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasMore: boolean;
}

// ─── Search & Filter ─────────────────────────────────────

export interface SearchFilters {
  query?: string;
  category?: CreativeCategory;
  type?: ProductType;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'latest' | 'popular' | 'price_asc' | 'price_desc' | 'rating';
  page?: number;
  pageSize?: number;
}

// ─── Category Display ────────────────────────────────────

export const CATEGORY_LABELS: Record<CreativeCategory, string> = {
  PHOTOGRAPHER: 'Photographer',
  DJ: 'DJ',
  GRAPHIC_DESIGNER: 'Graphic Designer',
  MOTION_DESIGNER: 'Motion Designer',
  PAINTER: 'Painter',
  VIDEOGRAPHER: 'Videographer',
  ILLUSTRATOR: 'Illustrator',
  MUSIC_PRODUCER: 'Music Producer',
  FASHION_DESIGNER: 'Fashion Designer',
  ANIMATOR: 'Animator',
  CRAFTSMAN: 'Craftsman',
  EVENT_DECORATOR: 'Event Decorator',
  MAKEUP_ARTIST: 'Makeup Artist',
  CONTENT_CREATOR: 'Content Creator',
  OTHER: 'Other',
};

export const CATEGORY_ICONS: Record<CreativeCategory, string> = {
  PHOTOGRAPHER: '📸',
  DJ: '🎧',
  GRAPHIC_DESIGNER: '🎨',
  MOTION_DESIGNER: '🎬',
  PAINTER: '🖌️',
  VIDEOGRAPHER: '🎥',
  ILLUSTRATOR: '✏️',
  MUSIC_PRODUCER: '🎵',
  FASHION_DESIGNER: '👗',
  ANIMATOR: '🎞️',
  CRAFTSMAN: '🔨',
  EVENT_DECORATOR: '🎊',
  MAKEUP_ARTIST: '💄',
  CONTENT_CREATOR: '📱',
  OTHER: '✨',
};
