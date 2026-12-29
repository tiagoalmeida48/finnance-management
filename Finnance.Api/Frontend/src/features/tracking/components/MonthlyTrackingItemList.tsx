import { CheckCircle2, Clock3, CreditCard, Wallet } from 'lucide-react';
import { formatCurrency } from '../constants';
import type { TrackingItem } from '../types/tracking.types';

interface MonthlyTrackingItemListProps {
  items: TrackingItem[];
  onSelectItem: (item: TrackingItem) => void;
}

export function MonthlyTrackingItemList({ items, onSelectItem }: MonthlyTrackingItemListProps) {
  if (items.length === 0) {
    return (
      <p className="rounded-md bg-surface-2 py-4 text-center text-small text-text-muted">
        Nenhum lançamento neste mês.
      </p>
    );
  }

  return (
    <div className="-mx-1 flex flex-col border-t border-border pt-2">
      {items.map((item) => {
        const Icon = item.itemType === 'card' ? CreditCard : Wallet;
        return (
          <button
            key={`${item.itemType}-${item.id}`}
            type="button"
            onClick={() => onSelectItem(item)}
            className="flex w-full items-center gap-2 rounded-sm px-1 py-1 text-left transition-colors hover:bg-surface-2"
          >
            <Icon size={16} strokeWidth={1.75} className="shrink-0 text-text-muted" />
            <span
              className={`min-w-0 flex-1 truncate font-medium ${
                item.isPaid ? 'text-text-muted' : 'text-text'
              }`}
            >
              {item.name}
            </span>
            <span className="nums shrink-0 text-small font-semibold text-text-soft">
              {formatCurrency(item.total)}
            </span>
            {item.isPaid ? (
              <CheckCircle2 size={16} className="shrink-0 text-income" aria-label="Pago" />
            ) : (
              <Clock3 size={16} className="shrink-0 text-warning" aria-label="Pendente" />
            )}
          </button>
        );
      })}
    </div>
  );
}
