import { useState } from 'react';
import { InvoiceStatusId } from '@/config/constants';
import {
  useCards,
  useDeleteInvoiceTransaction,
  useInvoiceTransactions,
  usePayBill,
} from './useCards';
import type { CreditCardInvoice, Transaction } from '../types/cards.types';

export function useInvoiceRowLogic(invoice: CreditCardInvoice) {
  const [expanded, setExpanded] = useState(false);
  const [payOpen, setPayOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Transaction | null>(null);
  const [sortField, setSortField] = useState('payment_date');
  const [sortAsc, setSortAsc] = useState(false);
  const payBill = usePayBill();
  const deleteTransaction = useDeleteInvoiceTransaction();
  const cardsQuery = useCards();
  const defaultAccount = cardsQuery.data?.find((c) => c.creditCard === invoice.card)?.bankAccount;
  const isSettled = invoice.invoiceStatus === InvoiceStatusId.PAID;
  const transactionsQuery = useInvoiceTransactions(
    expanded ? invoice.creditCardInvoice : null,
    sortField,
    sortAsc,
  );
  const transactions = transactionsQuery.data ?? [];

  const toggleSort = (field: string) => {
    if (field === sortField) {
      setSortAsc((value) => !value);
      return;
    }
    setSortField(field);
    setSortAsc(true);
  };

  const handlePay = (input: { account: number; paymentDate: string }) => {
    payBill.mutate(
      {
        invoice: invoice.creditCardInvoice,
        account: input.account,
        paymentDate: input.paymentDate,
      },
      { onSuccess: () => setPayOpen(false) },
    );
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    deleteTransaction.mutate(pendingDelete.transaction, {
      onSuccess: () => setPendingDelete(null),
    });
  };

  return {
    expanded,
    toggleExpanded: () => setExpanded((value) => !value),
    isSettled,
    payOpen,
    openPay: () => setPayOpen(true),
    closePay: () => setPayOpen(false),
    handlePay,
    paying: payBill.isPending,
    defaultAccount,
    transactions,
    loadingTransactions: transactionsQuery.isLoading,
    sortField,
    sortAsc,
    toggleSort,
    editing,
    setEditing,
    pendingDelete,
    setPendingDelete,
    confirmDelete,
    deleting: deleteTransaction.isPending,
  };
}

export type InvoiceRowLogic = ReturnType<typeof useInvoiceRowLogic>;
