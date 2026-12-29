import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { transactionsService } from '@/features/transactions';
import { trackingKeys, useTrackingAccounts, useTrackingPayMutations } from './useTracking';
import type { PayItemInput, TrackingItem } from '../types/tracking.types';

export function useTrackingItemLogic() {
  const [selected, setSelected] = useState<TrackingItem | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const queryClient = useQueryClient();
  const { data: accounts = [] } = useTrackingAccounts();
  const { pay, payBill } = useTrackingPayMutations();

  const editQuery = useQuery({
    queryKey: ['tracking', 'edit-transaction', editId],
    queryFn: () => transactionsService.getById(editId as number),
    enabled: editId != null,
  });
  const editingTransaction = editId != null ? (editQuery.data ?? null) : null;

  const isPending = pay.isPending || payBill.isPending;

  const handleConfirm = ({ account, paymentDate }: PayItemInput) => {
    if (!selected) return;

    const onSuccess = () => setSelected(null);

    if (selected.itemType === 'card') {
      payBill.mutate({ invoice: selected.id, account, paymentDate }, { onSuccess });
      return;
    }

    pay.mutate({ id: selected.id, account, paymentDate }, { onSuccess });
  };

  const handleEdit = () => {
    if (!selected) return;
    setEditId(selected.id);
    setSelected(null);
  };

  const closeEdit = () => {
    setEditId(null);
    void queryClient.invalidateQueries({ queryKey: trackingKeys.all });
  };

  return {
    selected,
    selectItem: setSelected,
    closeItem: () => setSelected(null),
    accounts,
    isPending,
    handleConfirm,
    handleEdit,
    editingTransaction,
    closeEdit,
  };
}
