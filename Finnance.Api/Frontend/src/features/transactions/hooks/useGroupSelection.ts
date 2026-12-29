import type { TransactionGroup } from '../types/transactions.types';

export function useGroupSelection(
  group: TransactionGroup,
  selectedIds: number[],
  onToggleSelect: (id: number) => void,
) {
  const childIds = group.items.map((item) => item.transaction);
  const selectedCount = childIds.filter((id) => selectedIds.includes(id)).length;
  const allSelected = childIds.length > 0 && selectedCount === childIds.length;
  const someSelected = selectedCount > 0 && !allSelected;

  const toggleGroupSelection = () => {
    childIds.forEach((id) => {
      const isSelected = selectedIds.includes(id);
      if (allSelected ? isSelected : !isSelected) onToggleSelect(id);
    });
  };

  return { allSelected, someSelected, toggleGroupSelection };
}
