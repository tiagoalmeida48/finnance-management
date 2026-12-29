import { cn } from '@/shared/utils';

export interface SummaryStripItem {
  label: string;
  value: string;
  hint?: string;
  valueClassName?: string;
}

interface SummaryStripProps {
  items: SummaryStripItem[];
  loading?: boolean;
  className?: string;
}

export function SummaryStrip({ items, loading = false, className }: SummaryStripProps) {
  return (
    <dl
      className={cn(
        'grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border xl:grid-cols-4',
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="flex min-w-0 flex-col justify-between gap-x-3 bg-surface-2 px-3 py-2 xl:flex-row xl:items-baseline"
        >
          <dt className="text-small text-text-muted">
            {item.label}
            {item.hint && !loading ? (
              <span className="ml-1.5 text-text-hint">{item.hint}</span>
            ) : null}
          </dt>
          <dd className={cn('nums font-display font-semibold text-text', item.valueClassName)}>
            {loading ? (
              <span className="inline-block h-4 w-20 animate-pulse rounded-sm bg-surface-3" />
            ) : (
              item.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
