'use client';

import { useStore } from '@/lib/store';
import { products } from '@/lib/products';
import ProductCard from './ProductCard';
import ScrollReveal from './ScrollReveal';

export default function RecentlyViewed({ excludeId }: { excludeId?: string }) {
  const recentlyViewed = useStore((s) => s.recentlyViewed);
  const items = recentlyViewed
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => !!p && p.id !== excludeId)
    .slice(0, 4);

  if (items.length === 0) return null;

  return (
    <section className="py-20 border-t border-line dark:border-lineDark">
      <div className="container max-w-content">
        <ScrollReveal>
          <p className="eyebrow mb-3">Recently Viewed</p>
          <h2 className="font-display text-display-3 mb-12">Pick Up Where You Left Off</h2>
        </ScrollReveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
