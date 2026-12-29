import { ArrowDownWideNarrow, ArrowUpNarrowWide } from 'lucide-react';
import type { SortDirection } from '@/shared/hooks/useSortableData';
import { cn } from '@/shared/utils';
import { Button } from './Button';
import { Select } from './Select';

interface SortSelectProps {
  options: { value: string; label: string }[];
  activeKey: string;
  direction: SortDirection;
  onSort: (key: string) => void;
  className?: string;
}

export function SortSelect({ options, activeKey, direction, onSort, className }: SortSelectProps) {
  const label = direction === 'asc' ? 'Ordem crescente' : 'Ordem decrescente';

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <Select
        aria-label="Ordenar por"
        className="h-ctl-sm rounded-sm text-small"
        options={options}
        value={activeKey}
        onChange={(event) => onSort(event.target.value)}
      />
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="w-ctl-sm p-0"
        aria-label={label}
        title={label}
        onClick={() => onSort(activeKey)}
      >
        {direction === 'asc' ? <ArrowUpNarrowWide size={16} /> : <ArrowDownWideNarrow size={16} />}
      </Button>
    </div>
  );
}
