import type { ComponentProps } from 'react';
import {
  Carousel as CarouselPrimitive,
  CarouselContent as CarouselContentPrimitive,
  CarouselItem as CarouselItemPrimitive,
  CarouselNext as CarouselNextPrimitive,
  CarouselPrevious as CarouselPreviousPrimitive,
  CarouselViewport as CarouselViewportPrimitive,
} from '@ui-sdk/react/carousel';
import { cn } from 'cn';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { buttonVariants } from './button';

type Styled<Props> = Omit<Props, 'className'> & { className?: string };

const step = cn(buttonVariants({ variant: 'ink', size: 'icon' }), 'aria-disabled:cursor-default aria-disabled:opacity-50');

export const Carousel = CarouselPrimitive;

export function CarouselViewport({ className, ...props }: Styled<ComponentProps<typeof CarouselViewportPrimitive>>) {
  return <CarouselViewportPrimitive className={cn('[scrollbar-width:none]', className)} {...props} />;
}

export function CarouselContent({ className, ...props }: Styled<ComponentProps<typeof CarouselContentPrimitive>>) {
  return <CarouselContentPrimitive className={cn('flex gap-px', className)} {...props} />;
}

export function CarouselItem({ className, ...props }: Styled<ComponentProps<typeof CarouselItemPrimitive>>) {
  return <CarouselItemPrimitive className={cn('flex shrink-0', className)} {...props} />;
}

export function CarouselPrevious({ className, ...props }: Styled<ComponentProps<typeof CarouselPreviousPrimitive>>) {
  return (
    <CarouselPreviousPrimitive className={cn(step, className)} {...props}>
      <ArrowLeft aria-hidden="true" />
    </CarouselPreviousPrimitive>
  );
}

export function CarouselNext({ className, ...props }: Styled<ComponentProps<typeof CarouselNextPrimitive>>) {
  return (
    <CarouselNextPrimitive className={cn(step, className)} {...props}>
      <ArrowRight aria-hidden="true" />
    </CarouselNextPrimitive>
  );
}
