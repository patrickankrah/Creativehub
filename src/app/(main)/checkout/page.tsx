'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCartStore } from '@/lib/store';
import { formatCurrency, cn } from '@/lib/utils';
import { Loader2, CreditCard, Smartphone } from 'lucide-react';
import toast from 'react-hot-toast';

const PAYMENT_METHODS = [
  { value: 'PAYSTACK', label: 'Card / Paystack', icon: CreditCard },
  { value: 'MTN_MOMO', label: 'MTN Mobile Money', icon: Smartphone },
  { value: 'TELECEL_CASH', label: 'Telecel Cash', icon: Smartphone },
  { value: 'AIRTELTIGO_CASH', label: 'AirtelTigo Cash', icon: Smartphone },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, clearCart } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState('PAYSTACK');
  const [placing, setPlacing] = useState(false);

  const handlePlaceOrder = async () => {
    if (items.length === 0) return;
    setPlacing(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
          paymentMethod,
        }),
      });
      const data = await res.json();
      if (data.success) {
        clearCart();
        toast.success('Order placed successfully!');
        router.push('/dashboard/orders');
      } else {
        toast.error(data.error || 'Failed to place order');
      }
    } catch {
      toast.error('Something went wrong');
    } finally {
      setPlacing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-3">Your cart is empty</h2>
        <p className="text-stone-500 mb-6">Add some products before checking out</p>
        <Link href="/marketplace" className="btn-brand">Browse Marketplace</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-display font-bold mb-6">Checkout</h1>

      {/* Order summary */}
      <div className="card p-5 mb-6">
        <h2 className="font-semibold mb-4">Order Summary</h2>
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.productId} className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg bg-stone-100 overflow-hidden flex-shrink-0">
                {item.image && <img src={item.image} alt="" className="w-full h-full object-cover" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm truncate">{item.title}</div>
                <div className="text-xs text-stone-500">Qty: {item.quantity}</div>
              </div>
              <span className="font-semibold text-sm">{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-stone-200 dark:border-stone-700 mt-4 pt-4 flex items-center justify-between">
          <span className="font-medium">Total</span>
          <span className="text-xl font-bold">{formatCurrency(total())}</span>
        </div>
      </div>

      {/* Payment method */}
      <div className="card p-5 mb-6">
        <h2 className="font-semibold mb-4">Payment Method</h2>
        <div className="space-y-2">
          {PAYMENT_METHODS.map((method) => (
            <button
              key={method.value}
              onClick={() => setPaymentMethod(method.value)}
              className={cn(
                'w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-colors text-left',
                paymentMethod === method.value
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10'
                  : 'border-stone-200 dark:border-stone-700 hover:border-stone-300'
              )}
            >
              <method.icon size={18} />
              <span className="text-sm font-medium">{method.label}</span>
            </button>
          ))}
        </div>
      </div>

      <button onClick={handlePlaceOrder} disabled={placing} className="btn-brand w-full justify-center py-3.5">
        {placing ? <><Loader2 size={18} className="animate-spin" /> Placing order...</> : `Place Order — ${formatCurrency(total())}`}
      </button>
    </div>
  );
}