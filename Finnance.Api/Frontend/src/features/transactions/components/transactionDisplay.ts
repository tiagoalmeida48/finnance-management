import { TransactionTypeId } from '@/config/constants';
import { formatDate } from '@/shared/utils';
import type {
  BankAccountLookup,
  CategoryLookup,
  CreditCardLookup,
  Transaction,
} from '../types/transactions.types';

export interface TransactionLookups {
  accounts: BankAccountLookup[];
  categories: CategoryLookup[];
  cards: CreditCardLookup[];
}

function installmentLabel(transaction: Transaction): string | null {
  if (!transaction.installmentNumber) return null;
  if (transaction.totalInstallments) {
    return `${transaction.installmentNumber}/${transaction.totalInstallments}`;
  }
  return `${transaction.installmentNumber}ª parcela`;
}

function findName<T>(items: T[], idKey: keyof T, nameKey: keyof T, id: number | null): string {
  if (!id) return '—';
  const match = items.find((item) => Number(item[idKey]) === id);
  return match ? String(match[nameKey]) : '—';
}

export function transactionAmountColor(transactionType: number): string {
  if (transactionType === TransactionTypeId.TRANSFER) return 'text-transfer';
  return transactionType === TransactionTypeId.INCOME ? 'text-income' : 'text-expense';
}

export function describeTransaction(
  transaction: Transaction,
  { accounts, categories, cards }: TransactionLookups,
) {
  const isTransfer = transaction.transactionType === TransactionTypeId.TRANSFER;
  const date = transaction.card
    ? (transaction.purchaseDate ?? transaction.paymentDate)
    : (transaction.paymentDate ?? transaction.purchaseDate);
  const source = transaction.card
    ? findName(cards, 'creditCard', 'name', transaction.card)
    : findName(accounts, 'bankAccount', 'name', transaction.account);
  const target = isTransfer
    ? `→ ${findName(accounts, 'bankAccount', 'name', transaction.toAccount)}`
    : findName(categories, 'category', 'name', transaction.category);

  return {
    source,
    target,
    dateLabel: date ? formatDate(`${date.slice(0, 10)}T12:00:00`) : '—',
    installment: installmentLabel(transaction),
    amountColor: transactionAmountColor(transaction.transactionType),
  };
}
