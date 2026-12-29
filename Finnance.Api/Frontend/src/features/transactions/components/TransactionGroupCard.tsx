import { ChevronDown } from 'lucide-react';
import { Badge, Button, Checkbox, ItemCard } from '@/shared/components/ui';
import { formatCurrency } from '@/shared/utils';
import { useGroupSelection } from '../hooks/useGroupSelection';
import { transactionAmountColor } from './transactionDisplay';
import { TransactionGroupProgress } from './TransactionGroupProgress';
import type { TransactionGroupRowProps } from './TransactionGroupRow';

export function TransactionGroupCard({
  group,
  expanded,
  selectedIds,
  onToggle,
  onToggleSelect,
}: TransactionGroupRowProps) {
  const { allSelected, someSelected, toggleGroupSelection } = useGroupSelection(
    group,
    selectedIds,
    onToggleSelect,
  );
  const { description, transactionType } = group.mainTransaction;

  return (
    <ItemCard selected={allSelected} className="shadow-[inset_2px_0_0_var(--primary)]">
      <div className="flex items-center gap-2">
        <Checkbox
          checked={allSelected}
          indeterminate={someSelected}
          onChange={toggleGroupSelection}
          aria-label="Selecionar grupo"
        />
        <p className="min-w-0 flex-1 truncate font-semibold text-text" title={description}>
          {description}
        </p>
        <span className={`nums shrink-0 font-semibold ${transactionAmountColor(transactionType)}`}>
          {formatCurrency(group.totalAmount)}
        </span>
      </div>

      <TransactionGroupProgress group={group} />

      <div className="mt-auto flex items-center justify-between gap-2">
        <Badge variant={group.type === 'installment' ? 'default' : 'transfer'}>
          {group.type === 'installment' ? 'Parcelado' : 'Recorrente'}
        </Badge>
        <Button type="button" variant="ghost" size="sm" aria-expanded={expanded} onClick={onToggle}>
          {expanded ? 'Recolher' : `Ver ${group.totalItemsCount} parcelas`}
          <ChevronDown
            size={16}
            className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </Button>
      </div>
    </ItemCard>
  );
}
