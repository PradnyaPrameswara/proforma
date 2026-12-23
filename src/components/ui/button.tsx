import type { ComponentProps } from 'react';
import { Button as ButtonPrimitive } from '@ui-sdk/react/button';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';

/** Also applied to plain links from Astro (see Action.astro), so both stay in step. */
export const buttonVariants = cva(
  'group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-3 font-semibold whitespace-nowrap transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-1',
  {
    variants: {
      variant: {
        accent: 'bg-vermilion text-white hover:bg-vermilion-deep',
        ink: 'bg-ink text-white hover:bg-ink-soft',
        light: 'bg-white text-ink hover:bg-sky',
        outline: 'border border-current hover:border-ink hover:bg-ink hover:text-white',
      },
      size: {
        default: 'h-14 px-7',
        icon: 'size-14 hover:[&_svg]:translate-x-0',
      },
    },
    defaultVariants: { variant: 'accent', size: 'default' },
  },
);

export type ButtonStyle = VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  ...props
}: Omit<ComponentProps<typeof ButtonPrimitive>, 'className'> & ButtonStyle & { className?: string }) {
  return <ButtonPrimitive className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
