import { Fragment } from 'react';
import { CardGrid, Checkbox, SortSelect } from '@/shared/components/ui';
import { TransactionCard } from './TransactionCard';
import { TransactionGroupCard } from './TransactionGroupCard';
import type { TransactionsViewProps } from './TransactionsTable';
import type { Transaction } from '../types/transactions.types';

const sortOptions = [
  { value: 'payment_date', label: 'Data' },
  { value: 'description', label: 'Descrição' },
  { value: 'transaction_type', label: 'Tipo' },
  { value: 'amount', label: 'Valor' },
];

export function TransactionsCards({
  items,
  lookups,
  selectedIds,
  allSelected,
  someSelected,
  expandedGroups,
  onToggleGroup,
  onToggleSelectAll,
  sort,
  handlers,
}: TransactionsViewProps) {
  const renderItem = (transaction: Transaction, isChild: boolean) => (
    <TransactionCard
      key={transaction.transaction}
      transaction={transaction}
      lookups={lookups}
      isChild={isChild}
      selected={selectedIds.includes(transaction.transaction)}
      {...handlers}
    />
  );

  return (
    <div className="space-y-3 p-4">
      <div className="flex items-center justify-between gap-3">
        <label className="flex cursor-pointer items-center gap-2 text-small text-text-soft">
          <Checkbox
            checked={allSelected}
            indeterminate={someSelected}
            onChange={(event) => onToggleSelectAll(event.target.checked)}
          />
          Selecionar todos
        </label>
        <SortSelect options={sortOptions} {...sort} />
      </div>

      <CardGrid>
        {items.map((item) => {
          if (item.group) {
            const group = item.group;
            const groupKey = `${group.type}-${group.groupId}`;
            const expanded = Boolean(expandedGroups[groupKey]);
            return (
              <Fragment key={groupKey}>
                <TransactionGroupCard
                  group={group}
                  expanded={expanded}
                  selectedIds={selectedIds}
                  onToggle={() => onToggleGroup(groupKey)}
                  onToggleSelect={handlers.onToggleSelect}
                />
                {expanded && group.items.map((child) => renderItem(child, true))}
              </Fragment>
            );
          }
          return item.transaction ? renderItem(item.transaction, false) : null;
        })}
      </CardGrid>
    </div>
  );
}
