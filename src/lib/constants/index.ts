export const APP_NAME = 'CreativeHub';
export const APP_DESCRIPTION = 'Discover, connect, and collaborate with Africa\'s most talented creatives';
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

export const CATEGORIES = [
  'PHOTOGRAPHER', 'DJ', 'GRAPHIC_DESIGNER', 'MOTION_DESIGNER', 'PAINTER',
  'VIDEOGRAPHER', 'ILLUSTRATOR', 'MUSIC_PRODUCER', 'FASHION_DESIGNER',
  'ANIMATOR', 'CRAFTSMAN', 'EVENT_DECORATOR', 'MAKEUP_ARTIST', 'CONTENT_CREATOR', 'OTHER',
] as const;

export const CATEGORY_DETAILS: Record<string, { label: string; icon: string; color: string; description: string }> = {
  PHOTOGRAPHER: { label: 'Photographer', icon: '📷', color: '#E74C3C', description: 'Capture moments and tell visual stories' },
  DJ: { label: 'DJ', icon: '🎧', color: '#9B59B6', description: 'Mix beats and create sonic experiences' },
  GRAPHIC_DESIGNER: { label: 'Graphic Designer', icon: '🎨', color: '#3498DB', description: 'Design visuals that communicate and inspire' },
  MOTION_DESIGNER: { label: 'Motion Designer', icon: '🎬', color: '#1ABC9C', description: 'Bring designs to life with motion' },
  PAINTER: { label: 'Painter', icon: '🖌️', color: '#E67E22', description: 'Express creativity through paint and canvas' },
  VIDEOGRAPHER: { label: 'Videographer', icon: '📹', color: '#2C3E50', description: 'Craft compelling video narratives' },
  ILLUSTRATOR: { label: 'Illustrator', icon: '✏️', color: '#F39C12', description: 'Draw and illustrate imaginative worlds' },
  MUSIC_PRODUCER: { label: 'Music Producer', icon: '🎵', color: '#8E44AD', description: 'Produce tracks and sonic landscapes' },
  FASHION_DESIGNER: { label: 'Fashion Designer', icon: '👗', color: '#E91E63', description: 'Design clothing and fashion forward pieces' },
  ANIMATOR: { label: 'Animator', icon: '🎞️', color: '#00BCD4', description: 'Create animated stories and characters' },
  CRAFTSMAN: { label: 'Craftsman', icon: '🔨', color: '#795548', description: 'Handcraft unique and beautiful objects' },
  EVENT_DECORATOR: { label: 'Event Decorator', icon: '🎪', color: '#FF5722', description: 'Transform spaces into memorable experiences' },
  MAKEUP_ARTIST: { label: 'Makeup Artist', icon: '💄', color: '#FF4081', description: 'Enhance beauty through makeup artistry' },
  CONTENT_CREATOR: { label: 'Content Creator', icon: '📱', color: '#4CAF50', description: 'Create engaging digital content' },
  OTHER: { label: 'Other', icon: '⭐', color: '#607D8B', description: 'Other creative disciplines' },
};

export const PRODUCT_TYPES = ['DIGITAL', 'PHYSICAL', 'SERVICE'] as const;

export const ORDER_STATUSES = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED'] as const;

export const BOOKING_STATUSES = ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'] as const;

export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
export const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB
export const MAX_VIDEO_SIZE = 500 * 1024 * 1024; // 500MB

export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
export const ACCEPTED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/quicktime'];
export const ACCEPTED_FILE_TYPES = [...ACCEPTED_IMAGE_TYPES, ...ACCEPTED_VIDEO_TYPES, 'application/pdf', 'application/zip'];

export const PAGINATION = {
  FEED_PAGE_SIZE: 20,
  EXPLORE_PAGE_SIZE: 30,
  MARKETPLACE_PAGE_SIZE: 24,
  SEARCH_PAGE_SIZE: 20,
  MESSAGES_PAGE_SIZE: 50,
  NOTIFICATIONS_PAGE_SIZE: 30,
  ADMIN_PAGE_SIZE: 20,
};

export const PLATFORM_FEE_PERCENT = 10;
export const MIN_WITHDRAWAL_AMOUNT = 10; // USD
export const PAYOUT_PROCESSING_DAYS = 3;
