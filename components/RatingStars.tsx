import { Star } from 'lucide-react';

export default function RatingStars({
  rating,
  size = 14,
  showValue = false,
  count,
}: {
  rating: number;
  size?: number;
  showValue?: boolean;
  count?: number;
}) {
  return (
    <div className="flex items-center gap-1.5" role="img" aria-label={`Rated ${rating} out of 5 stars`}>
      <div className="flex" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i + 1 <= Math.round(rating);
          return (
            <Star
              key={i}
              size={size}
              strokeWidth={1.5}
              className={filled ? 'fill-ink text-ink dark:fill-paper dark:text-paper' : 'text-stone'}
            />
          );
        })}
      </div>
      {showValue && <span className="text-xs font-mono text-stone2">{rating.toFixed(1)}</span>}
      {count !== undefined && <span className="text-xs font-mono text-stone2">({count})</span>}
    </div>
  );
}
