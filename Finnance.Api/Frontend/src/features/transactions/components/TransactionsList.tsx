import { Pagination } from '@/shared/components/ui';
import { useUiPreferences } from '@/shared/stores';
import { TransactionsCards } from './TransactionsCards';
import { TransactionsTable } from './TransactionsTable';
import { useAccountsLookup, useCardsLookup, useCategoriesLookup } from '../hooks/useLookups';
import type { Transaction, TransactionListItem } from '../types/transactions.types';

interface TransactionsListProps {
  items: TransactionListItem[];
  selectedIds: number[];
  page: number;
  totalLines: number;
  hasNextPage: boolean;
  expandedGroups: Record<string, boolean>;
  onToggleGroup: (id: string) => void;
  onToggleSelect: (id: number) => void;
  onToggleSelectAll: (checked: boolean) => void;
  onTogglePaid: (transaction: Transaction) => void;
  onEdit: (transaction: Transaction) => void;
  onDuplicate: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
  onPageChange: (page: number) => void;
  sortField: string;
  sortAsc: boolean;
  onSort: (field: string) => void;
}

function visibleIds(items: TransactionListItem[]): number[] {
  return items.flatMap((item) =>
    item.isGroup && item.group
      ? item.group.items.map((t) => t.transaction)
      : item.transaction
        ? [item.transaction.transaction]
        : [],
  );
}

export function TransactionsList({
  items,
  selectedIds,
  page,
  totalLines,
  hasNextPage,
  expandedGroups,
  onToggleGroup,
  onToggleSelect,
  onToggleSelectAll,
  onTogglePaid,
  onEdit,
  onDuplicate,
  onDelete,
  onPageChange,
  sortField,
  sortAsc,
  onSort,
}: TransactionsListProps) {
  const { view } = useUiPreferences();
  const accounts = useAccountsLookup();
  const categories = useCategoriesLookup();
  const cards = useCardsLookup();

  const allIds = visibleIds(items);
  const allSelected = allIds.length > 0 && allIds.every((id) => selectedIds.includes(id));
  const someSelected = !allSelected && allIds.some((id) => selectedIds.includes(id));
  const View = view === 'table' ? TransactionsTable : TransactionsCards;

  return (
    <div className="border-t border-border">
      <div>
        <View
          items={items}
          lookups={{
            accounts: accounts.data ?? [],
            categories: categories.data ?? [],
            cards: cards.data ?? [],
          }}
          selectedIds={selectedIds}
          allSelected={allSelected}
          someSelected={someSelected}
          expandedGroups={expandedGroups}
          onToggleGroup={onToggleGroup}
          onToggleSelectAll={onToggleSelectAll}
          sort={{ activeKey: sortField, direction: sortAsc ? 'asc' : 'desc', onSort }}
          handlers={{ onToggleSelect, onTogglePaid, onEdit, onDuplicate, onDelete }}
        />
      </div>

      <Pagination
        page={page}
        summary={`${totalLines} ${totalLines === 1 ? 'lançamento' : 'lançamentos'}`}
        hasNextPage={hasNextPage}
        onPrev={() => onPageChange(page - 1)}
        onNext={() => onPageChange(page + 1)}
      />
    </div>
  );
}
