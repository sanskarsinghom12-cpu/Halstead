import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shop All',
  description:
    'Shop the full HALSTEAD collection — heavyweight hoodies, selvedge denim, cargo pants, field jackets, and accessories. Free US shipping over $150.',
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
