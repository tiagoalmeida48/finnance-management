import { useState } from 'react';
import type { useTransactionMutations } from './useTransactions';
import type { Transaction } from '../types/transactions.types';

export function useTransactionPayment({
  togglePaid: toggle,
  update,
}: ReturnType<typeof useTransactionMutations>) {
  const [pendingPay, setPendingPay] = useState<Transaction | null>(null);

  const togglePaid = (transaction: Transaction) => {
    if (!transaction.paid) {
      setPendingPay(transaction);
      return;
    }
    toggle.mutate(transaction.transaction);
  };

  const cancelPay = () => setPendingPay(null);

  const confirmPay = (paymentDate: string) => {
    if (!pendingPay) return;
    update.mutate(
      { transaction: pendingPay.transaction, paid: true, paymentDate },
      { onSuccess: cancelPay },
    );
  };

  return { pendingPay, togglePaid, cancelPay, confirmPay, paying: update.isPending };
}
