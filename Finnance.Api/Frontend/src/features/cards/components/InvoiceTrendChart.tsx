import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { LineChart as LineChartIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, EmptyState } from '@/shared/components/ui';
import type { CreditCardInvoice } from '../types/cards.types';

interface InvoiceTrendChartProps {
  invoices: CreditCardInvoice[];
}

const CHART_COLORS = {
  line: 'var(--chart-1)',
  grid: 'var(--chart-grid)',
  axis: 'var(--text-3)',
  tooltipBg: 'var(--surface)',
  tooltipBorder: 'var(--border)',
  fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
};

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

function monthLabel(monthKey: string): string {
  const [year, month] = monthKey.split('-');
  const label = MONTHS[Number(month) - 1];
  return label ? `${label}/${year.slice(2)}` : monthKey;
}

const formatBRL = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

const formatCompact = (value: number) =>
  value >= 1000
    ? `R$ ${new Intl.NumberFormat('pt-BR', { notation: 'compact', maximumFractionDigits: 1 })
        .format(value)
        .replace('.', ',')}`
    : formatBRL(value);

export function InvoiceTrendChart({ invoices }: InvoiceTrendChartProps) {
  const data = [...invoices]
    .sort((a, b) => a.monthKey.localeCompare(b.monthKey))
    .map((invoice) => ({ name: monthLabel(invoice.monthKey), total: invoice.totalAmount }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Evolução das faturas</CardTitle>
      </CardHeader>
      <CardContent className="h-[260px] sm:h-[320px]">
        {data.length < 2 ? (
          <div className="flex h-full items-center justify-center">
            <EmptyState
              icon={LineChartIcon}
              title="Sem histórico suficiente"
              description="Dados insuficientes para exibir o gráfico."
            />
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="invoiceArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={CHART_COLORS.line} stopOpacity={0.2} />
                  <stop offset="100%" stopColor={CHART_COLORS.line} stopOpacity={0} />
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
                formatter={(value) => [formatBRL(Number(value) || 0), 'Fatura']}
              />
              <Area
                type="monotone"
                dataKey="total"
                name="Fatura"
                stroke={CHART_COLORS.line}
                strokeWidth={2.5}
                fill="url(#invoiceArea)"
                dot={{ fill: CHART_COLORS.line, r: 3, strokeWidth: 0 }}
                activeDot={{ r: 6, strokeWidth: 2, stroke: CHART_COLORS.tooltipBg }}
                animationBegin={120}
                animationDuration={1400}
                animationEasing="ease-in-out"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
