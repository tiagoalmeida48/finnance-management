import type { InputHTMLAttributes } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/shared/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: LucideIcon;
}

export function Input({ className, icon: Icon, ...props }: InputProps) {
  const field = (
    <input
      className={cn(
        'h-ctl-lg w-full rounded-md border border-border-strong bg-surface px-3 text-sm text-text transition duration-150 placeholder:text-text-hint focus:border-primary focus:shadow-focus focus:outline-none disabled:cursor-not-allowed disabled:opacity-60',
        Icon && 'pl-10',
        className,
      )}
      {...props}
    />
  );

  if (!Icon) return field;

  return (
    <div className="relative">
      <Icon
        size={18}
        strokeWidth={1.75}
        aria-hidden
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
      />
      {field}
    </div>
  );
}
