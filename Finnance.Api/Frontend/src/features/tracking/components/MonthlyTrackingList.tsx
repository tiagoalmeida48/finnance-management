import { useUiPreferences } from '@/shared/stores';
import { useTrackingItemLogic } from '../hooks/useTrackingItemLogic';
import { MonthlyTrackingCards } from './MonthlyTrackingCards';
import { MonthlyTrackingTable } from './MonthlyTrackingTable';
import { TrackingItemModals } from './TrackingItemModals';
import type { ExpandedMonths } from '../hooks/useExpandedMonths';
import type { MonthlyTrackingData } from '../types/tracking.types';

interface MonthlyTrackingListProps {
  months: MonthlyTrackingData[];
  expansion: ExpandedMonths;
}

export function MonthlyTrackingList({ months, expansion }: MonthlyTrackingListProps) {
  const { view } = useUiPreferences();
  const logic = useTrackingItemLogic();

  return (
    <>
      {view === 'table' ? (
        <MonthlyTrackingTable
          months={months}
          expansion={expansion}
          onSelectItem={logic.selectItem}
        />
      ) : (
        <MonthlyTrackingCards
          months={months}
          expansion={expansion}
          onSelectItem={logic.selectItem}
        />
      )}

      <TrackingItemModals logic={logic} />
    </>
  );
}
