import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { LineChart as LineChartIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, EmptyState } from '@/shared/components/ui';
import { CHART_COLORS } from '../../constants';
import type { DashboardChartPoint } from '../../types/dashboard.types';

interface DashboardCashFlowChartProps {
  chartData: DashboardChartPoint[];
}

const formatBRL = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(value));

const formatSignedBRL = (value: number) =>
  value < 0 ? formatBRL(value).replace('R$', 'R$ -') : formatBRL(value);

const formatCompact = (value: number) => {
  const absValue = Math.abs(value);
  if (absValue >= 1000) {
    const compact = new Intl.NumberFormat('pt-BR', {
      notation: 'compact',
      compactDisplay: 'short',
      maximumFractionDigits: 1,
    }).format(absValue);
    return `R$ ${value < 0 ? '-' : ''}${compact.replace('.', ',')}`;
  }
  return formatSignedBRL(value);
};

export function DashboardCashFlowChart({ chartData }: DashboardCashFlowChartProps) {
  const hasData = chartData.some((point) => point.receita > 0 || point.despesa > 0);
  const values = chartData.flatMap((point) => [point.receita, point.despesa]);
  const maxValue = values.length ? Math.max(...values) : 0;
  const minResult = Math.min(0, ...chartData.map((point) => point.resultado));
  const domainMin = Math.floor(minResult * 1.15);
  const domainMax = maxValue > 0 ? Math.ceil(maxValue * 1.15) : 1000;

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <CardTitle>Fluxo de caixa</CardTitle>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-2 text-small text-text-soft">
            <span className="h-2.5 w-2.5 rounded-full bg-income" />
            Receitas
          </span>
          <span className="flex items-center gap-2 text-small text-text-soft">
            <span className="h-2.5 w-2.5 rounded-full bg-expense" />
            Despesas
          </span>
          <span className="flex items-center gap-2 text-small text-text-soft">
            <span
              className="h-2.5 w-2.5 rounded-xs"
              style={{ backgroundColor: CHART_COLORS.result }}
            />
            Resultado
          </span>
        </div>
      </CardHeader>
      <CardContent className="relative min-h-[272px] grow sm:min-h-[360px]">
        <div className="absolute inset-4">
          {!hasData ? (
            <div className="flex h-full items-center justify-center">
              <EmptyState
                icon={LineChartIcon}
                title="Sem movimentações no período"
                description="Dados insuficientes para exibir o gráfico."
              />
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="flow-income" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={CHART_COLORS.income} stopOpacity={0.22} />
                    <stop offset="100%" stopColor={CHART_COLORS.income} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="flow-expense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={CHART_COLORS.expense} stopOpacity={0.14} />
                    <stop offset="100%" stopColor={CHART_COLORS.expense} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke={CHART_COLORS.grid} />
                <XAxis
                  dataKey="name"
                  axisLine={{ stroke: CHART_COLORS.grid }}
                  tickLine={false}
                  tick={{
                    fill: CHART_COLORS.axis,
                    fontSize: 12,
                    fontFamily: CHART_COLORS.fontFamily,
                  }}
                  tickFormatter={(value) => String(value).split('/')[0]}
                  minTickGap={8}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: CHART_COLORS.axis,
                    fontSize: 12,
                    fontFamily: CHART_COLORS.fontFamily,
                  }}
                  tickFormatter={formatCompact}
                  width={95}
                  domain={[domainMin, domainMax]}
                />
                <Tooltip
                  cursor={{ stroke: CHART_COLORS.grid, strokeWidth: 1 }}
                  contentStyle={{
                    backgroundColor: CHART_COLORS.tooltipBg,
                    border: `1px solid ${CHART_COLORS.tooltipBorder}`,
                    borderRadius: '10px',
                    padding: '10px 14px',
                    boxShadow: 'var(--e2)',
                    fontFamily: CHART_COLORS.fontFamily,
                    fontSize: '12px',
                  }}
                  labelStyle={{ color: CHART_COLORS.axis, fontSize: '12px', marginBottom: 8 }}
                  formatter={(value, name) => [formatSignedBRL(Number(value) || 0), name ?? '']}
                />
                <ReferenceLine y={0} stroke={CHART_COLORS.grid} />
                <Bar
                  dataKey="resultado"
                  name="Resultado"
                  fill={CHART_COLORS.result}
                  fillOpacity={0.55}
                  maxBarSize={28}
                  radius={[4, 4, 0, 0]}
                />
                <Area
                  type="monotone"
                  dataKey="receita"
                  name="Receitas"
                  stroke={CHART_COLORS.income}
                  strokeWidth={2.5}
                  fill="url(#flow-income)"
                  dot={false}
                  activeDot={{ r: 5, strokeWidth: 0 }}
                />
                <Area
                  type="monotone"
                  dataKey="despesa"
                  name="Despesas"
                  stroke={CHART_COLORS.expense}
                  strokeWidth={2}
                  strokeDasharray="6 3"
                  fill="url(#flow-expense)"
                  dot={false}
                  activeDot={{ r: 5, strokeWidth: 0 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
