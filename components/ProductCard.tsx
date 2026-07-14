'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Heart, Eye } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice, discountPercent, cn } from '@/lib/utils';
import { useStore } from '@/lib/store';
import RatingStars from './RatingStars';

export default function ProductCard({
  product,
  onQuickView,
  priority = false,
}: {
  product: Product;
  onQuickView?: (product: Product) => void;
  priority?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const isWishlisted = useStore((s) => s.wishlist.includes(product.id));
  const discount = discountPercent(product.price, product.compareAtPrice);

  return (
    <div
      className="group relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-stone/10">
        <Link href={`/product/${product.slug}`} aria-label={product.title}>
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={cn(
              'object-cover transition-opacity duration-700 ease-editorial',
              hovered && product.images[1] ? 'opacity-0' : 'opacity-100'
            )}
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt=""
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={cn(
                'object-cover transition-opacity duration-700 ease-editorial',
                hovered ? 'opacity-100' : 'opacity-0'
              )}
            />
          )}
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="bg-paper text-ink text-[10px] font-mono uppercase tracking-widest2 px-2.5 py-1">
              New
            </span>
          )}
          {discount > 0 && (
            <span className="bg-rust text-paper text-[10px] font-mono uppercase tracking-widest2 px-2.5 py-1">
              −{discount}%
            </span>
          )}
        </div>

        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={isWishlisted}
          className="absolute top-3 right-3 p-2 bg-paper/90 dark:bg-ink/90 backdrop-blur-sm hover:scale-110 transition-transform"
        >
          <Heart size={16} strokeWidth={1.5} className={isWishlisted ? 'fill-rust text-rust' : ''} />
        </button>

        {onQuickView && (
          <button
            onClick={() => onQuickView(product)}
            className={cn(
              'absolute bottom-3 left-3 right-3 flex items-center justify-center gap-2 bg-paper/95 dark:bg-ink/95 backdrop-blur-sm py-3 text-[11px] uppercase tracking-widest2 font-mono transition-all duration-300 ease-editorial',
              'md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0'
            )}
          >
            <Eye size={14} strokeWidth={1.5} /> Quick View
          </button>
        )}
      </div>

      <Link href={`/product/${product.slug}`} className="block mt-3.5 space-y-1.5">
        <p className="eyebrow">{product.category}</p>
        <h3 className="text-[15px] leading-snug">{product.title}</h3>
        <div className="flex items-center gap-2">
          <span className="text-sm font-mono">{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-sm font-mono text-stone2 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
        <RatingStars rating={product.rating} count={product.reviewCount} size={12} />
      </Link>
    </div>
  );
}
