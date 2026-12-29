import { SummaryStrip } from '@/shared/components/ui';
import { formatCurrency } from '@/shared/utils';
import type { FinancesTotals } from '../hooks/useFinancesPageLogic';

export function FinancesSummary({ totals }: { totals: FinancesTotals }) {
  const { balance, creditLimit, usage, available } = totals;
  const percent = creditLimit > 0 ? Math.round((usage / creditLimit) * 100) : 0;

  return (
    <SummaryStrip
      items={[
        {
          label: 'Saldo total',
          value: formatCurrency(balance),
          valueClassName: balance < 0 ? 'text-expense' : undefined,
        },
        { label: 'Limite dos cartões', value: formatCurrency(creditLimit) },
        { label: 'Limite usado', hint: `${percent}%`, value: formatCurrency(usage) },
        { label: 'Limite disponível', value: formatCurrency(available) },
      ]}
    />
  );
}
