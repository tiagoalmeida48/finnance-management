import { Fragment } from 'react';
import { Checkbox, SortableTh, Table, TableHead, Th } from '@/shared/components/ui';
import type { SortDirection } from '@/shared/hooks';
import type { TransactionHandlers } from './TransactionControls';
import type { TransactionLookups } from './transactionDisplay';
import { TransactionGroupRow } from './TransactionGroupRow';
import { TransactionRow } from './TransactionRow';
import type { Transaction, TransactionListItem } from '../types/transactions.types';

export interface TransactionsViewProps {
  items: TransactionListItem[];
  lookups: TransactionLookups;
  selectedIds: number[];
  allSelected: boolean;
  someSelected: boolean;
  expandedGroups: Record<string, boolean>;
  onToggleGroup: (id: string) => void;
  onToggleSelectAll: (checked: boolean) => void;
  sort: { activeKey: string; direction: SortDirection; onSort: (field: string) => void };
  handlers: TransactionHandlers;
}

export function TransactionsTable({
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
    <TransactionRow
      key={transaction.transaction}
      transaction={transaction}
      lookups={lookups}
      isChild={isChild}
      selected={selectedIds.includes(transaction.transaction)}
      {...handlers}
    />
  );

  return (
    <Table className="min-w-[820px]">
      <TableHead>
        <tr>
          <Th className="w-px">
            <Checkbox
              checked={allSelected}
              indeterminate={someSelected}
              onChange={(event) => onToggleSelectAll(event.target.checked)}
              aria-label="Selecionar todos"
            />
          </Th>
          <Th className="w-px" />
          <SortableTh label="Data" sortKey="payment_date" {...sort} />
          <SortableTh label="Descrição" sortKey="description" {...sort} />
          <SortableTh label="Tipo" sortKey="transaction_type" {...sort} />
          <Th>Origem</Th>
          <SortableTh label="Valor" sortKey="amount" {...sort} align="right" />
          <Th className="w-px" />
        </tr>
      </TableHead>
      <tbody>
        {items.map((item) => {
          if (item.group) {
            const group = item.group;
            const groupKey = `${group.type}-${group.groupId}`;
            const expanded = Boolean(expandedGroups[groupKey]);
            return (
              <Fragment key={groupKey}>
                <TransactionGroupRow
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
      </tbody>
    </Table>
  );
}
