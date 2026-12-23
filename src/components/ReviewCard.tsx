import type { Review } from '@/data/reviews';
import { to } from '@/lib/url';

/** Plain markup. Static on the reviews page, part of the carousel on the home page. */
export function ReviewCard({ review }: { review: Review }) {
  return (
    <a
      href={to(`/reviews/${review.slug}`)}
      className="flex flex-1 flex-col justify-between gap-10 bg-white p-7 transition-colors duration-200 hover:bg-ink hover:text-white lg:p-9"
    >
      <span className="text-lead leading-snug font-medium">“{review.quote}”</span>
      <span className="font-semibold">{review.author}</span>
    </a>
  );
}
