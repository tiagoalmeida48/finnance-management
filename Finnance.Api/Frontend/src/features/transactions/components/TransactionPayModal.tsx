import { useState } from 'react';
import { Wallet } from 'lucide-react';
import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
} from '@/shared/components/ui';
import { TransactionTypeId } from '@/config/constants';
import { formatCurrency, todayInputValue } from '@/shared/utils';
import type { Transaction } from '../types/transactions.types';

interface TransactionPayModalProps {
  transaction: Transaction;
  isPending: boolean;
  onClose: () => void;
  onConfirm: (paymentDate: string) => void;
}

export function TransactionPayModal({
  transaction,
  isPending,
  onClose,
  onConfirm,
}: TransactionPayModalProps) {
  const [paymentDate, setPaymentDate] = useState(todayInputValue);
  const action =
    transaction.transactionType === TransactionTypeId.INCOME ? 'recebimento' : 'pagamento';

  return (
    <Dialog open onOpenChange={(value) => (value ? undefined : onClose())}>
      <DialogContent>
        <DialogHeader icon={Wallet}>
          <DialogTitle>Registrar {action}</DialogTitle>
        </DialogHeader>

        <div className="mb-4 rounded-md border border-border bg-surface-2 px-4 py-3">
          <p className="truncate font-semibold text-text">{transaction.description}</p>
          <p className="nums text-small text-text-muted">
            {formatCurrency(transaction.amount ?? 0)}
          </p>
        </div>

        <div className="flex flex-col">
          <Label htmlFor="transaction-pay-date">Data do {action}</Label>
          <Input
            id="transaction-pay-date"
            type="date"
            value={paymentDate}
            onChange={(event) => setPaymentDate(event.target.value)}
          />
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isPending}>
            Cancelar
          </Button>
          <Button
            onClick={() => onConfirm(paymentDate)}
            loading={isPending}
            disabled={!paymentDate}
          >
            Confirmar {action}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
