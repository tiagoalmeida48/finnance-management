import { useState } from 'react';
import { useUiPreferences } from '@/shared/stores';
import { isCurrentMonth, isSettledMonth } from '../trackingMonths';
import type { MonthlyTrackingData } from '../types/tracking.types';

export function useExpandedMonths(months: MonthlyTrackingData[]) {
  const { view } = useUiPreferences();
  const [toggled, setToggled] = useState<Record<string, boolean>>({});

  const collapsible = months.filter(
    (data) => data.items.length > 0 && (view === 'table' || !isCurrentMonth(data)),
  );

  const isExpanded = (data: MonthlyTrackingData) =>
    toggled[data.monthName] ?? (view === 'table' ? isCurrentMonth(data) : !isSettledMonth(data));

  const allExpanded = collapsible.every(isExpanded);

  const toggleMonth = (data: MonthlyTrackingData) =>
    setToggled((current) => ({ ...current, [data.monthName]: !isExpanded(data) }));

  const toggleAll = () =>
    setToggled(Object.fromEntries(collapsible.map((data) => [data.monthName, !allExpanded])));

  return {
    isExpanded,
    toggleMonth,
    toggleAll,
    allExpanded,
    canToggleAll: collapsible.length > 0,
  };
}

export type ExpandedMonths = ReturnType<typeof useExpandedMonths>;
