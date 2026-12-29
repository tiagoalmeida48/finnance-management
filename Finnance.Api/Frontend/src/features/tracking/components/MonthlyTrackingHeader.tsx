import { ChevronDown } from 'lucide-react';
import { Badge, Button } from '@/shared/components/ui';
import { formatCurrency } from '../constants';
import { isSettledMonth, remainingAmount } from '../trackingMonths';
import type { MonthlyTrackingData } from '../types/tracking.types';

interface MonthlyTrackingHeaderProps {
  data: MonthlyTrackingData;
  expanded: boolean;
  onToggle: () => void;
}

export function MonthlyTrackingHeader({ data, expanded, onToggle }: MonthlyTrackingHeaderProps) {
  const settled = isSettledMonth(data);

  return (
    <div className="mb-2">
      <div className="flex items-center justify-between gap-2">
        <h3 className="min-w-0 flex-1 truncate text-h3 capitalize text-text">{data.monthName}</h3>
        <Badge variant={settled ? 'income' : 'warning'}>{settled ? 'Quitado' : 'Pendente'}</Badge>
        <Button
          type="button"
          variant="ghost"
          size="row"
          aria-expanded={expanded}
          aria-label={`${expanded ? 'Recolher' : 'Expandir'} ${data.monthName}`}
          onClick={onToggle}
        >
          <ChevronDown
            size={16}
            className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </Button>
      </div>

      <p className="nums flex flex-wrap items-baseline gap-x-2">
        <span className="font-display text-h2 font-semibold text-text">
          {formatCurrency(remainingAmount(data))}
        </span>
        <span className="text-small text-text-muted">
          a pagar de {formatCurrency(data.totalAmount)}
        </span>
      </p>
    </div>
  );
}
