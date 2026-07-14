import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from './ScrollReveal';

export default function LifestyleBanner() {
  return (
    <section className="relative h-[85vh] min-h-[560px] overflow-hidden bg-ink">
      <Image
        src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2000&auto=format&fit=crop"
        alt="HALSTEAD worn on the street in Chicago"
        fill
        sizes="100vw"
        className="object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-ink/30" />
      <div className="relative z-10 h-full container max-w-content flex items-center">
        <ScrollReveal className="max-w-lg text-paper">
          <p className="eyebrow text-stone mb-4">Made For The Long Wear</p>
          <h2 className="font-display text-display-2">
            Not seasonal.
            <br />
            Not disposable.
          </h2>
          <p className="mt-6 text-stone text-[15px] leading-relaxed">
            We build every piece to survive daily wear for years — heavier fabrics, reinforced seams, and
            colors chosen to fade well instead of fading out. Fewer, better things.
          </p>
          <Link href="/about" className="btn-ghost text-paper mt-8 inline-flex">
            Read Our Story
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
