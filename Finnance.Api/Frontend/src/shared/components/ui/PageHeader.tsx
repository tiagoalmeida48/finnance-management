import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/shared/utils';

interface PageHeaderProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  actions?: ReactNode;
  variant?: 'section' | 'plain';
}

export function PageHeader({
  icon: Icon,
  title,
  description,
  actions,
  variant = 'section',
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        'flex flex-wrap items-center justify-between gap-4',
        variant === 'section' && 'border-b border-border px-4 py-4 sm:px-6',
      )}
    >
      <div className="flex min-w-0 items-center gap-3.5">
        {Icon && <Icon size={28} strokeWidth={1.75} className="shrink-0 text-primary" aria-hidden />}
        <div className="min-w-0">
          <h1 className="text-balance text-h1 text-text">{title}</h1>
          {description && <p className="mt-0.5 text-pretty text-text-muted">{description}</p>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}
