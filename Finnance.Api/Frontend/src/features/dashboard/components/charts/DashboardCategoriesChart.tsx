import { ChartBarDecreasing } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  EntityIcon,
} from '@/shared/components/ui';
import { formatCurrency } from '@/shared/utils';
import type { DashboardCategoryPoint } from '../../types/dashboard.types';

interface DashboardCategoriesChartProps {
  categories: DashboardCategoryPoint[];
}

function formatShare(share: number) {
  if (share > 0 && share < 0.1) return '<0,1%';
  return `${share.toFixed(1).replace('.', ',')}%`;
}

export function DashboardCategoriesChart({ categories }: DashboardCategoriesChartProps) {
  const total = categories.reduce((sum, category) => sum + category.value, 0);
  const largest = Math.max(0, ...categories.map((category) => category.value));

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Despesas por categoria</CardTitle>
        {categories.length > 0 ? (
          <span className="nums font-semibold text-text">{formatCurrency(total)}</span>
        ) : null}
      </CardHeader>
      <CardContent className="@container p-3">
        {categories.length === 0 ? (
          <EmptyState
            icon={ChartBarDecreasing}
            title="Nenhuma despesa no período"
            description="As categorias aparecem aqui conforme você lança despesas."
          />
        ) : (
          <ol className="gap-4 @2xl:columns-2">
            {categories.map((category) => {
              const width = largest > 0 ? Math.max(0, (category.value / largest) * 100) : 0;
              const share = total > 0 ? (category.value / total) * 100 : 0;
              return (
                <li
                  key={category.name}
                  className="relative mb-1 flex h-8 break-inside-avoid items-center gap-2 overflow-hidden rounded-sm px-2"
                >
                  <span
                    aria-hidden
                    className="absolute inset-y-0 left-0 rounded-sm"
                    style={{
                      width: `${width}%`,
                      backgroundColor: `color-mix(in srgb, ${category.fill} 24%, transparent)`,
                      boxShadow: `inset 3px 0 0 ${category.fill}`,
                    }}
                  />
                  <EntityIcon
                    name={category.icon}
                    size={16}
                    className="relative ml-1 shrink-0 text-text-soft"
                  />
                  <span
                    className="relative min-w-0 flex-1 truncate font-medium text-text"
                    title={category.name}
                  >
                    {category.name}
                  </span>
                  <span className="nums relative shrink-0 text-small font-semibold text-text">
                    {formatCurrency(category.value)}
                  </span>
                  <span className="nums relative w-12 shrink-0 text-right text-small text-text-soft">
                    {formatShare(share)}
                  </span>
                </li>
              );
            })}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
