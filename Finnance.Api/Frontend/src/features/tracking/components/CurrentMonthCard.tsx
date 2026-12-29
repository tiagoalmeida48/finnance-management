import { CheckCircle2, CreditCard, Wallet } from 'lucide-react';
import { Badge, Button, Card, CardContent } from '@/shared/components/ui';
import { formatCurrency } from '../constants';
import { isSettledMonth, remainingAmount } from '../trackingMonths';
import { MonthlyTrackingProgress } from './MonthlyTrackingProgress';
import type { MonthlyTrackingData, TrackingItem } from '../types/tracking.types';

interface CurrentMonthCardProps {
  data: MonthlyTrackingData;
  onSelectItem: (item: TrackingItem) => void;
}

export function CurrentMonthCard({ data, onSelectItem }: CurrentMonthCardProps) {
  const settled = isSettledMonth(data);
  const items = [...data.items].sort((a, b) => Number(a.isPaid) - Number(b.isPaid));

  return (
    <Card className="border-border-strong">
      <CardContent className="grid grid-cols-1 gap-x-8 gap-y-4 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-h2 capitalize text-text">{data.monthName}</h2>
            <Badge variant="primary">Mês atual</Badge>
          </div>
          {data.totalItems === 0 ? (
            <p className="mt-2 text-text-muted">Nenhum lançamento neste mês.</p>
          ) : (
            <>
              <p className="mt-3 text-small text-text-muted">
                {settled ? 'Tudo pago neste mês' : 'Falta pagar'}
              </p>
              <p className="nums mb-3 font-display text-3xl font-semibold text-text">
                {formatCurrency(settled ? data.totalAmount : remainingAmount(data))}
              </p>
              <MonthlyTrackingProgress
                progress={Math.round(data.progress || 0)}
                isSettled={settled}
                paidItems={data.paidItems}
                totalItems={data.totalItems}
              />
              {settled ? null : (
                <p className="nums text-small text-text-muted">
                  Total do mês: {formatCurrency(data.totalAmount)}
                </p>
              )}
            </>
          )}
        </div>

        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,20rem),1fr))] content-start gap-2">
          {items.map((item) => {
            const Icon = item.itemType === 'card' ? CreditCard : Wallet;
            return (
              <li
                key={`${item.itemType}-${item.id}`}
                className="flex items-center gap-3 rounded-md border border-border px-3 py-2"
              >
                <Icon size={18} strokeWidth={1.75} className="shrink-0 text-text-muted" />
                <div className="min-w-0 flex-1">
                  <p
                    className={`truncate font-medium ${item.isPaid ? 'text-text-muted' : 'text-text'}`}
                    title={item.name}
                  >
                    {item.name}
                  </p>
                  <p className="nums text-small text-text-soft">{formatCurrency(item.total)}</p>
                </div>
                {item.isPaid ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label={`Ver ${item.name}, pago`}
                    onClick={() => onSelectItem(item)}
                  >
                    <CheckCircle2 size={16} className="text-income" />
                    Pago
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    aria-label={`Pagar ${item.name}`}
                    onClick={() => onSelectItem(item)}
                  >
                    Pagar
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
