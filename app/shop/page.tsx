'use client';

import { useEffect, useMemo, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { products } from '@/lib/products';
import ProductGrid from '@/components/ProductGrid';
import SkeletonCard from '@/components/SkeletonCard';
import FilterSidebar, { Filters, PRICE_RANGES } from '@/components/FilterSidebar';
import { Category } from '@/types';

type SortKey = 'newest' | 'price-asc' | 'price-desc' | 'rating';

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') as Category | null;

  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sort, setSort] = useState<SortKey>('newest');
  const [filters, setFilters] = useState<Filters>({
    categories: initialCategory ? [initialCategory] : [],
    priceRange: null,
    sizes: [],
  });

  // Simulate initial fetch to demonstrate skeleton loading states
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 550);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];

    if (filters.categories.length > 0) {
      list = list.filter((p) => filters.categories.includes(p.category));
    }
    if (filters.priceRange) {
      const range = PRICE_RANGES.find((r) => r.label === filters.priceRange);
      if (range) list = list.filter((p) => p.price >= range.min && p.price < range.max);
    }
    if (filters.sizes.length > 0) {
      list = list.filter((p) => p.sizes.some((s) => filters.sizes.includes(s)));
    }

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return list;
  }, [filters, sort]);

  return (
    <div className="container max-w-content py-12 md:py-16">
      <div className="mb-10">
        <p className="eyebrow mb-3">{filtered.length} Products</p>
        <h1 className="font-display text-display-2">Shop All</h1>
      </div>

      <div className="flex items-center justify-between mb-10 hairline pb-5">
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="flex items-center gap-2 text-sm font-mono lg:hidden"
        >
          <SlidersHorizontal size={15} strokeWidth={1.5} /> Filters
        </button>
        <div className="hidden lg:block" />
        <label className="flex items-center gap-2 text-sm">
          <span className="text-stone2 font-mono text-xs uppercase tracking-widest2">Sort</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="bg-transparent font-mono text-xs uppercase tracking-widest2 outline-none border-b border-current pb-0.5 cursor-pointer"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </label>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-12">
        <aside className="hidden lg:block">
          <FilterSidebar filters={filters} setFilters={setFilters} />
        </aside>

        <div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14">
              {Array.from({ length: 8 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <ProductGrid products={filtered} />
          ) : (
            <div className="py-24 text-center">
              <p className="text-stone2">No products match those filters.</p>
              <button
                onClick={() => setFilters({ categories: [], priceRange: null, sizes: [] })}
                className="btn-ghost mt-4"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-ink/40 z-[60] lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 left-0 h-full w-[85%] max-w-sm bg-paper dark:bg-ink z-[70] p-6 overflow-y-auto lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
            >
              <div className="flex items-center justify-between mb-8">
                <p className="font-display text-xl">Filters</p>
                <button onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters">
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>
              <FilterSidebar filters={filters} setFilters={setFilters} />
              <button onClick={() => setMobileFiltersOpen(false)} className="btn-primary w-full mt-10">
                Show {filtered.length} Results
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container max-w-content py-16" />}>
      <ShopContent />
    </Suspense>
  );
}
