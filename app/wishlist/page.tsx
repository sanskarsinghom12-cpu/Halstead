'use client';

import Link from 'next/link';
import { useStore } from '@/lib/store';
import { products } from '@/lib/products';
import ProductCard from '@/components/ProductCard';

export default function WishlistPage() {
  const wishlist = useStore((s) => s.wishlist);
  const items = products.filter((p) => wishlist.includes(p.id));

  if (items.length === 0) {
    return (
      <div className="container max-w-content py-24 text-center">
        <h1 className="font-display text-display-3 mb-4">Your wishlist is empty.</h1>
        <p className="text-stone2 mb-8">Tap the heart on any product to save it here.</p>
        <Link href="/shop" className="btn-primary">
          Browse The Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container max-w-content py-12 md:py-16">
      <p className="eyebrow mb-3">{items.length} Saved</p>
      <h1 className="font-display text-display-2 mb-12">Your Wishlist</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
