import { Fragment } from 'react';
import { ChevronDown, CreditCard, Wallet } from 'lucide-react';
import { Badge, Button, Card, Table, TableHead, TableRow, Td, Th } from '@/shared/components/ui';
import { formatCurrency } from '../constants';
import {
  currentMonthFirst,
  isCurrentMonth,
  isSettledMonth,
  remainingAmount,
} from '../trackingMonths';
import type { ExpandedMonths } from '../hooks/useExpandedMonths';
import type { MonthlyTrackingData, TrackingItem } from '../types/tracking.types';

interface MonthlyTrackingTableProps {
  months: MonthlyTrackingData[];
  expansion: ExpandedMonths;
  onSelectItem: (item: TrackingItem) => void;
}

export function MonthlyTrackingTable({
  months,
  expansion,
  onSelectItem,
}: MonthlyTrackingTableProps) {
  const renderItem = (item: TrackingItem) => {
    const Icon = item.itemType === 'card' ? CreditCard : Wallet;
    return (
      <TableRow key={`${item.itemType}-${item.id}`} className="even:bg-transparent">
        <Td className="pl-10">
          <span className="flex items-center gap-2">
            <Icon size={16} strokeWidth={1.75} className="shrink-0 text-text-muted" />
            {item.name}
          </span>
        </Td>
        <Td>
          <Badge variant={item.isPaid ? 'income' : 'warning'}>
            {item.isPaid ? 'Pago' : 'Pendente'}
          </Badge>
        </Td>
        <Td />
        <Td className="whitespace-nowrap text-right">
          {item.isPaid ? '—' : formatCurrency(item.remaining)}
        </Td>
        <Td className="whitespace-nowrap text-right">{formatCurrency(item.total)}</Td>
        <Td className="text-right">
          <Button type="button" variant="ghost" size="sm" onClick={() => onSelectItem(item)}>
            {item.isPaid ? 'Detalhes' : 'Pagar'}
          </Button>
        </Td>
      </TableRow>
    );
  };

  return (
    <Card>
      <Table className="min-w-[760px]">
        <TableHead>
          <tr>
            <Th>Mês</Th>
            <Th>Status</Th>
            <Th>Progresso</Th>
            <Th className="text-right">Falta pagar</Th>
            <Th className="text-right">Total</Th>
            <Th className="w-px" />
          </tr>
        </TableHead>
        <tbody>
          {currentMonthFirst(months).map((data) => {
            const progress = Math.round(data.progress || 0);
            const isSettled = isSettledMonth(data);
            const isCurrent = isCurrentMonth(data);
            const remaining = remainingAmount(data);
            const expanded = expansion.isExpanded(data);

            return (
              <Fragment key={data.monthName}>
                <TableRow className="bg-surface-2">
                  <Td>
                    <button
                      type="button"
                      onClick={() => expansion.toggleMonth(data)}
                      aria-expanded={expanded}
                      disabled={data.items.length === 0}
                      className="flex items-center gap-2 rounded-sm font-semibold capitalize disabled:text-text-muted"
                    >
                      <ChevronDown
                        size={16}
                        className={`text-text-muted transition-transform ${expanded ? '' : '-rotate-90'}`}
                      />
                      {data.monthName}
                      {isCurrent ? <Badge variant="primary">Mês atual</Badge> : null}
                    </button>
                  </Td>
                  <Td>
                    {data.totalItems > 0 ? (
                      <Badge variant={isSettled ? 'income' : 'warning'}>
                        {isSettled ? 'Quitado' : 'Pendente'}
                      </Badge>
                    ) : (
                      <Badge>Sem lançamentos</Badge>
                    )}
                  </Td>
                  <Td>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-full max-w-48 overflow-hidden rounded-full bg-border">
                        <div
                          className={`h-full rounded-full ${isSettled ? 'bg-income' : 'bg-[var(--warn-solid)]'}`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <span className="whitespace-nowrap text-small text-text-muted">
                        {data.paidItems}/{data.totalItems} pagos
                      </span>
                    </div>
                  </Td>
                  <Td className="whitespace-nowrap text-right font-semibold">
                    {remaining > 0 ? formatCurrency(remaining) : '—'}
                  </Td>
                  <Td className="whitespace-nowrap text-right text-text-soft">
                    {formatCurrency(data.totalAmount)}
                  </Td>
                  <Td />
                </TableRow>
                {expanded && data.items.map(renderItem)}
              </Fragment>
            );
          })}
        </tbody>
      </Table>
    </Card>
  );
}
