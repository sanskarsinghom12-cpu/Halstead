'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';

export default function StickyAddToCart({
  product,
  color,
  size,
  onAdd,
  triggerId,
}: {
  product: Product;
  color: string;
  size: string;
  onAdd: () => void;
  triggerId: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const trigger = document.getElementById(triggerId);
    if (!trigger) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
      rootMargin: '0px',
    });
    observer.observe(trigger);
    return () => observer.disconnect();
  }, [triggerId]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-40 bg-paper dark:bg-ink border-t border-line dark:border-lineDark"
        >
          <div className="container max-w-content flex items-center justify-between gap-4 py-3.5">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0 hidden sm:block" style={{ height: 52, width: 44 }}>
                <Image src={product.images[0]} alt="" fill sizes="44px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="text-sm truncate">{product.title}</p>
                <p className="text-xs text-stone2 font-mono">
                  {color} / {size || '—'} · {formatPrice(product.price)}
                </p>
              </div>
            </div>
            <button onClick={onAdd} disabled={!size} className="btn-primary shrink-0">
              {size ? 'Add to Bag' : 'Select Size'}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
