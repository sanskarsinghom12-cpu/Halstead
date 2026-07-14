'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export default function ProductGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4 md:h-[calc(100vh-88px)] md:sticky md:top-[88px]">
      <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto md:w-20 shrink-0">
        {images.map((img, i) => (
          <button
            key={img}
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
            aria-pressed={active === i}
            className={cn(
              'relative w-16 h-20 md:w-full md:h-24 shrink-0 overflow-hidden border transition-colors',
              active === i ? 'border-ink dark:border-paper' : 'border-transparent opacity-60 hover:opacity-100'
            )}
          >
            <Image src={img} alt={`${title} thumbnail ${i + 1}`} fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>

      <div
        ref={containerRef}
        onMouseEnter={() => setZoomed(true)}
        onMouseLeave={() => setZoomed(false)}
        onMouseMove={handleMouseMove}
        className="relative flex-1 aspect-[4/5] md:aspect-auto md:h-full overflow-hidden bg-stone/10 cursor-zoom-in"
      >
        <Image
          src={images[active]}
          alt={`${title} — view ${active + 1}`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-300 ease-out"
          style={{
            transform: zoomed ? 'scale(1.6)' : 'scale(1)',
            transformOrigin: origin,
          }}
        />
      </div>
    </div>
  );
}
