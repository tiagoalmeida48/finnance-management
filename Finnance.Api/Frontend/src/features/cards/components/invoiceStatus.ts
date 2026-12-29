import { InvoiceStatusId } from '@/config/constants';

type StatusVariant = 'default' | 'income' | 'transfer' | 'warning';

interface InvoiceStatusMeta {
  label: string;
  variant: StatusVariant;
}

const statusMap: Record<number, InvoiceStatusMeta> = {
  [InvoiceStatusId.OPEN]: { label: 'Aberta', variant: 'transfer' },
  [InvoiceStatusId.PARTIAL]: { label: 'Parcial', variant: 'warning' },
  [InvoiceStatusId.PAID]: { label: 'Paga', variant: 'income' },
};

export function getInvoiceStatusMeta(status: number): InvoiceStatusMeta {
  return statusMap[status] ?? { label: 'Desconhecida', variant: 'default' };
}

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

export function formatMonthKey(monthKey: string): string {
  const [year, month] = monthKey.split('-');
  const label = MONTHS[Number(month) - 1];
  return label ? `${label}/${year}` : monthKey;
}
