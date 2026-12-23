import type { ComponentProps } from 'react';
import {
  SegmentedControl as SegmentedControlPrimitive,
  SegmentedControlItem as SegmentedControlItemPrimitive,
} from '@ui-sdk/react/segmented-control';
import { cn } from 'cn';

type Styled<Props> = Omit<Props, 'className'> & { className?: string };

/** One choice from a row of buttons. Arrow keys move the choice, Tab leaves the row. */
export function SegmentedControl({ className, ...props }: Styled<ComponentProps<typeof SegmentedControlPrimitive>>) {
  return <SegmentedControlPrimitive className={cn('flex flex-wrap gap-px', className)} {...props} />;
}

export function SegmentedControlItem({
  className,
  ...props
}: Styled<ComponentProps<typeof SegmentedControlItemPrimitive>>) {
  return (
    <SegmentedControlItemPrimitive
      className={cn(
        'h-12 cursor-pointer bg-white px-5 font-semibold transition-colors duration-200 hover:bg-sky data-checked:bg-ink data-checked:text-white',
        className,
      )}
      {...props}
    />
  );
}
