import Link from 'next/link';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import CategoryGrid from '@/components/CategoryGrid';
import LifestyleBanner from '@/components/LifestyleBanner';
import Testimonials from '@/components/Testimonials';
import InstagramGallery from '@/components/InstagramGallery';
import Newsletter from '@/components/Newsletter';
import ProductGrid from '@/components/ProductGrid';
import ScrollReveal from '@/components/ScrollReveal';
import { products, newArrivals, bestSellers } from '@/lib/products';

export default function HomePage() {
  const featured = products.slice(0, 8);

  return (
    <>
      <Hero />
      <Marquee
        items={[
          '460GSM Heavyweight Fleece',
          'Japanese Selvedge Denim',
          'Free Shipping Over $150',
          '30-Day Returns',
          'Designed In Chicago',
        ]}
      />

      {/* Featured Collection */}
      <section className="py-20 md:py-28">
        <div className="container max-w-content">
          <ScrollReveal className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="eyebrow mb-3">Featured Collection</p>
              <h2 className="font-display text-display-3">The Essentials Archive</h2>
            </div>
            <Link href="/shop" className="btn-ghost">
              View All
            </Link>
          </ScrollReveal>
          <ProductGrid products={featured} />
        </div>
      </section>

      <CategoryGrid />

      {/* New Arrivals */}
      <section className="py-20 md:py-28 bg-cream dark:bg-surfaceDark">
        <div className="container max-w-content">
          <ScrollReveal className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="eyebrow mb-3">Just Landed</p>
              <h2 className="font-display text-display-3">New Arrivals</h2>
            </div>
            <Link href="/shop" className="btn-ghost">
              Shop New In
            </Link>
          </ScrollReveal>
          <ProductGrid products={newArrivals} />
        </div>
      </section>

      <LifestyleBanner />

      {/* Best Sellers */}
      <section className="py-20 md:py-28">
        <div className="container max-w-content">
          <ScrollReveal className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="eyebrow mb-3">Fan Favorites</p>
              <h2 className="font-display text-display-3">Best Sellers</h2>
            </div>
            <Link href="/shop" className="btn-ghost">
              View All
            </Link>
          </ScrollReveal>
          <ProductGrid products={bestSellers} />
        </div>
      </section>

      <Testimonials />
      <InstagramGallery />

      {/* Newsletter */}
      <section className="py-24 md:py-32 border-t border-line dark:border-lineDark">
        <div className="container max-w-content text-center">
          <ScrollReveal>
            <p className="eyebrow mb-3">Join The List</p>
            <h2 className="font-display text-display-3 max-w-xl mx-auto">
              10% off your first order, and first access to every drop.
            </h2>
            <div className="mt-8">
              <Newsletter />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
