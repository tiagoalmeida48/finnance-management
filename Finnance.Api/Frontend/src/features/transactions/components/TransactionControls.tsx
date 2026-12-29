import { CheckCircle2, Clock, Copy, CreditCard, Trash2 } from 'lucide-react';
import { Badge, RowAction } from '@/shared/components/ui';
import { cn } from '@/shared/utils';
import type { Transaction } from '../types/transactions.types';

export interface TransactionHandlers {
  onToggleSelect: (id: number) => void;
  onTogglePaid: (transaction: Transaction) => void;
  onEdit: (transaction: Transaction) => void;
  onDuplicate: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
}

interface TransactionPaidButtonProps {
  transaction: Transaction;
  onTogglePaid: (transaction: Transaction) => void;
}

export function TransactionPaidButton({ transaction, onTogglePaid }: TransactionPaidButtonProps) {
  const isCard = Boolean(transaction.card);
  const Icon = isCard ? CreditCard : transaction.paid ? CheckCircle2 : Clock;
  const label = transaction.paid ? 'Marcar como pendente' : 'Marcar como pago';

  return (
    <button
      type="button"
      onClick={() => onTogglePaid(transaction)}
      disabled={isCard}
      className={cn(
        'flex shrink-0 rounded-full transition-colors',
        transaction.paid ? 'text-income' : 'text-text-hint hover:text-text',
      )}
      title={label}
      aria-label={label}
    >
      <Icon size={18} />
    </button>
  );
}

interface TransactionBadgesProps {
  transaction: Transaction;
  installment: string | null;
}

export function TransactionBadges({ transaction, installment }: TransactionBadgesProps) {
  return (
    <>
      {installment ? <Badge>{installment}</Badge> : null}
      {transaction.fixed ? <Badge variant="transfer">Recorrente</Badge> : null}
      {!transaction.paid ? <Badge variant="warning">Pendente</Badge> : null}
    </>
  );
}

type TransactionActionsProps = Pick<TransactionHandlers, 'onDuplicate' | 'onDelete'> & {
  transaction: Transaction;
};

export function TransactionActions({
  transaction,
  onDuplicate,
  onDelete,
}: TransactionActionsProps) {
  return (
    <div className="flex items-center justify-end gap-1">
      <RowAction icon={Copy} label="Duplicar" onClick={() => onDuplicate(transaction)} />
      <RowAction
        icon={Trash2}
        label="Excluir"
        tone="danger"
        onClick={() => onDelete(transaction)}
      />
    </div>
  );
}
