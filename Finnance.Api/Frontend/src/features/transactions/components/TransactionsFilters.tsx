import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Button, Chip, Input, PeriodStepper, SegmentedControl } from '@/shared/components/ui';
import { useDisclosure } from '@/shared/hooks';
import { clearedFilters, getActiveFilters } from './transactionFilterMeta';
import { TransactionsFilterPanel } from './TransactionsFilterPanel';
import { useTransactionFilterOptions } from '../hooks/useTransactionFilterOptions';
import type { TransactionViewMode } from '../hooks/useTransactionsPageLogic';
import type { TransactionFilter } from '../types/transactions.types';

interface TransactionsFiltersProps {
  filter: TransactionFilter;
  viewMode: TransactionViewMode;
  monthLabel: string;
  onChange: (patch: Partial<TransactionFilter>) => void;
  onTypeChange: (type: number) => void;
  onStatusChange: (isPaid: boolean | null) => void;
  onToggleHideCards: () => void;
  onViewChange: (mode: TransactionViewMode) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

const viewOptions = [
  { value: 'month', label: 'Mês' },
  { value: 'general', label: 'Geral' },
  { value: 'installments', label: 'Parcelados' },
];

export function TransactionsFilters({
  filter,
  viewMode,
  monthLabel,
  onChange,
  onTypeChange,
  onStatusChange,
  onToggleHideCards,
  onViewChange,
  onPrevMonth,
  onNextMonth,
}: TransactionsFiltersProps) {
  const { isOpen, toggle } = useDisclosure(false);
  const options = useTransactionFilterOptions();
  const activeFilters = getActiveFilters(filter, options);

  return (
    <div className="space-y-3 px-4 py-3 sm:px-6">
      <div className="flex flex-wrap items-center gap-2">
        <SegmentedControl
          value={viewMode}
          options={viewOptions}
          onChange={(value) => onViewChange(value as TransactionViewMode)}
        />
        {viewMode === 'month' ? (
          <PeriodStepper
            label={monthLabel}
            prevLabel="Mês anterior"
            nextLabel="Próximo mês"
            onPrev={onPrevMonth}
            onNext={onNextMonth}
          />
        ) : null}
        <div className="min-w-40 flex-1">
          <Input
            type="search"
            aria-label="Buscar por descrição"
            className="h-9"
            icon={Search}
            placeholder="Buscar por descrição…"
            value={filter.search}
            onChange={(event) => onChange({ search: event.target.value, offset: 0 })}
          />
        </div>
        <Button
          type="button"
          variant="outline"
          className="h-9"
          aria-expanded={isOpen}
          aria-controls="transactions-filter-panel"
          onClick={toggle}
        >
          <SlidersHorizontal size={16} />
          Filtros
          {activeFilters.length > 0 ? ` (${activeFilters.length})` : ''}
        </Button>
      </div>

      {isOpen ? (
        <TransactionsFilterPanel
          filter={filter}
          options={options}
          onChange={onChange}
          onTypeChange={onTypeChange}
          onStatusChange={onStatusChange}
          onToggleHideCards={onToggleHideCards}
        />
      ) : null}

      {activeFilters.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2">
          {activeFilters.map((item) => (
            <Chip
              key={item.key}
              active
              aria-label={`Remover filtro ${item.label}`}
              onClick={() => onChange(item.patch)}
            >
              {item.label}
              <X size={14} aria-hidden />
            </Chip>
          ))}
          <Button type="button" variant="ghost" size="sm" onClick={() => onChange(clearedFilters)}>
            Limpar filtros
          </Button>
        </div>
      ) : null}
    </div>
  );
}
