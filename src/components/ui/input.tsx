import type { ComponentProps } from 'react';
import { Input as InputPrimitive } from '@ui-sdk/react/input';
import { cn } from 'cn';

export function Input({
  className,
  ...props
}: Omit<ComponentProps<typeof InputPrimitive>, 'className'> & { className?: string }) {
  return (
    <InputPrimitive
      className={cn(
        'h-14 w-full min-w-0 bg-white px-5 text-base text-ink placeholder:text-ink/65 aria-invalid:outline-3 aria-invalid:outline-offset-2 aria-invalid:outline-ink',
        className,
      )}
      {...props}
    />
  );
}
