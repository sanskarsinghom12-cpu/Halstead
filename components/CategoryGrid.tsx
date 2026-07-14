import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from './ScrollReveal';

const CATEGORIES = [
  {
    name: 'Hoodies & Fleece',
    href: '/shop?category=Hoodies',
    image: 'https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'Denim',
    href: '/shop?category=Denim',
    image: 'https://images.unsplash.com/photo-1542060748-10c28b62716f?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'Outerwear',
    href: '/shop?category=Jackets',
    image: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'Cargo & Utility',
    href: '/shop?category=Cargo Pants',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=1000&auto=format&fit=crop',
  },
];

export default function CategoryGrid() {
  return (
    <section className="py-20 md:py-28">
      <div className="container max-w-content">
        <ScrollReveal>
          <p className="eyebrow mb-3">Shop By Category</p>
          <h2 className="font-display text-display-3">Four categories. Zero filler.</h2>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-12">
          {CATEGORIES.map((cat, i) => (
            <ScrollReveal key={cat.name} delay={i * 0.08}>
              <Link href={cat.href} className="group relative block aspect-[3/4] overflow-hidden bg-stone/10">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 text-paper text-sm md:text-base font-display">
                  {cat.name}
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
