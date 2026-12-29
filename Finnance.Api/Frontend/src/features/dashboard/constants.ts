export const CHART_COLORS = {
  income: 'var(--ok)',
  expense: 'var(--dng)',
  result: 'var(--chart-muted)',
  grid: 'var(--chart-grid)',
  axis: 'var(--text-3)',
  tooltipBg: 'var(--surface)',
  tooltipBorder: 'var(--border)',
  fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
} as const;

export const CATEGORY_PALETTE = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
  'var(--chart-6)',
  'var(--chart-7)',
  'var(--chart-8)',
] as const;

export const DUE_WINDOW_DAYS = 30;
export const DUE_VISIBLE_ITEMS = 5;
export const NEAR_LIMIT_RATIO = 0.8;
