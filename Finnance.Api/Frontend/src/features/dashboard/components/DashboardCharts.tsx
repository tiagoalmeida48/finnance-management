import { DashboardCashFlowChart } from './charts/DashboardCashFlowChart';
import { DashboardCategoriesChart } from './charts/DashboardCategoriesChart';
import type { DashboardCategoryPoint, DashboardChartPoint } from '../types/dashboard.types';

interface DashboardChartsProps {
  chartData: DashboardChartPoint[] | undefined;
  categories: DashboardCategoryPoint[] | undefined;
}

export function DashboardCharts({ chartData, categories }: DashboardChartsProps) {
  return (
    <>
      <div className="min-w-0">
        <DashboardCashFlowChart chartData={chartData ?? []} />
      </div>
      <div className="min-w-0">
        <DashboardCategoriesChart categories={categories ?? []} />
      </div>
    </>
  );
}
