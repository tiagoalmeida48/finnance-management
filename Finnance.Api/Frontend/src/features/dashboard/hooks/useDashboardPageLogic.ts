import { useMemo, useState } from 'react';
import { endOfYear, format, startOfYear } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useAuth } from '@/features/auth';
import { useCategoriesLookup } from '@/features/transactions';
import {
  useDashboardCategories,
  useDashboardCharts,
  useDashboardRecent,
  useDashboardStats,
} from './useDashboard';
import { CATEGORY_PALETTE } from '../constants';
import type {
  DashboardCategoryPoint,
  DashboardChartPoint,
  DashboardPeriod,
} from '../types/dashboard.types';

function buildMonths(year: number) {
  return Array.from({ length: 12 }, (_, index) => {
    const date = new Date(year, index, 1);
    return {
      key: format(date, 'yyyy-MM'),
      name: format(date, 'MMM/yy', { locale: ptBR }),
    };
  });
}

function buildGreeting(fullName?: string) {
  const hour = new Date().getHours();
  const period = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
  const firstName = fullName?.trim().split(/\s+/)[0];
  return firstName ? `${period}, ${firstName}` : period;
}

export function useDashboardPageLogic() {
  const { user } = useAuth();
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const period = useMemo<DashboardPeriod>(() => {
    const reference = new Date(selectedYear, 0, 1);
    return {
      startDate: format(startOfYear(reference), 'yyyy-MM-dd'),
      endDate: format(endOfYear(reference), 'yyyy-MM-dd'),
    };
  }, [selectedYear]);

  const statsQuery = useDashboardStats(period);
  const chartsQuery = useDashboardCharts(period);
  const categoriesQuery = useDashboardCategories(period);
  const recentQuery = useDashboardRecent();
  const lookupQuery = useCategoriesLookup();

  const chartData = useMemo<DashboardChartPoint[]>(() => {
    const rows = chartsQuery.data ?? [];
    const byKey = new Map(rows.map((row) => [row.monthKey, row]));
    return buildMonths(selectedYear).map(({ key, name }) => {
      const row = byKey.get(key);
      const receita = Number(row?.income ?? 0);
      const despesa = Number(row?.expense ?? 0);
      return {
        name,
        receita,
        despesa,
        resultado: receita - despesa,
        cumulativeNet: row?.cumulativeNet ?? null,
      };
    });
  }, [chartsQuery.data, selectedYear]);

  const categories = useMemo<DashboardCategoryPoint[]>(() => {
    const byName = new Map((lookupQuery.data ?? []).map((item) => [item.name, item]));
    return (categoriesQuery.data ?? [])
      .map((row) => ({ name: row.categoryName, value: Number(row.total) }))
      .sort((a, b) => b.value - a.value)
      .map((row, index) => {
        const category = byName.get(row.name);
        return {
          ...row,
          icon: category?.icon,
          fill: category?.color || CATEGORY_PALETTE[index % CATEGORY_PALETTE.length],
        };
      });
  }, [categoriesQuery.data, lookupQuery.data]);

  const isLoading =
    statsQuery.isLoading ||
    chartsQuery.isLoading ||
    categoriesQuery.isLoading ||
    recentQuery.isLoading;

  return {
    greeting: buildGreeting(user?.fullName),
    selectedYear,
    setSelectedYear,
    stats: statsQuery.data,
    chartData,
    categories,
    recentTransactions: recentQuery.data,
    isLoading,
  };
}
