import { isSameMonth } from 'date-fns';
import type { MonthlyTrackingData } from './types/tracking.types';

export const isCurrentMonth = (data: MonthlyTrackingData) => isSameMonth(data.month, new Date());

export const isSettledMonth = (data: MonthlyTrackingData) =>
  data.totalItems > 0 && data.paidItems >= data.totalItems;

export const remainingAmount = (data: MonthlyTrackingData) =>
  data.items.reduce((sum, item) => (item.isPaid ? sum : sum + item.remaining), 0);

export function groupMonths(months: MonthlyTrackingData[]) {
  const current = months.find(isCurrentMonth) ?? null;
  const others = months.filter((data) => data !== current);

  return {
    current,
    pending: others.filter((data) => data.totalItems > 0 && !isSettledMonth(data)),
    settled: others.filter(isSettledMonth),
    empty: others.filter((data) => data.totalItems === 0),
  };
}

export function currentMonthFirst(months: MonthlyTrackingData[]) {
  return [...months].sort((a, b) => Number(isCurrentMonth(b)) - Number(isCurrentMonth(a)));
}
