import type { LabelHTMLAttributes } from 'react';
import { cn } from '@/shared/utils';

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {}

export function Label({ className, ...props }: LabelProps) {
  return (
    <label className={cn('mb-1.5 block text-small font-medium text-text-muted', className)} {...props} />
  );
}
