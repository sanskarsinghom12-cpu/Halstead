'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-[92vh] min-h-[640px] w-full overflow-hidden bg-ink">
      <Image
        src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2000&auto=format&fit=crop"
        alt="Model wearing the HALSTEAD Heavyweight Fleece Hoodie in Ink Black"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-ink/30" />

      <div className="relative z-10 h-full container max-w-content flex flex-col justify-end pb-20 md:pb-28 text-paper">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow text-stone mb-5"
        >
          FW26 Collection — Archive No. 014
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-display-1 max-w-3xl"
        >
          Built to last.
          <br />
          <span className="italic">Worn to prove it.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-md text-stone text-[15px] leading-relaxed"
        >
          Heavyweight essentials cut from honest materials — engineered in Chicago for people who wear
          their clothes for years, not seasons.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <Link href="/shop" className="btn-primary bg-paper text-ink hover:opacity-90">
            Shop The Collection
          </Link>
          <Link href="/about" className="btn-secondary border-paper text-paper hover:bg-paper hover:text-ink">
            Our Story
          </Link>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 right-6 md:right-10 text-paper motion-reduce:animate-none"
        aria-hidden="true"
      >
        <ArrowDown size={20} strokeWidth={1.5} />
      </motion.div>
    </section>
  );
}
