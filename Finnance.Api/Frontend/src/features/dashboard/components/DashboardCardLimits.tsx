import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui';
import { UsageBar } from '@/features/cards';
import { formatCurrency } from '@/shared/utils';
import type { CardNearLimit } from '../types/due.types';

export function DashboardCardLimits({ cards }: { cards: CardNearLimit[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Cartões perto do limite</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1 p-2">
        {cards.map((card) => (
          <Link
            key={card.creditCard}
            to={`/cards/${card.creditCard}`}
            className="block rounded-md p-2 transition-colors hover:bg-surface-2"
          >
            <span className="mb-1.5 flex items-baseline justify-between gap-3">
              <span className="truncate font-semibold text-text">{card.name}</span>
              <span className="nums shrink-0 text-small text-text-muted">
                Restam {formatCurrency(card.availableLimit)}
              </span>
            </span>
            <UsageBar usage={card.usage} creditLimit={card.creditLimit} />
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
