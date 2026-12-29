import { CreditCard, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { StatCard } from '@/shared/components/ui';
import { cn, formatCurrency } from '@/shared/utils';
import type { DashboardStats } from '../types/dashboard.types';

interface DashboardSummaryProps {
  stats: DashboardStats | undefined;
  isLoading: boolean;
}

const hintClass = 'nums text-small text-text-hint';

export function DashboardSummary({ stats, isLoading }: DashboardSummaryProps) {
  const balance = stats?.totalBalance ?? 0;
  const delta = stats?.netFlowDelta ?? 0;
  const hasNetHistory = stats?.hasNetHistory ?? false;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Saldo total"
        icon={Wallet}
        value={balance}
        format={formatCurrency}
        loading={isLoading}
        valueClassName={balance < 0 ? 'text-expense' : undefined}
      >
        {!isLoading && hasNetHistory && (
          <p className={hintClass}>
            <span className={cn('font-medium', delta >= 0 ? 'text-income' : 'text-expense')}>
              {delta >= 0 ? '+' : '-'}
              {formatCurrency(Math.abs(delta))}
            </span>{' '}
            vs mês anterior
          </p>
        )}
      </StatCard>

      <StatCard
        label="Receitas"
        icon={TrendingUp}
        iconTone="income"
        value={stats?.monthlyIncome ?? 0}
        format={formatCurrency}
        loading={isLoading}
      >
        <p className={hintClass}>Média mensal {formatCurrency(stats?.avgMonthlyIncome ?? 0)}</p>
      </StatCard>

      <StatCard
        label="Despesas"
        icon={TrendingDown}
        iconTone="expense"
        value={stats?.monthlyExpenses ?? 0}
        format={formatCurrency}
        loading={isLoading}
      >
        <p className={hintClass}>Média mensal {formatCurrency(stats?.avgMonthlyExpenses ?? 0)}</p>
      </StatCard>

      <StatCard
        label="Limite disponível"
        icon={CreditCard}
        value={stats?.totalAvailableLimit ?? 0}
        format={formatCurrency}
        loading={isLoading}
      >
        <p className={hintClass}>Soma dos seus cartões</p>
      </StatCard>
    </div>
  );
}
