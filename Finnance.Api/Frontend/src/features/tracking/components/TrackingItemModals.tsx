import { TransactionFormModal } from '@/features/transactions';
import { TrackingPayModal } from './TrackingPayModal';
import type { useTrackingItemLogic } from '../hooks/useTrackingItemLogic';

interface TrackingItemModalsProps {
  logic: ReturnType<typeof useTrackingItemLogic>;
}

export function TrackingItemModals({ logic }: TrackingItemModalsProps) {
  const { selected, editingTransaction } = logic;

  return (
    <>
      {selected ? (
        <TrackingPayModal
          item={selected}
          accounts={logic.accounts}
          isPending={logic.isPending}
          onClose={logic.closeItem}
          onConfirm={logic.handleConfirm}
          onEdit={selected.itemType === 'fixed' ? logic.handleEdit : undefined}
        />
      ) : null}

      <TransactionFormModal
        open={Boolean(editingTransaction)}
        editing={editingTransaction}
        onClose={logic.closeEdit}
      />
    </>
  );
}
