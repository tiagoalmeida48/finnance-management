import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/shared/utils';

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function Chip({ active = false, className, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        'inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-small transition-colors duration-150',
        active
          ? 'border-primary bg-primary-soft font-semibold text-primary-text'
          : 'border-border text-text-soft hover:bg-surface-2',
        className,
      )}
      {...props}
    />
  );
}
