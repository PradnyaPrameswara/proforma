import type { ReactNode } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from '@/components/ui/carousel';
import type { Review } from '@/data/reviews';
import { ReviewCard } from './ReviewCard';

type Props = {
  reviews: Review[];
  /** Heading, passed from Astro so it stays static. */
  children: ReactNode;
  /** Link beside the buttons, passed through the "action" slot. */
  action?: ReactNode;
};

export function ReviewCarousel({ reviews, children, action }: Props) {
  return (
    <Carousel aria-label="Client reviews">
      <div className="flex flex-wrap items-end justify-between gap-8 px-gutter">
        {children}
        <div className="flex gap-px">
          {action}
          <CarouselPrevious aria-label="Previous reviews" />
          <CarouselNext aria-label="Next reviews" />
        </div>
      </div>
      <CarouselViewport className="mt-12 scroll-px-(--spacing-gutter)">
        <CarouselContent className="w-max px-gutter">
          {reviews.map((review) => (
            <CarouselItem key={review.slug} className="w-[82vw] sm:w-[27rem]">
              <ReviewCard review={review} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>
    </Carousel>
  );
}
