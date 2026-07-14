'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, Search } from 'lucide-react';
import { useStore } from '@/lib/store';
import { products } from '@/lib/products';
import { formatPrice } from '@/lib/utils';

export default function SearchOverlay() {
  const isOpen = useStore((s) => s.isSearchOpen);
  const setOpen = useStore((s) => s.setSearchOpen);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);

  const results = useMemo(() => {
    if (query.trim().length < 1) return [];
    const q = query.toLowerCase();
    return products
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))
      )
      .slice(0, 6);
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] bg-paper dark:bg-ink"
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <div className="container max-w-content py-6">
            <div className="flex items-center gap-4 hairline pb-4">
              <Search size={20} strokeWidth={1.5} className="shrink-0 opacity-50" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search hoodies, denim, jackets…"
                aria-label="Search products"
                className="flex-1 bg-transparent outline-none text-2xl md:text-3xl font-display placeholder:opacity-30"
              />
              <button onClick={() => setOpen(false)} aria-label="Close search" className="p-1 hover:opacity-60">
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-8">
              {results.map((p) => (
                <Link
                  key={p.id}
                  href={`/product/${p.slug}`}
                  onClick={() => setOpen(false)}
                  className="flex gap-4 group"
                >
                  <div className="relative w-20 h-24 shrink-0 bg-stone/10 overflow-hidden">
                    <Image src={p.images[0]} alt={p.title} fill sizes="80px" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div>
                    <p className="eyebrow">{p.category}</p>
                    <p className="text-sm mt-1">{p.title}</p>
                    <p className="text-sm font-mono mt-1">{formatPrice(p.price)}</p>
                  </div>
                </Link>
              ))}
            </div>

            {query.length > 0 && results.length === 0 && (
              <p className="mt-10 text-stone2">No results for &ldquo;{query}&rdquo;. Try a category like &ldquo;denim&rdquo; or &ldquo;hoodie&rdquo;.</p>
            )}

            {query.length === 0 && (
              <div className="mt-10">
                <p className="eyebrow mb-4">Popular Searches</p>
                <div className="flex flex-wrap gap-3">
                  {['Hoodies', 'Cargo Pants', 'Denim', 'Jackets', 'Accessories'].map((c) => (
                    <button
                      key={c}
                      onClick={() => setQuery(c)}
                      className="px-4 py-2 border border-line dark:border-lineDark text-sm hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
