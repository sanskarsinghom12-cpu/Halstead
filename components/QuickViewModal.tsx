'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { X } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice, cn } from '@/lib/utils';
import { useStore } from '@/lib/store';
import RatingStars from './RatingStars';

export default function QuickViewModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const [color, setColor] = useState(product?.colors[0]?.name ?? '');
  const [size, setSize] = useState('');
  const addToCart = useStore((s) => s.addToCart);

  if (!product) return null;

  const handleAdd = () => {
    if (!size) return;
    addToCart({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      price: product.price,
      image: product.images[0],
      color,
      size,
      quantity: 1,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-ink/50 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-6"
      >
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view: ${product.title}`}
          className="bg-paper dark:bg-ink w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto grid sm:grid-cols-2"
        >
          <div className="relative aspect-square sm:aspect-auto sm:h-full min-h-[320px]">
            <Image src={product.images[0]} alt={product.title} fill sizes="50vw" className="object-cover" />
            <button
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-3 right-3 p-2 bg-paper/90 dark:bg-ink/90 sm:hidden"
            >
              <X size={18} />
            </button>
          </div>

          <div className="p-6 sm:p-8 relative">
            <button onClick={onClose} aria-label="Close quick view" className="hidden sm:block absolute top-6 right-6 hover:opacity-60">
              <X size={20} strokeWidth={1.5} />
            </button>
            <p className="eyebrow">{product.category}</p>
            <h2 className="font-display text-2xl mt-2">{product.title}</h2>
            <div className="mt-2">
              <RatingStars rating={product.rating} count={product.reviewCount} />
            </div>
            <p className="font-mono text-lg mt-3">{formatPrice(product.price)}</p>
            <p className="text-sm text-stone2 mt-4 leading-relaxed line-clamp-4">{product.description}</p>

            <div className="mt-6">
              <p className="text-xs uppercase tracking-widest2 font-mono mb-2">Color — {color}</p>
              <div className="flex gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    aria-label={c.name}
                    aria-pressed={color === c.name}
                    className={cn(
                      'w-8 h-8 rounded-full border-2 transition-transform',
                      color === c.name ? 'border-ink dark:border-paper scale-110' : 'border-transparent'
                    )}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs uppercase tracking-widest2 font-mono mb-2">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    aria-pressed={size === s}
                    className={cn(
                      'min-w-[44px] px-3 py-2 text-xs font-mono border transition-colors',
                      size === s
                        ? 'bg-ink text-paper border-ink dark:bg-paper dark:text-ink dark:border-paper'
                        : 'border-line dark:border-lineDark hover:border-ink dark:hover:border-paper'
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleAdd} disabled={!size} className="btn-primary w-full mt-8">
              {size ? 'Add to Bag' : 'Select a Size'}
            </button>
            <Link href={`/product/${product.slug}`} className="btn-ghost mt-4 inline-block" onClick={onClose}>
              View Full Details
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
