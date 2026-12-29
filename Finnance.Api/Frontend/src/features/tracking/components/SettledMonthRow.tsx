import { CheckCircle2, ChevronDown } from 'lucide-react';
import { formatCurrency } from '../constants';
import { MonthlyTrackingItemList } from './MonthlyTrackingItemList';
import type { MonthlyTrackingData, TrackingItem } from '../types/tracking.types';

interface SettledMonthRowProps {
  data: MonthlyTrackingData;
  expanded: boolean;
  onToggle: () => void;
  onSelectItem: (item: TrackingItem) => void;
}

export function SettledMonthRow({ data, expanded, onToggle, onSelectItem }: SettledMonthRowProps) {
  return (
    <div className="rounded-md border border-border bg-surface">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left transition-colors hover:bg-surface-2"
      >
        <CheckCircle2 size={16} className="shrink-0 text-income" aria-hidden />
        <span className="min-w-0 flex-1 truncate font-medium capitalize text-text">
          {data.monthName}
        </span>
        <span className="nums text-small text-text-soft">{formatCurrency(data.totalAmount)}</span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-text-muted transition-transform ${expanded ? 'rotate-180' : ''}`}
        />
      </button>
      {expanded ? (
        <div className="px-3 pb-2">
          <MonthlyTrackingItemList items={data.items} onSelectItem={onSelectItem} />
        </div>
      ) : null}
    </div>
  );
}
