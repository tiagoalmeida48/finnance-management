import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {}

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'min-w-0 overflow-clip rounded-lg border border-border bg-surface shadow-e1',
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3',
        className,
      )}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: CardProps) {
  return <h2 className={cn('text-h3 text-text', className)} {...props} />;
}

export function CardContent({ className, ...props }: CardProps) {
  return <div className={cn('p-4', className)} {...props} />;
}

export function CardFooter({ className, ...props }: CardProps) {
  return (
    <div
      className={cn('flex flex-wrap items-center gap-2 border-t border-border px-4 py-3', className)}
      {...props}
    />
  );
}
