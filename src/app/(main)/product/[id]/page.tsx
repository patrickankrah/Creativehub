'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ShoppingCart, Heart, Share2, Star, Download, Eye,
  BadgeCheck, ChevronLeft, ChevronRight, Loader2,
  Package, Truck, Shield,
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { useCartStore } from '@/lib/store';
import toast from 'react-hot-toast';

interface ProductDetail {
  id: string;
  title: string;
  description: string;
  price: number;
  comparePrice?: number;
  type: string;
  images: { url: string }[];
  category: string;
  tags: string[];
  downloadUrl?: string;
  _count: { orderItems: number; reviews: number };
  averageRating: number;
  creativeProfile: {
    user: { id: string; name: string; image: string | null; slug: string };
    isVerified: boolean;
    category: string;
  };
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [saved, setSaved] = useState(false);
  const [savingLoading, setSavingLoading] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`/api/products?id=${id}`);
        const data = await res.json();
        if (data.success) setProduct(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return <div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>;
  }

  if (!product) {
    return <div className="text-center py-20"><h2 className="text-2xl font-bold">Product not found</h2></div>;
  }

  const discount = product.comparePrice ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100) : 0;

  const handleSave = async () => {
  if (!product) return;
  setSavingLoading(true);
  try {
    const res = await fetch('/api/saved', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: product.id }),
    });
    const data = await res.json();
    if (data.success) {
      setSaved(data.data.saved);
      toast.success(data.data.saved ? 'Saved!' : 'Removed from saved');
    }
  } catch {
    toast.error('Something went wrong');
  } finally {
    setSavingLoading(false);
  }
};

const handleShare = async () => {
  const url = window.location.href;
  try {
    if (navigator.share) {
      await navigator.share({ title: product?.title, url });
    } else {
      await navigator.clipboard.writeText(url);
      toast.success('Link copied to clipboard!');
    }
  } catch {
    // user cancelled share, ignore
  }
};

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      title: product.title,
      price: product.price,
      image: product.images[0]?.url || '',
      quantity,
      creativeId: product.creativeProfile.user.id,
      creativeName: product.creativeProfile.user.name,
    });
    toast.success('Added to cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Images */}
        <div>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-stone-100 dark:bg-stone-800">
            {product.images[activeImage] ? (
              <img src={product.images[activeImage].url} alt={product.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center"><Package className="w-16 h-16 text-stone-300" /></div>
            )}
            {product.images.length > 1 && (
              <>
                <button onClick={() => setActiveImage((p) => (p > 0 ? p - 1 : product.images.length - 1))} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow hover:bg-white transition-colors">
                  <ChevronLeft size={20} />
                </button>
                <button onClick={() => setActiveImage((p) => (p < product.images.length - 1 ? p + 1 : 0))} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow hover:bg-white transition-colors">
                  <ChevronRight size={20} />
                </button>
              </>
            )}
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-coral-500 text-white text-xs font-bold px-3 py-1 rounded-full">-{discount}%</span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 mt-3 overflow-x-auto">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImage(i)} className={cn('w-16 h-16 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-colors', activeImage === i ? 'border-brand-500' : 'border-transparent opacity-60 hover:opacity-100')}>
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="badge badge-brand">{product.type.replace('_', ' ')}</span>
            <span className="badge badge-default">{product.category.replace('_', ' ')}</span>
          </div>

          <h1 className="text-3xl font-display font-bold text-stone-900 dark:text-white mb-2">{product.title}</h1>

          {/* Creator */}
          <Link href={`/creative/${product.creativeProfile.user.slug}`} className="inline-flex items-center gap-2 mb-4 text-sm text-stone-600 hover:text-brand-500 transition-colors">
            <div className="w-7 h-7 rounded-full bg-stone-200 overflow-hidden">
              {product.creativeProfile.user.image ? (
                <img src={product.creativeProfile.user.image} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs font-bold text-stone-400">{product.creativeProfile.user.name[0]}</div>
              )}
            </div>
            <span>{product.creativeProfile.user.name}</span>
            {product.creativeProfile.isVerified && <BadgeCheck size={14} className="text-brand-500" />}
          </Link>

          {/* Rating */}
          {product._count.reviews > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} className={cn(s <= Math.round(product.averageRating) ? 'text-gold-500 fill-gold-500' : 'text-stone-300')} />
                ))}
              </div>
              <span className="text-sm font-medium">{product.averageRating.toFixed(1)}</span>
              <span className="text-sm text-stone-500">({product._count.reviews} reviews)</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold text-stone-900 dark:text-white">{formatCurrency(product.price)}</span>
            {product.comparePrice && (
              <span className="text-lg text-stone-400 line-through">{formatCurrency(product.comparePrice)}</span>
            )}
          </div>

          {/* Description */}
          <p className="text-stone-600 dark:text-stone-400 mb-6 whitespace-pre-wrap">{product.description}</p>

          {/* Tags */}
          {product.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {product.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full text-xs bg-stone-100 dark:bg-stone-800 text-stone-500">{tag}</span>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="space-y-3 mb-6">
            {product.type === 'DIGITAL' ? (
              <button onClick={handleAddToCart} className="btn-brand w-full justify-center py-3.5 text-base">
                <Download size={20} />
                {product.price > 0 ? `Buy Now — ${formatCurrency(product.price)}` : 'Download Free'}
              </button>
            ) : (
              <div className="flex gap-3">
                <div className="flex items-center border border-stone-200 dark:border-stone-700 rounded-xl overflow-hidden">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-3 hover:bg-stone-100 dark:hover:bg-stone-800">−</button>
                  <span className="px-4 py-3 text-sm font-medium min-w-[3rem] text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-3 hover:bg-stone-100 dark:hover:bg-stone-800">+</button>
                </div>
                <button onClick={handleAddToCart} className="btn-brand flex-1 justify-center py-3.5 text-base">
                  <ShoppingCart size={20} /> Add to Cart
                </button>
              </div>
            )}
            <div className="flex gap-3">
              <button onClick={handleSave} disabled={savingLoading} className={cn('btn-outline flex-1 justify-center', saved && 'bg-brand-50 border-brand-500 text-brand-600')}>
                <Heart size={18} className={saved ? 'fill-brand-500' : ''} /> {saved ? 'Saved' : 'Save'}
              </button>
              <button onClick={handleShare} className="btn-outline flex-1 justify-center"><Share2 size={18} /> Share</button>
            </div>
          </div>

          {/* Trust signals */}
          <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-stone-50 dark:bg-stone-800/50">
            <div className="text-center">
              <Shield className="w-5 h-5 mx-auto mb-1 text-teal-500" />
              <div className="text-xs text-stone-500">Secure Payment</div>
            </div>
            <div className="text-center">
              <Download className="w-5 h-5 mx-auto mb-1 text-brand-500" />
              <div className="text-xs text-stone-500">Instant Download</div>
            </div>
            <div className="text-center">
              <Eye className="w-5 h-5 mx-auto mb-1 text-violet-500" />
              <div className="text-xs text-stone-500">{formatCurrency(0)} Refund</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
