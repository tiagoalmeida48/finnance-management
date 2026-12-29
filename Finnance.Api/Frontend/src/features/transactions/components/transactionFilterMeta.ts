import { TransactionTypeId } from '@/config/constants';
import type { TransactionFilterOptions } from '../hooks/useTransactionFilterOptions';
import type { TransactionFilter } from '../types/transactions.types';

export const typeOptions = [
  { value: TransactionTypeId.INCOME, label: 'Receitas' },
  { value: TransactionTypeId.EXPENSE, label: 'Despesas' },
  { value: TransactionTypeId.TRANSFER, label: 'Transferências' },
];

export const selectFilters = [
  { key: 'category', label: 'Categoria', emptyLabel: 'Todas' },
  { key: 'paymentMethod', label: 'Pagamento', emptyLabel: 'Todos' },
  { key: 'account', label: 'Conta', emptyLabel: 'Todas' },
  { key: 'card', label: 'Cartão', emptyLabel: 'Todos' },
] as const;

export const clearedFilters: Partial<TransactionFilter> = {
  category: 0,
  paymentMethod: 0,
  account: 0,
  card: 0,
  transactionType: 0,
  isPaid: null,
  hideCreditCards: false,
  offset: 0,
};

interface ActiveFilter {
  key: string;
  label: string;
  patch: Partial<TransactionFilter>;
}

export function getActiveFilters(
  filter: TransactionFilter,
  options: TransactionFilterOptions,
): ActiveFilter[] {
  const active: ActiveFilter[] = [];
  const type = typeOptions.find((option) => option.value === filter.transactionType);

  if (type) {
    active.push({ key: 'type', label: type.label, patch: { transactionType: 0, offset: 0 } });
  }
  if (filter.isPaid === false) {
    active.push({ key: 'status', label: 'Pendentes', patch: { isPaid: null, offset: 0 } });
  }
  if (filter.hideCreditCards) {
    active.push({
      key: 'hideCards',
      label: 'Sem cartão',
      patch: { hideCreditCards: false, offset: 0 },
    });
  }
  selectFilters.forEach(({ key, label }) => {
    if (!filter[key]) return;
    const name = options[key].find((option) => option.value === filter[key])?.label ?? '…';
    active.push({ key, label: `${label}: ${name}`, patch: { [key]: 0, offset: 0 } });
  });

  return active;
}
