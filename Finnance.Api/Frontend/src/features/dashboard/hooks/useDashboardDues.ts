import { useMemo } from 'react';
import { addDays, differenceInCalendarDays, format, parseISO, startOfDay } from 'date-fns';
import { InvoiceStatusId, TransactionTypeId } from '@/config/constants';
import { useCards, useCardsStats, useInvoicesByYears } from '@/features/cards';
import { useTransactionsList, type TransactionFilter } from '@/features/transactions';
import { DUE_WINDOW_DAYS, NEAR_LIMIT_RATIO } from '../constants';
import type { CardNearLimit, DueItem } from '../types/due.types';

function buildWindow() {
  const today = startOfDay(new Date());
  const start = addDays(today, -DUE_WINDOW_DAYS);
  const end = addDays(today, DUE_WINDOW_DAYS);
  const filter: TransactionFilter = {
    account: 0,
    category: 0,
    card: 0,
    paymentMethod: 0,
    transactionType: TransactionTypeId.EXPENSE,
    search: '',
    hideCreditCards: true,
    onlyInstallments: false,
    startDate: format(start, 'yyyy-MM-dd'),
    endDate: format(end, 'yyyy-MM-dd'),
    isPaid: false,
    sortAsc: true,
    sortField: 'payment_date',
    limit: 100,
    offset: 0,
  };
  return {
    today,
    start,
    end,
    filter,
    years: [...new Set([start.getFullYear(), end.getFullYear()])],
  };
}

const parseDay = (value: string) => parseISO(value.slice(0, 10));

export function useDashboardDues() {
  const { today, start, end, filter, years } = useMemo(() => buildWindow(), []);
  const transactionsQuery = useTransactionsList(filter);
  const invoicesQuery = useInvoicesByYears(years);
  const cardsQuery = useCards(true);
  const statsQuery = useCardsStats();

  const cards = new Map((cardsQuery.data ?? []).map((card) => [card.creditCard, card]));

  const bills: DueItem[] = (transactionsQuery.data ?? []).flatMap((item) => {
    if (!item.paymentDate) return [];
    const dueDate = parseDay(item.paymentDate);
    return {
      id: item.transaction,
      name: item.description,
      total: item.amount ?? 0,
      remaining: item.amount ?? 0,
      isPaid: false,
      itemType: 'fixed' as const,
      account: item.account,
      dueDate,
      daysLeft: differenceInCalendarDays(dueDate, today),
    };
  });

  const invoices: DueItem[] = invoicesQuery.invoices.flatMap((invoice) => {
    if (!invoice.active || !invoice.dueDate || invoice.totalAmount <= 0) return [];
    if (invoice.invoiceStatus === InvoiceStatusId.PAID) return [];
    const dueDate = parseDay(invoice.dueDate);
    if (dueDate < start || dueDate > end) return [];
    const card = cards.get(invoice.card);
    return {
      id: invoice.creditCardInvoice,
      name: `Fatura ${card?.name ?? 'do cartão'}`,
      total: invoice.totalAmount,
      remaining: invoice.totalAmount - invoice.paidAmount,
      isPaid: false,
      itemType: 'card' as const,
      account: card?.bankAccount ?? null,
      dueDate,
      daysLeft: differenceInCalendarDays(dueDate, today),
    };
  });

  const dues = [...bills, ...invoices].sort((a, b) => a.daysLeft - b.daysLeft);

  const cardsNearLimit: CardNearLimit[] = (statsQuery.data ?? [])
    .flatMap((stats) => {
      const card = cards.get(stats.creditCard);
      if (!card?.active || stats.creditLimit <= 0) return [];
      if (stats.usage / stats.creditLimit < NEAR_LIMIT_RATIO) return [];
      return { ...stats, name: card.name };
    })
    .sort((a, b) => b.usage / b.creditLimit - a.usage / a.creditLimit);

  return {
    dues,
    duesTotal: dues.reduce((sum, item) => sum + item.remaining, 0),
    overdueCount: dues.filter((item) => item.daysLeft < 0).length,
    cardsNearLimit,
    isLoading: transactionsQuery.isLoading || invoicesQuery.isLoading || cardsQuery.isLoading,
    isError: transactionsQuery.isError || invoicesQuery.isError,
  };
}
