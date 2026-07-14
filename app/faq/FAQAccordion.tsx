'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Group {
  group: string;
  items: { q: string; a: string }[];
}

export default function FAQAccordion({ groups }: { groups: Group[] }) {
  const [openKey, setOpenKey] = useState<string | null>(`${groups[0]?.group}-0`);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: groups.flatMap((g) =>
      g.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      }))
    ),
  };

  return (
    <div className="space-y-14 max-w-3xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {groups.map((group) => (
        <div key={group.group}>
          <h2 className="eyebrow mb-5">{group.group}</h2>
          <div className="divide-y divide-line dark:divide-lineDark hairline">
            {group.items.map((item, i) => {
              const key = `${group.group}-${i}`;
              const open = openKey === key;
              return (
                <div key={key}>
                  <button
                    onClick={() => setOpenKey(open ? null : key)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left"
                    aria-expanded={open}
                  >
                    <span className="font-display text-lg">{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={cn('shrink-0 transition-transform duration-300', open && 'rotate-180')}
                    />
                  </button>
                  {open && <p className="text-sm text-stone2 leading-relaxed pb-5 pr-8">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
