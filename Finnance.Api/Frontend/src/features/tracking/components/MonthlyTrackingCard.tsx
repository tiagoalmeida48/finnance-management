import { Card, CardContent } from '@/shared/components/ui';
import { MonthlyTrackingHeader } from './MonthlyTrackingHeader';
import { MonthlyTrackingItemList } from './MonthlyTrackingItemList';
import { MonthlyTrackingProgress } from './MonthlyTrackingProgress';
import type { MonthlyTrackingData, TrackingItem } from '../types/tracking.types';

interface MonthlyTrackingCardProps {
  data: MonthlyTrackingData;
  expanded: boolean;
  onToggle: () => void;
  onSelectItem: (item: TrackingItem) => void;
}

export function MonthlyTrackingCard({
  data,
  expanded,
  onToggle,
  onSelectItem,
}: MonthlyTrackingCardProps) {
  const progress = Math.round(data.progress || 0);
  const isSettled = progress === 100 && data.totalItems > 0;

  return (
    <Card>
      <CardContent className="p-3">
        <MonthlyTrackingHeader data={data} expanded={expanded} onToggle={onToggle} />
        <MonthlyTrackingProgress
          progress={progress}
          isSettled={isSettled}
          paidItems={data.paidItems}
          totalItems={data.totalItems}
        />
        {expanded ? (
          <MonthlyTrackingItemList items={data.items} onSelectItem={onSelectItem} />
        ) : null}
      </CardContent>
    </Card>
  );
}
