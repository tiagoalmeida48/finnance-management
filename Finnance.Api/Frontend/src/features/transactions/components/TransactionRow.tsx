import { Badge, Checkbox, RowTitle, TableRow, Td } from '@/shared/components/ui';
import { formatCurrency, onRowClick } from '@/shared/utils';
import { describeTransaction, type TransactionLookups } from './transactionDisplay';
import { transactionTypeBadge, transactionTypeLabel } from './transactionMeta';
import {
  TransactionActions,
  TransactionBadges,
  TransactionPaidButton,
  type TransactionHandlers,
} from './TransactionControls';
import type { Transaction } from '../types/transactions.types';

interface TransactionRowProps extends TransactionHandlers {
  transaction: Transaction;
  lookups: TransactionLookups;
  selected: boolean;
  isChild?: boolean;
}

export function TransactionRow({
  transaction,
  lookups,
  selected,
  isChild = false,
  onToggleSelect,
  onTogglePaid,
  onEdit,
  onDuplicate,
  onDelete,
}: TransactionRowProps) {
  const { source, target, dateLabel, installment, amountColor } = describeTransaction(
    transaction,
    lookups,
  );

  return (
    <TableRow
      selected={selected}
      className="cursor-pointer"
      onClick={onRowClick(() => onEdit(transaction))}
    >
      <Td className={isChild ? 'pl-8' : undefined}>
        <Checkbox
          checked={selected}
          onChange={() => onToggleSelect(transaction.transaction)}
          aria-label="Selecionar lançamento"
        />
      </Td>
      <Td>
        <TransactionPaidButton transaction={transaction} onTogglePaid={onTogglePaid} />
      </Td>
      <Td className="whitespace-nowrap text-text-soft">{dateLabel}</Td>
      <Td>
        <div className="flex flex-wrap items-center gap-2">
          <RowTitle
            onClick={() => onEdit(transaction)}
            className={transaction.paid ? 'text-text' : 'text-text-soft'}
          >
            {transaction.description}
          </RowTitle>
          <TransactionBadges transaction={transaction} installment={installment} />
        </div>
      </Td>
      <Td>
        <Badge variant={transactionTypeBadge(transaction.transactionType)}>
          {transactionTypeLabel(transaction.transactionType)}
        </Badge>
      </Td>
      <Td className="whitespace-nowrap">
        {source} <span className="text-small text-text-muted">{target}</span>
      </Td>
      <Td className={`whitespace-nowrap text-right font-semibold ${amountColor}`}>
        {formatCurrency(transaction.amount ?? 0)}
      </Td>
      <Td>
        <TransactionActions
          transaction={transaction}
          onDuplicate={onDuplicate}
          onDelete={onDelete}
        />
      </Td>
    </TableRow>
  );
}
