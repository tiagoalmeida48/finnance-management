import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/shared/utils';
import { CountUp } from './CountUp';
import { IconTile, type IconTileTone } from './IconTile';

interface StatCardProps {
  label: string;
  value: number;
  format?: (value: number) => string;
  icon?: LucideIcon;
  iconTone?: IconTileTone;
  loading?: boolean;
  valueClassName?: string;
  children?: ReactNode;
}

export function StatCard({
  label,
  value,
  format,
  icon,
  iconTone,
  loading = false,
  valueClassName,
  children,
}: StatCardProps) {
  return (
    <div className="@container flex min-h-[104px] min-w-0 flex-col gap-2 rounded-lg border border-border bg-surface p-4 shadow-e1">
      <div className="flex min-h-[30px] items-center justify-between gap-2">
        <span className="text-small font-semibold text-text-muted">{label}</span>
        {icon && <IconTile icon={icon} tone={iconTone} size="sm" />}
      </div>
      {loading ? (
        <div className="h-[30px] w-32 animate-pulse rounded-sm bg-surface-2" />
      ) : (
        <p
          className={cn(
            'nums whitespace-nowrap font-display text-[clamp(1.125rem,10.5cqi,1.875rem)] font-semibold leading-[30px] text-text',
            valueClassName,
          )}
        >
          <CountUp value={value} format={format} />
        </p>
      )}
      {children}
    </div>
  );
}
