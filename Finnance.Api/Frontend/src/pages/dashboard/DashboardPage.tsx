import { PageHeader } from '@/shared/components/ui';
import {
  DashboardCardLimits,
  DashboardCharts,
  DashboardDues,
  DashboardFilters,
  DashboardRecentTransactions,
  DashboardSummary,
  useDashboardDues,
  useDashboardPageLogic,
} from '@/features/dashboard';

export function DashboardPage() {
  const {
    greeting,
    selectedYear,
    setSelectedYear,
    stats,
    chartData,
    categories,
    recentTransactions,
    isLoading,
  } = useDashboardPageLogic();
  const { dues, duesTotal, overdueCount, cardsNearLimit, ...duesStatus } = useDashboardDues();

  return (
    <div className="flex grow flex-col gap-4">
      <PageHeader
        variant="plain"
        title={greeting}
        description="Seu saldo, receitas, despesas e movimentações recentes."
        actions={<DashboardFilters selectedYear={selectedYear} setSelectedYear={setSelectedYear} />}
      />

      <DashboardSummary stats={stats} isLoading={isLoading} />

      <div className="flex flex-col gap-4 xl:flex-row">
        <div className="min-w-0 flex-1">
          <DashboardDues
            dues={dues}
            total={duesTotal}
            overdueCount={overdueCount}
            {...duesStatus}
          />
        </div>
        {cardsNearLimit.length > 0 ? (
          <div className="min-w-0 xl:w-88">
            <DashboardCardLimits cards={cardsNearLimit} />
          </div>
        ) : null}
      </div>

      <div className="grid grow grid-cols-1 gap-4 lg:grid-cols-[1.5fr_1fr] 3xl:grid-cols-[1.7fr_1fr_1.1fr]">
        <DashboardCharts chartData={chartData} categories={categories} />
        <div className="min-w-0 lg:col-span-2 3xl:col-span-1">
          <DashboardRecentTransactions transactions={recentTransactions} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}
