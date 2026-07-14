'use client';

import { Category } from '@/types';
import { cn } from '@/lib/utils';

const CATEGORIES: Category[] = ['Hoodies', 'T-Shirts', 'Cargo Pants', 'Denim', 'Jackets', 'Shorts', 'Accessories'];
const PRICE_RANGES: { label: string; min: number; max: number }[] = [
  { label: 'Under $75', min: 0, max: 75 },
  { label: '$75 – $150', min: 75, max: 150 },
  { label: '$150 – $250', min: 150, max: 250 },
  { label: '$250+', min: 250, max: Infinity },
];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export interface Filters {
  categories: Category[];
  priceRange: string | null;
  sizes: string[];
}

export default function FilterSidebar({
  filters,
  setFilters,
}: {
  filters: Filters;
  setFilters: (f: Filters) => void;
}) {
  const toggleCategory = (cat: Category) => {
    setFilters({
      ...filters,
      categories: filters.categories.includes(cat)
        ? filters.categories.filter((c) => c !== cat)
        : [...filters.categories, cat],
    });
  };

  const toggleSize = (size: string) => {
    setFilters({
      ...filters,
      sizes: filters.sizes.includes(size) ? filters.sizes.filter((s) => s !== size) : [...filters.sizes, size],
    });
  };

  const clearAll = () => setFilters({ categories: [], priceRange: null, sizes: [] });

  const hasFilters = filters.categories.length > 0 || filters.priceRange || filters.sizes.length > 0;

  return (
    <div className="space-y-9">
      <div className="flex items-center justify-between">
        <p className="eyebrow">Filter</p>
        {hasFilters && (
          <button onClick={clearAll} className="text-xs font-mono underline hover:opacity-60">
            Clear All
          </button>
        )}
      </div>

      <fieldset>
        <legend className="text-sm font-medium mb-3">Category</legend>
        <div className="space-y-2.5">
          {CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-2.5 text-sm cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat)}
                onChange={() => toggleCategory(cat)}
                className="w-4 h-4 accent-moss"
              />
              <span className="group-hover:opacity-60 transition-opacity">{cat}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium mb-3">Price</legend>
        <div className="space-y-2.5">
          {PRICE_RANGES.map((range) => (
            <label key={range.label} className="flex items-center gap-2.5 text-sm cursor-pointer group">
              <input
                type="radio"
                name="price"
                checked={filters.priceRange === range.label}
                onChange={() =>
                  setFilters({ ...filters, priceRange: filters.priceRange === range.label ? null : range.label })
                }
                className="w-4 h-4 accent-moss"
              />
              <span className="group-hover:opacity-60 transition-opacity">{range.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium mb-3">Size</legend>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              aria-pressed={filters.sizes.includes(size)}
              className={cn(
                'min-w-[42px] px-2.5 py-1.5 text-xs font-mono border transition-colors',
                filters.sizes.includes(size)
                  ? 'bg-ink text-paper border-ink dark:bg-paper dark:text-ink dark:border-paper'
                  : 'border-line dark:border-lineDark hover:border-ink dark:hover:border-paper'
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

export { PRICE_RANGES };
