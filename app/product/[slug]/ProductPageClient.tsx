'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Heart, Truck, RotateCcw, ShieldCheck } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice, discountPercent, cn } from '@/lib/utils';
import { useStore } from '@/lib/store';
import ProductGallery from '@/components/ProductGallery';
import RatingStars from '@/components/RatingStars';
import Reviews from '@/components/Reviews';
import RecentlyViewed from '@/components/RecentlyViewed';
import StickyAddToCart from '@/components/StickyAddToCart';
import ProductGrid from '@/components/ProductGrid';
import ScrollReveal from '@/components/ScrollReveal';

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="hairline">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-4 text-left"
        aria-expanded={open}
      >
        <span className="text-sm font-medium">{title}</span>
        <ChevronDown size={16} className={cn('transition-transform duration-300', open && 'rotate-180')} />
      </button>
      {open && <div className="pb-5 text-sm text-stone2 leading-relaxed">{children}</div>}
    </div>
  );
}

export default function ProductPageClient({ product, related }: { product: Product; related: Product[] }) {
  const [color, setColor] = useState(product.colors[0]?.name ?? '');
  const [size, setSize] = useState('');
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);

  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const isWishlisted = useStore((s) => s.wishlist.includes(product.id));
  const addRecentlyViewed = useStore((s) => s.addRecentlyViewed);

  useEffect(() => {
    addRecentlyViewed(product.id);
  }, [product.id, addRecentlyViewed]);

  const discount = discountPercent(product.price, product.compareAtPrice);

  const handleAdd = () => {
    if (!size) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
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
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pb-24">
      <div className="container max-w-content py-8 md:py-12">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          <ProductGallery images={product.images} title={product.title} />

          <div className="max-w-lg">
            <p className="eyebrow mb-3">
              {product.category} · {product.sku}
            </p>
            <h1 className="font-display text-display-3">{product.title}</h1>

            <div className="flex items-center gap-3 mt-3">
              <RatingStars rating={product.rating} count={product.reviewCount} showValue />
            </div>

            <div className="flex items-center gap-3 mt-5">
              <span className="text-xl font-mono">{formatPrice(product.price)}</span>
              {product.compareAtPrice && (
                <>
                  <span className="text-base font-mono text-stone2 line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                  <span className="text-xs font-mono text-rust uppercase tracking-widest2">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-stone2 leading-relaxed mt-6">{product.description}</p>

            {/* Color selector */}
            <div className="mt-8">
              <p className="text-xs uppercase tracking-widest2 font-mono mb-3">Color — {color}</p>
              <div className="flex gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    aria-label={c.name}
                    aria-pressed={color === c.name}
                    className={cn(
                      'w-9 h-9 rounded-full border-2 transition-transform',
                      color === c.name ? 'border-ink dark:border-paper scale-110' : 'border-transparent hover:scale-105'
                    )}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mt-7">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs uppercase tracking-widest2 font-mono">Size</p>
                <Link href="/size-guide" className="text-xs font-mono underline hover:opacity-60">
                  Size Guide
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setSize(s);
                      setSizeError(false);
                    }}
                    aria-pressed={size === s}
                    className={cn(
                      'min-w-[46px] px-3 py-2.5 text-xs font-mono border transition-colors',
                      size === s
                        ? 'bg-ink text-paper border-ink dark:bg-paper dark:text-ink dark:border-paper'
                        : 'border-line dark:border-lineDark hover:border-ink dark:hover:border-paper'
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {sizeError && <p className="text-xs text-rust mt-2">Please select a size.</p>}
            </div>

            {/* CTA */}
            <div id="main-add-to-cart" className="flex gap-3 mt-8">
              <button onClick={handleAdd} className="btn-primary flex-1">
                {added ? 'Added ✓' : 'Add to Bag'}
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={isWishlisted}
                className="btn-secondary px-4"
              >
                <Heart size={18} strokeWidth={1.5} className={isWishlisted ? 'fill-rust text-rust' : ''} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-6 hairline text-center">
              <div className="flex flex-col items-center gap-2">
                <Truck size={18} strokeWidth={1.5} />
                <span className="text-[11px] text-stone2 leading-tight">Free shipping over $150</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <RotateCcw size={18} strokeWidth={1.5} />
                <span className="text-[11px] text-stone2 leading-tight">30-day free returns</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <ShieldCheck size={18} strokeWidth={1.5} />
                <span className="text-[11px] text-stone2 leading-tight">Secure checkout</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="mt-8">
              <Accordion title="Product Details" defaultOpen>
                <ul className="space-y-1.5 list-disc pl-4">
                  {product.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Accordion>
              <Accordion title="Materials & Care">
                <p className="mb-2">{product.materials}</p>
                <ul className="space-y-1.5 list-disc pl-4">
                  {product.care.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </Accordion>
              <Accordion title="Shipping & Returns">
                <p>{product.shipping}</p>
              </Accordion>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="container max-w-content py-16 border-t border-line dark:border-lineDark">
        <ScrollReveal>
          <p className="eyebrow mb-3">Reviews</p>
          <h2 className="font-display text-display-3 mb-12">Customer Reviews</h2>
        </ScrollReveal>
        <Reviews reviews={product.reviews} rating={product.rating} reviewCount={product.reviewCount} />
      </section>

      {/* Recommended */}
      <section className="container max-w-content py-16 border-t border-line dark:border-lineDark">
        <ScrollReveal>
          <p className="eyebrow mb-3">You Might Also Like</p>
          <h2 className="font-display text-display-3 mb-12">Recommended For You</h2>
        </ScrollReveal>
        <ProductGrid products={related} />
      </section>

      <RecentlyViewed excludeId={product.id} />

      <StickyAddToCart product={product} color={color} size={size} onAdd={handleAdd} triggerId="main-add-to-cart" />
    </div>
  );
}
