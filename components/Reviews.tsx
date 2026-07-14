import { Review } from '@/types';
import { CheckCircle2 } from 'lucide-react';
import RatingStars from './RatingStars';

export default function Reviews({
  reviews,
  rating,
  reviewCount,
}: {
  reviews: Review[];
  rating: number;
  reviewCount: number;
}) {
  const breakdown = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => r.rating === star).length;
    return { star, pct: reviews.length ? Math.round((count / reviews.length) * 100) : 0 };
  });

  return (
    <div>
      <div className="grid md:grid-cols-[280px_1fr] gap-10">
        <div>
          <p className="font-display text-5xl">{rating.toFixed(1)}</p>
          <RatingStars rating={rating} size={16} />
          <p className="text-sm text-stone2 mt-2">Based on {reviewCount} reviews</p>

          <div className="mt-6 space-y-2">
            {breakdown.map((row) => (
              <div key={row.star} className="flex items-center gap-3 text-xs font-mono">
                <span className="w-8">{row.star} star</span>
                <div className="flex-1 h-1.5 bg-stone/20">
                  <div className="h-full bg-ink dark:bg-paper" style={{ width: `${row.pct}%` }} />
                </div>
                <span className="w-8 text-right text-stone2">{row.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="divide-y divide-line dark:divide-lineDark">
          {reviews.map((review) => (
            <div key={review.id} className="py-6 first:pt-0">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-3">
                  <RatingStars rating={review.rating} size={13} />
                  <span className="text-sm font-medium">{review.title}</span>
                </div>
                <span className="text-xs text-stone2 font-mono">{review.date}</span>
              </div>
              <p className="text-sm text-stone2 leading-relaxed mt-2.5">{review.body}</p>
              <div className="flex items-center gap-4 mt-3 text-xs text-stone2 font-mono">
                <span>{review.author}</span>
                {review.verified && (
                  <span className="flex items-center gap-1 text-moss dark:text-mossLight">
                    <CheckCircle2 size={12} /> Verified Purchase
                  </span>
                )}
                {review.size && <span>Size {review.size}</span>}
                {review.fit && <span>{review.fit}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
