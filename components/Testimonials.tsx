import { testimonials } from '@/lib/testimonials';
import RatingStars from './RatingStars';
import ScrollReveal from './ScrollReveal';

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-cream dark:bg-surfaceDark">
      <div className="container max-w-content">
        <ScrollReveal className="text-center max-w-xl mx-auto">
          <p className="eyebrow mb-3">Reviews</p>
          <h2 className="font-display text-display-3">What people who actually wear it say</h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-4 gap-6 md:gap-5 mt-14">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.id} delay={i * 0.1}>
              <div className="h-full flex flex-col bg-paper dark:bg-ink p-6 border border-line dark:border-lineDark">
                <RatingStars rating={t.rating} size={13} />
                <p className="text-sm leading-relaxed mt-4 flex-1">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-5 pt-4 hairline">
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-stone2 font-mono mt-0.5">{t.location}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
