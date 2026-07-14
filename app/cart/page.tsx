'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useStore, cartSubtotal } from '@/lib/store';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const cart = useStore((s) => s.cart);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const updateQuantity = useStore((s) => s.updateQuantity);
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const subtotal = cartSubtotal(cart);
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 12;
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + shipping - discount;

  if (cart.length === 0) {
    return (
      <div className="container max-w-content py-24 text-center">
        <h1 className="font-display text-display-3 mb-4">Your bag is empty.</h1>
        <p className="text-stone2 mb-8">Looks like you haven&apos;t added anything yet.</p>
        <Link href="/shop" className="btn-primary">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container max-w-content py-12 md:py-16">
      <h1 className="font-display text-display-2 mb-10">Your Bag</h1>

      <div className="grid lg:grid-cols-[1fr_360px] gap-14">
        <div className="divide-y divide-line dark:divide-lineDark">
          {cart.map((line, i) => (
            <div key={`${line.productId}-${line.color}-${line.size}`} className="flex gap-5 py-6">
              <Link href={`/product/${line.slug}`} className="relative w-24 h-32 sm:w-28 sm:h-36 shrink-0 bg-stone/10">
                <Image src={line.image} alt={line.title} fill sizes="112px" className="object-cover" />
              </Link>
              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <Link href={`/product/${line.slug}`} className="text-[15px] hover:opacity-60 transition-opacity">
                    {line.title}
                  </Link>
                  <p className="text-xs text-stone2 mt-1.5 font-mono">
                    {line.color} / {line.size}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border border-line dark:border-lineDark">
                    <button
                      onClick={() => updateQuantity(i, line.quantity - 1)}
                      className="p-2 hover:opacity-60"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="text-sm font-mono w-8 text-center" aria-live="polite">
                      {line.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(i, line.quantity + 1)}
                      className="p-2 hover:opacity-60"
                      aria-label="Increase quantity"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                  <span className="text-sm font-mono">{formatPrice(line.price * line.quantity)}</span>
                </div>
              </div>
              <button onClick={() => removeFromCart(i)} aria-label="Remove item" className="p-1 h-fit hover:opacity-60">
                <Trash2 size={16} strokeWidth={1.5} />
              </button>
            </div>
          ))}
        </div>

        <div className="h-fit bg-cream dark:bg-surfaceDark p-6 md:p-8">
          <h2 className="font-display text-xl mb-6">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-stone2">Subtotal</span>
              <span className="font-mono">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone2">Shipping</span>
              <span className="font-mono">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
            {promoApplied && (
              <div className="flex justify-between text-moss dark:text-mossLight">
                <span>Promo (WELCOME10)</span>
                <span className="font-mono">−{formatPrice(discount)}</span>
              </div>
            )}
          </div>

          <div className="flex gap-2 mt-6">
            <input
              type="text"
              value={promo}
              onChange={(e) => setPromo(e.target.value)}
              placeholder="Promo code"
              aria-label="Promo code"
              className="flex-1 bg-transparent border border-line dark:border-lineDark px-3 py-2.5 text-sm outline-none focus:border-ink dark:focus:border-paper"
            />
            <button
              onClick={() => setPromoApplied(promo.trim().toUpperCase() === 'WELCOME10')}
              className="btn-secondary px-4 text-xs"
            >
              Apply
            </button>
          </div>
          {promo && !promoApplied && (
            <p className="text-xs text-stone2 mt-2">Try &ldquo;WELCOME10&rdquo; for 10% off.</p>
          )}

          <div className="hairline mt-6 pt-6 flex justify-between text-base">
            <span>Total</span>
            <span className="font-mono">{formatPrice(total)}</span>
          </div>

          <button className="btn-primary w-full mt-6 flex items-center justify-center gap-2">
            Checkout <ArrowRight size={15} />
          </button>
          <p className="text-xs text-stone2 text-center mt-3">Taxes calculated at checkout.</p>
        </div>
      </div>
    </div>
  );
}
