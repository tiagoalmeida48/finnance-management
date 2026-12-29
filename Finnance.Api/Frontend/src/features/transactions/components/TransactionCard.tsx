import { Checkbox, ItemCard, RowTitle } from '@/shared/components/ui';
import { cn, formatCurrency, onRowClick } from '@/shared/utils';
import { describeTransaction, type TransactionLookups } from './transactionDisplay';
import { transactionTypeLabel } from './transactionMeta';
import {
  TransactionActions,
  TransactionBadges,
  TransactionPaidButton,
  type TransactionHandlers,
} from './TransactionControls';
import type { Transaction } from '../types/transactions.types';

interface TransactionCardProps extends TransactionHandlers {
  transaction: Transaction;
  lookups: TransactionLookups;
  selected: boolean;
  isChild?: boolean;
}

export function TransactionCard({
  transaction,
  lookups,
  selected,
  isChild = false,
  onToggleSelect,
  onTogglePaid,
  onEdit,
  onDuplicate,
  onDelete,
}: TransactionCardProps) {
  const { source, target, dateLabel, installment, amountColor } = describeTransaction(
    transaction,
    lookups,
  );

  const details = [
    dateLabel,
    transactionTypeLabel(transaction.transactionType),
    source,
    target,
  ].join(' · ');

  return (
    <ItemCard
      selected={selected}
      className={cn('cursor-pointer', isChild && !selected && 'bg-surface-2')}
      onClick={onRowClick(() => onEdit(transaction))}
    >
      <div className="flex items-center gap-2">
        <Checkbox
          checked={selected}
          onChange={() => onToggleSelect(transaction.transaction)}
          aria-label="Selecionar lançamento"
        />
        <RowTitle
          onClick={() => onEdit(transaction)}
          className="flex-1 truncate font-semibold text-text"
          title={transaction.description}
        >
          {transaction.description}
        </RowTitle>
        <span className={`nums shrink-0 font-semibold ${amountColor}`}>
          {formatCurrency(transaction.amount ?? 0)}
        </span>
      </div>

      <p className="nums truncate text-small text-text-muted" title={details}>
        {details}
      </p>

      <div className="mt-auto flex items-center gap-2">
        <TransactionPaidButton transaction={transaction} onTogglePaid={onTogglePaid} />
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
          <TransactionBadges transaction={transaction} installment={installment} />
        </div>
        <TransactionActions
          transaction={transaction}
          onDuplicate={onDuplicate}
          onDelete={onDelete}
        />
      </div>
    </ItemCard>
  );
}
