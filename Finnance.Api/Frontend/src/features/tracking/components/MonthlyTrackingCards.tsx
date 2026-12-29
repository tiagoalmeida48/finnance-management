import { groupMonths } from '../trackingMonths';
import { CurrentMonthCard } from './CurrentMonthCard';
import { MonthlyTrackingCard } from './MonthlyTrackingCard';
import { SettledMonthRow } from './SettledMonthRow';
import type { ExpandedMonths } from '../hooks/useExpandedMonths';
import type { MonthlyTrackingData, TrackingItem } from '../types/tracking.types';

interface MonthlyTrackingCardsProps {
  months: MonthlyTrackingData[];
  expansion: ExpandedMonths;
  onSelectItem: (item: TrackingItem) => void;
}

const headingClass = 'label-caps mb-2 text-text-hint';

export function MonthlyTrackingCards({
  months,
  expansion,
  onSelectItem,
}: MonthlyTrackingCardsProps) {
  const { current, pending, settled, empty } = groupMonths(months);

  return (
    <div className="space-y-4">
      {current ? <CurrentMonthCard data={current} onSelectItem={onSelectItem} /> : null}

      {pending.length > 0 ? (
        <section>
          <h2 className={headingClass}>{current ? 'Outros meses a pagar' : 'Meses a pagar'}</h2>
          <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-6">
            {pending.map((data) => (
              <MonthlyTrackingCard
                key={data.monthName}
                data={data}
                expanded={expansion.isExpanded(data)}
                onToggle={() => expansion.toggleMonth(data)}
                onSelectItem={onSelectItem}
              />
            ))}
          </div>
        </section>
      ) : null}

      {settled.length > 0 ? (
        <section>
          <h2 className={headingClass}>Meses quitados</h2>
          <div className="grid grid-cols-1 items-start gap-2 md:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-6">
            {settled.map((data) => (
              <SettledMonthRow
                key={data.monthName}
                data={data}
                expanded={expansion.isExpanded(data)}
                onToggle={() => expansion.toggleMonth(data)}
                onSelectItem={onSelectItem}
              />
            ))}
          </div>
        </section>
      ) : null}

      {empty.length > 0 ? (
        <p className="text-small text-text-muted">
          Sem lançamentos: {empty.map((data) => data.monthName).join(', ')}.
        </p>
      ) : null}
    </div>
  );
}
