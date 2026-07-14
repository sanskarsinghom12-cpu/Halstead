import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'About',
  description:
    'HALSTEAD started in a Chicago workshop in 2018 with one belief: clothes should be built to outlast the person who buys them. Learn our story.',
};

const VALUES = [
  {
    title: 'Honest Materials',
    body: 'Every fabric is chosen for how it performs at year three, not how it photographs on day one. No shortcuts on gsm weight or fiber content.',
  },
  {
    title: 'Slow, Deliberate Drops',
    body: 'We release four collections a year, not fifty-two. Every piece earns its place in the archive before it ships.',
  },
  {
    title: 'Repair Over Replace',
    body: 'Our Chicago workshop repairs HALSTEAD garments for the life of the piece — free for the first two years, at cost after.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative h-[70vh] min-h-[480px] overflow-hidden bg-ink">
        <Image
          src="https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?q=80&w=2000&auto=format&fit=crop"
          alt="Inside the HALSTEAD workshop in Chicago"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="relative z-10 h-full container max-w-content flex items-end pb-16 text-paper">
          <div>
            <p className="eyebrow text-stone mb-4">Est. 2018 — Chicago, Illinois</p>
            <h1 className="font-display text-display-1 max-w-2xl">Clothes built to outlast us.</h1>
          </div>
        </div>
      </section>

      <section className="container max-w-content py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          <ScrollReveal>
            <p className="eyebrow mb-4">Our Story</p>
            <h2 className="font-display text-display-3 mb-6">
              We got tired of buying the same hoodie twice a year.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1} className="space-y-5 text-stone2 leading-relaxed">
            <p>
              HALSTEAD started in 2018 above a tailor shop on Chicago&apos;s West Side, where our founder spent
              two years sourcing mills before selling a single piece. The premise was simple: most clothing
              is built to look good in a photo and fall apart within a year of real wear.
            </p>
            <p>
              We build the opposite. Heavier fleece than the category standard. Selvedge denim from mills
              that have run the same looms for decades. Hardware that doesn&apos;t corrode. It costs more to
              make and it costs more to buy — but it&apos;s the last version of each piece you&apos;ll need.
            </p>
            <p>
              Every product carries an archive number instead of a seasonal name, because we think of what
              we make as a running collection, not a series of disposable drops.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-cream dark:bg-surfaceDark py-20 md:py-28">
        <div className="container max-w-content">
          <ScrollReveal className="max-w-lg mb-14">
            <p className="eyebrow mb-4">What We Stand For</p>
            <h2 className="font-display text-display-3">Three principles, no exceptions.</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-10">
            {VALUES.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.1}>
                <span className="font-mono text-xs text-stone2">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-xl mt-3 mb-3">{v.title}</h3>
                <p className="text-sm text-stone2 leading-relaxed">{v.body}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-2 md:gap-3 p-2 md:p-3">
        {[
          'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1200&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1200&auto=format&fit=crop',
        ].map((img) => (
          <div key={img} className="relative aspect-[4/5] overflow-hidden">
            <Image src={img} alt="HALSTEAD workshop and product detail" fill sizes="50vw" className="object-cover" />
          </div>
        ))}
      </section>

      <section className="container max-w-content py-20 md:py-28 text-center">
        <ScrollReveal>
          <h2 className="font-display text-display-3 max-w-xl mx-auto">
            Come see what wears in instead of wearing out.
          </h2>
          <Link href="/shop" className="btn-primary mt-8 inline-flex">
            Shop The Archive
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
