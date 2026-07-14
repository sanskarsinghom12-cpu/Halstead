import Image from 'next/image';
import { Instagram } from 'lucide-react';
import { instagramPosts } from '@/lib/testimonials';
import ScrollReveal from './ScrollReveal';

export default function InstagramGallery() {
  return (
    <section className="py-20 md:py-28">
      <div className="container max-w-content">
        <ScrollReveal className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <p className="eyebrow mb-3">Community</p>
            <h2 className="font-display text-display-3">@wearhalstead</h2>
          </div>
          <a href="#" className="btn-ghost">
            <Instagram size={14} /> Follow Along
          </a>
        </ScrollReveal>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {instagramPosts.map((post, i) => (
            <ScrollReveal key={post.id} delay={i * 0.05}>
              <a href="#" className="group relative block aspect-square overflow-hidden bg-stone/10">
                <Image
                  src={post.image}
                  alt={`HALSTEAD styled by ${post.handle}`}
                  fill
                  sizes="(max-width: 768px) 33vw, 16vw"
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition-colors duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-paper text-xs font-mono">
                    {post.handle}
                  </span>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
