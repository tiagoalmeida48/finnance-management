import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/shared/utils';

export function RowTitle({
  className,
  title = 'Editar',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      title={title}
      className={cn('min-w-0 rounded-sm text-left', className)}
      {...props}
    />
  );
}
