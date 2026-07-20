'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ProductData } from '@/types';
import { cn, formatCurrency } from '@/lib/utils';
import { useCartStore } from '@/lib/store';
import { Star, ShoppingBag, Download, Heart, BadgeCheck } from 'lucide-react';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: ProductData;
  variant?: 'grid' | 'list';
}

export default function ProductCard({ product, variant = 'grid' }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const rawImage = product.images?.[0] as any;
  const primaryImageUrl = typeof rawImage === 'string' ? rawImage : rawImage?.url;
  const hasDiscount = product.comparePrice && product.comparePrice > product.price;
  const discountPct = hasDiscount
    ? Math.round(((product.comparePrice! - product.price) / product.comparePrice!) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      productId: product.id,
      title: product.title,
      price: product.price,
      image: primaryImageUrl || '',
      quantity: 1,
      creativeId: product.user.id,
      creativeName: product.user.creativeProfile?.displayName || product.user.name || 'Creative',
    });
    toast.success('Added to cart');
  };

  if (variant === 'list') {
    return (
      <Link href={`/product/${product.id}`} className="card flex overflow-hidden group">
        <div className="relative w-48 h-36 flex-shrink-0 bg-surface-100 overflow-hidden">
          {primaryImageUrl && (
            <Image src={primaryImageUrl} alt={product.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
          )}
        </div>
        <div className="flex-1 p-4">
          <h3 className="font-display font-semibold text-surface-900 group-hover:text-brand-600 transition-colors">{product.title}</h3>
          {product.shortDesc && <p className="text-sm text-surface-500 mt-1 line-clamp-2">{product.shortDesc}</p>}
          <div className="flex items-center gap-3 mt-3">
            <span className="font-display font-bold text-lg text-surface-900">
              {product.isFree ? 'Free' : formatCurrency(product.price, product.currency)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-surface-400 line-through">{formatCurrency(product.comparePrice!, product.currency)}</span>
            )}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <div className="group card-elevated overflow-hidden">
      {/* Image */}
      <Link href={`/product/${product.id}`} className="block relative aspect-[4/3] bg-surface-100 overflow-hidden">
        {primaryImageUrl && (
          <Image src={primaryImageUrl} alt={product.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isFree && (
            <span className="badge bg-accent-teal text-white text-[11px] font-bold">FREE</span>
          )}
          {hasDiscount && (
            <span className="badge bg-accent-coral text-white text-[11px] font-bold">-{discountPct}%</span>
          )}
          {product.type === 'DIGITAL' && (
            <span className="badge bg-accent-violet/90 text-white text-[11px]">Digital</span>
          )}
          {product.type === 'SERVICE' && (
            <span className="badge bg-accent-sky/90 text-white text-[11px]">Service</span>
          )}
        </div>

        {/* Quick Action */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center
                             shadow-md hover:bg-white transition-colors">
            <Heart className="w-4 h-4 text-surface-600" />
          </button>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Seller */}
        <Link href={`/creative/${product.user.creativeProfile?.slug || product.user.id}`}
          className="flex items-center gap-2 mb-2">
          {product.user.image && (
            <Image src={product.user.image} alt="" width={20} height={20} className="rounded-full w-5 h-5" />
          )}
          <span className="text-xs font-medium text-surface-500 truncate">
            {product.user.creativeProfile?.displayName || product.user.name}
          </span>
          {product.user.creativeProfile?.isVerified && (
            <BadgeCheck className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />
          )}
        </Link>

        {/* Title */}
        <Link href={`/product/${product.id}`}>
          <h3 className="font-display font-semibold text-sm text-surface-900 line-clamp-2
                         group-hover:text-brand-600 transition-colors leading-snug">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        {product.reviewCount > 0 && (
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={cn('w-3.5 h-3.5',
                  i < Math.round(product.rating) ? 'text-accent-gold fill-accent-gold' : 'text-surface-300')} />
              ))}
            </div>
            <span className="text-xs text-surface-500">({product.reviewCount})</span>
          </div>
        )}

        {/* Price & Action */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-surface-100">
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-surface-900">
              {product.isFree ? 'Free' : formatCurrency(product.price, product.currency)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-surface-400 line-through">
                {formatCurrency(product.comparePrice!, product.currency)}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className="w-9 h-9 bg-brand-500 hover:bg-brand-600 text-white rounded-xl
                             flex items-center justify-center transition-colors shadow-sm
                             hover:shadow-md hover:shadow-brand-500/20"
          >
            {product.type === 'DIGITAL' ? <Download className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}