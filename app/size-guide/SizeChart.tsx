'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

const TOPS_IN = [
  { size: 'XS', chest: '34–36', length: '26.5', sleeve: '32' },
  { size: 'S', chest: '37–39', length: '27.5', sleeve: '33' },
  { size: 'M', chest: '40–42', length: '28.5', sleeve: '34' },
  { size: 'L', chest: '43–45', length: '29.5', sleeve: '35' },
  { size: 'XL', chest: '46–48', length: '30.5', sleeve: '36' },
  { size: 'XXL', chest: '49–51', length: '31.5', sleeve: '37' },
];

const BOTTOMS_IN = [
  { size: '28', waist: '28–29', hip: '37', inseam: '32' },
  { size: '30', waist: '30–31', hip: '39', inseam: '32' },
  { size: '32', waist: '32–33', hip: '41', inseam: '32.5' },
  { size: '34', waist: '34–35', hip: '43', inseam: '33' },
  { size: '36', waist: '36–37', hip: '45', inseam: '33' },
  { size: '38', waist: '38–39', hip: '47', inseam: '33.5' },
];

const toCm = (val: string) =>
  val
    .split('–')
    .map((n) => Math.round(parseFloat(n) * 2.54 * 10) / 10)
    .join('–');

export default function SizeChart() {
  const [tab, setTab] = useState<'tops' | 'bottoms'>('tops');
  const [unit, setUnit] = useState<'in' | 'cm'>('in');

  const convert = (val: string) => (unit === 'cm' ? toCm(val) : val);

  return (
    <div>
      <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
        <div className="flex gap-2">
          {(['tops', 'bottoms'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                'px-5 py-2.5 text-xs font-mono uppercase tracking-widest2 border transition-colors',
                tab === t
                  ? 'bg-ink text-paper border-ink dark:bg-paper dark:text-ink dark:border-paper'
                  : 'border-line dark:border-lineDark hover:border-ink dark:hover:border-paper'
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 text-xs font-mono">
          <button
            onClick={() => setUnit('in')}
            className={cn('px-3 py-1.5 border', unit === 'in' ? 'border-ink dark:border-paper' : 'border-transparent opacity-50')}
          >
            IN
          </button>
          <button
            onClick={() => setUnit('cm')}
            className={cn('px-3 py-1.5 border', unit === 'cm' ? 'border-ink dark:border-paper' : 'border-transparent opacity-50')}
          >
            CM
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[480px]">
          <thead>
            <tr className="hairline text-left">
              <th className="py-3 pr-4 font-mono text-xs uppercase tracking-widest2 text-stone2">Size</th>
              {tab === 'tops' ? (
                <>
                  <th className="py-3 pr-4 font-mono text-xs uppercase tracking-widest2 text-stone2">Chest</th>
                  <th className="py-3 pr-4 font-mono text-xs uppercase tracking-widest2 text-stone2">Length</th>
                  <th className="py-3 pr-4 font-mono text-xs uppercase tracking-widest2 text-stone2">Sleeve</th>
                </>
              ) : (
                <>
                  <th className="py-3 pr-4 font-mono text-xs uppercase tracking-widest2 text-stone2">Waist</th>
                  <th className="py-3 pr-4 font-mono text-xs uppercase tracking-widest2 text-stone2">Hip</th>
                  <th className="py-3 pr-4 font-mono text-xs uppercase tracking-widest2 text-stone2">Inseam</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-line dark:divide-lineDark">
            {(tab === 'tops' ? TOPS_IN : BOTTOMS_IN).map((row: any) => (
              <tr key={row.size}>
                <td className="py-3 pr-4 font-medium">{row.size}</td>
                {tab === 'tops' ? (
                  <>
                    <td className="py-3 pr-4 font-mono text-stone2">{convert(row.chest)}&Prime;</td>
                    <td className="py-3 pr-4 font-mono text-stone2">{convert(row.length)}&Prime;</td>
                    <td className="py-3 pr-4 font-mono text-stone2">{convert(row.sleeve)}&Prime;</td>
                  </>
                ) : (
                  <>
                    <td className="py-3 pr-4 font-mono text-stone2">{convert(row.waist)}&Prime;</td>
                    <td className="py-3 pr-4 font-mono text-stone2">{convert(row.hip)}&Prime;</td>
                    <td className="py-3 pr-4 font-mono text-stone2">{convert(row.inseam)}&Prime;</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-stone2 mt-4">
        Measurements in {unit === 'in' ? 'inches' : 'centimeters'}. Garment measurements, not body
        measurements — allow 1–2&Prime; of stated ease depending on style.
      </p>
    </div>
  );
}
