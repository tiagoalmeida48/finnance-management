import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/utils';

export function CardGrid({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-3',
        className,
      )}
      {...props}
    />
  );
}

interface ItemCardProps extends HTMLAttributes<HTMLDivElement> {
  selected?: boolean;
}

export function ItemCard({ className, selected = false, ...props }: ItemCardProps) {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-col gap-2 rounded-md border p-3 transition-colors',
        selected
          ? 'border-primary bg-primary-soft'
          : 'border-border bg-surface hover:border-border-strong',
        className,
      )}
      {...props}
    />
  );
}
