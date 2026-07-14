import type { Metadata } from 'next';
import SizeChart from './SizeChart';
import { Ruler } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Size Guide',
  description: 'Find your HALSTEAD size — full tops and bottoms measurement charts plus how-to-measure instructions.',
};

export default function SizeGuidePage() {
  return (
    <div className="container max-w-content py-16 md:py-24">
      <div className="max-w-xl mb-14">
        <p className="eyebrow mb-3">Fit Reference</p>
        <h1 className="font-display text-display-2">Size Guide</h1>
        <p className="text-stone2 mt-4 leading-relaxed">
          Most HALSTEAD pieces are built with a relaxed, slightly boxy fit. When between sizes, we
          recommend sizing down for a fitted look or sizing up for the intended oversized silhouette.
        </p>
      </div>

      <SizeChart />

      <div className="mt-20 grid md:grid-cols-2 gap-10 max-w-3xl">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Ruler size={18} strokeWidth={1.5} />
            <h2 className="font-display text-xl">How to Measure — Tops</h2>
          </div>
          <ul className="space-y-3 text-sm text-stone2 leading-relaxed">
            <li>
              <strong className="text-ink dark:text-paper">Chest:</strong> Measure around the fullest part of
              your chest, keeping the tape level under your arms.
            </li>
            <li>
              <strong className="text-ink dark:text-paper">Length:</strong> Measure from the highest point of
              the shoulder straight down to the hem.
            </li>
            <li>
              <strong className="text-ink dark:text-paper">Sleeve:</strong> Measure from the center back of the
              neck, across the shoulder, to the end of the cuff.
            </li>
          </ul>
        </div>
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Ruler size={18} strokeWidth={1.5} />
            <h2 className="font-display text-xl">How to Measure — Bottoms</h2>
          </div>
          <ul className="space-y-3 text-sm text-stone2 leading-relaxed">
            <li>
              <strong className="text-ink dark:text-paper">Waist:</strong> Measure around your natural
              waistline, where you&rsquo;d normally wear your pants.
            </li>
            <li>
              <strong className="text-ink dark:text-paper">Inseam:</strong> Measure from the crotch seam
              straight down to the bottom of the leg opening.
            </li>
            <li>
              <strong className="text-ink dark:text-paper">Hip:</strong> Measure around the fullest part of
              your hips, roughly 8&Prime; below your waistline.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
