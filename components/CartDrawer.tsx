'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useStore, cartSubtotal } from '@/lib/store';
import { formatPrice } from '@/lib/utils';

export default function CartDrawer() {
  const isOpen = useStore((s) => s.isCartOpen);
  const setOpen = useStore((s) => s.setCartOpen);
  const cart = useStore((s) => s.cart);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const updateQuantity = useStore((s) => s.updateQuantity);
  const subtotal = cartSubtotal(cart);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-ink/40 z-[60]"
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-paper dark:bg-ink z-[70] flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between px-6 py-5 hairline">
              <h2 className="font-display text-xl">Your Bag ({cart.reduce((s, l) => s + l.quantity, 0)})</h2>
              <button onClick={() => setOpen(false)} aria-label="Close cart" className="p-1 hover:opacity-60">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
                <p className="text-stone2">Your bag is empty.</p>
                <Link href="/shop" onClick={() => setOpen(false)} className="btn-secondary">
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 divide-y divide-line dark:divide-lineDark">
                  {cart.map((line, i) => (
                    <div key={`${line.productId}-${line.color}-${line.size}`} className="flex gap-4 py-5">
                      <div className="relative w-20 h-24 shrink-0 bg-stone/10">
                        <Image src={line.image} alt={line.title} fill sizes="80px" className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm leading-snug pr-2">{line.title}</p>
                        <p className="text-xs text-stone2 mt-1">
                          {line.color} / {line.size}
                        </p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-line dark:border-lineDark">
                            <button
                              onClick={() => updateQuantity(i, line.quantity - 1)}
                              className="p-1.5 hover:opacity-60"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-xs font-mono w-6 text-center" aria-live="polite">
                              {line.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(i, line.quantity + 1)}
                              className="p-1.5 hover:opacity-60"
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="text-sm font-mono">{formatPrice(line.price * line.quantity)}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(i)}
                        aria-label="Remove item"
                        className="p-1 h-fit hover:opacity-60"
                      >
                        <Trash2 size={15} strokeWidth={1.5} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="px-6 py-5 hairline space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-stone2">Subtotal</span>
                    <span className="font-mono">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="text-xs text-stone2">Shipping and taxes calculated at checkout.</p>
                  <Link href="/cart" onClick={() => setOpen(false)} className="btn-primary w-full">
                    View Bag & Checkout
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
