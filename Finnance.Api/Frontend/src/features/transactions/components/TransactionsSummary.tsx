import { SummaryStrip } from '@/shared/components/ui';
import { formatCurrency } from '@/shared/utils';
import type { TransactionSummary } from '../types/transactions.types';

interface TransactionsSummaryProps {
  summary: TransactionSummary | undefined;
  loading: boolean;
}

function balanceColor(balance: number) {
  if (balance === 0) return undefined;
  return balance > 0 ? 'text-income' : 'text-expense';
}

export function TransactionsSummary({ summary, loading }: TransactionsSummaryProps) {
  const income = summary?.income ?? 0;
  const expense = summary?.expense ?? 0;
  const balance = income - expense;

  return (
    <div className="px-4 pb-3 sm:px-6">
      <SummaryStrip
        loading={loading}
        items={[
          { label: 'Receitas', value: formatCurrency(income), valueClassName: 'text-income' },
          { label: 'Despesas', value: formatCurrency(expense), valueClassName: 'text-expense' },
          {
            label: 'Saldo',
            value: formatCurrency(Math.abs(balance)),
            valueClassName: balanceColor(balance),
          },
          {
            label: 'Pendente',
            value: formatCurrency(summary?.payable ?? 0),
            valueClassName: 'text-warning',
          },
        ]}
      />
    </div>
  );
}
