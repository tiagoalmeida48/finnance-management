import { ChevronDown } from 'lucide-react';
import { cn } from '@/shared/utils';
import type { SortDirection } from '@/shared/hooks/useSortableData';

interface SortableThProps {
  label: string;
  sortKey: string;
  activeKey: string;
  direction: SortDirection;
  onSort: (key: string) => void;
  align?: 'left' | 'right' | 'center';
  className?: string;
}

export function SortableTh({
  label,
  sortKey,
  activeKey,
  direction,
  onSort,
  align = 'left',
  className,
}: SortableThProps) {
  const active = activeKey === sortKey;
  const alignClass =
    align === 'right' ? 'justify-end' : align === 'center' ? 'justify-center' : 'justify-start';

  return (
    <th
      aria-sort={active ? (direction === 'asc' ? 'ascending' : 'descending') : undefined}
      className={cn('px-cellx py-rowy', className)}
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={cn(
          'flex w-full items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.025em] transition-colors hover:text-text',
          active ? 'text-primary-text' : 'text-text-muted',
          alignClass,
        )}
      >
        <span>{label}</span>
        <ChevronDown
          size={14}
          className={cn(
            'shrink-0 transition-transform duration-150',
            active ? direction === 'asc' && 'rotate-180' : 'text-text-hint opacity-70',
          )}
        />
      </button>
    </th>
  );
}
