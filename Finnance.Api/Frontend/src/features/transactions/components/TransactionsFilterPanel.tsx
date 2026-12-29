import { CreditCard } from 'lucide-react';
import { Chip, Label, SelectMenu } from '@/shared/components/ui';
import { selectFilters, typeOptions } from './transactionFilterMeta';
import type { TransactionFilterOptions } from '../hooks/useTransactionFilterOptions';
import type { TransactionFilter } from '../types/transactions.types';

interface TransactionsFilterPanelProps {
  filter: TransactionFilter;
  options: TransactionFilterOptions;
  onChange: (patch: Partial<TransactionFilter>) => void;
  onTypeChange: (type: number) => void;
  onStatusChange: (isPaid: boolean | null) => void;
  onToggleHideCards: () => void;
}

export function TransactionsFilterPanel({
  filter,
  options,
  onChange,
  onTypeChange,
  onStatusChange,
  onToggleHideCards,
}: TransactionsFilterPanelProps) {
  return (
    <div
      id="transactions-filter-panel"
      className="space-y-3 rounded-md border border-border bg-surface-2 p-3"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {selectFilters.map(({ key, label, emptyLabel }) => (
          <div key={key}>
            <Label htmlFor={`filter-${key}`}>{label}</Label>
            <SelectMenu
              id={`filter-${key}`}
              placeholder={emptyLabel}
              options={[{ value: '', label: emptyLabel }, ...options[key]]}
              value={filter[key] || ''}
              onChange={(value) => onChange({ [key]: Number(value) || 0, offset: 0 })}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {typeOptions.map((option) => (
          <Chip
            key={option.value}
            active={filter.transactionType === option.value}
            onClick={() => onTypeChange(option.value)}
          >
            {option.label}
          </Chip>
        ))}
        <span className="mx-1 h-5 w-px bg-border" aria-hidden />
        <Chip
          active={filter.isPaid === false}
          onClick={() => onStatusChange(filter.isPaid === false ? null : false)}
        >
          Pendentes
        </Chip>
        <Chip active={filter.hideCreditCards} onClick={onToggleHideCards}>
          <CreditCard size={14} />
          Ocultar cartão
        </Chip>
      </div>
    </div>
  );
}
