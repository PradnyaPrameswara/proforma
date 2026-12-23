import type { ComponentProps } from 'react';
import {
  Field as FieldPrimitive,
  FieldError as FieldErrorPrimitive,
  FieldLabel as FieldLabelPrimitive,
} from '@ui-sdk/react/field';
import { cn } from 'cn';

type Styled<Props> = Omit<Props, 'className'> & { className?: string };

/** Connects a control to its label and errors, and shows the errors after a submit attempt. */
export const Field = FieldPrimitive;

export function FieldLabel({ className, ...props }: Styled<ComponentProps<typeof FieldLabelPrimitive>>) {
  return <FieldLabelPrimitive className={cn('mb-2 block font-semibold', className)} {...props} />;
}

export function FieldError({ className, ...props }: Styled<ComponentProps<typeof FieldErrorPrimitive>>) {
  return <FieldErrorPrimitive className={cn('font-medium', className)} {...props} />;
}
