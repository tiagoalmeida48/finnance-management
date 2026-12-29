import { ChevronDown } from 'lucide-react';
import { Badge, Checkbox, TableRow, Td } from '@/shared/components/ui';
import { formatCurrency } from '@/shared/utils';
import { useGroupSelection } from '../hooks/useGroupSelection';
import { transactionAmountColor } from './transactionDisplay';
import { TransactionGroupProgress } from './TransactionGroupProgress';
import type { TransactionGroup } from '../types/transactions.types';

export interface TransactionGroupRowProps {
  group: TransactionGroup;
  expanded: boolean;
  selectedIds: number[];
  onToggle: () => void;
  onToggleSelect: (id: number) => void;
}

export function TransactionGroupRow({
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
  const amountColor = transactionAmountColor(group.mainTransaction.transactionType);

  return (
    <TableRow selected={allSelected}>
      <Td className="shadow-[inset_2px_0_0_var(--primary)]">
        <Checkbox
          checked={allSelected}
          indeterminate={someSelected}
          onChange={toggleGroupSelection}
          aria-label="Selecionar grupo"
        />
      </Td>
      <Td>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          className="flex rounded-sm text-text-muted transition-colors hover:text-text"
          aria-label={expanded ? 'Recolher grupo' : 'Expandir grupo'}
        >
          <ChevronDown
            size={18}
            className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </button>
      </Td>
      <Td>
        <Badge variant={group.type === 'installment' ? 'default' : 'transfer'}>
          {group.type === 'installment' ? 'Parcelado' : 'Recorrente'}
        </Badge>
      </Td>
      <Td colSpan={2}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-text">{group.mainTransaction.description}</span>
          <Badge>
            {group.totalItemsCount} {group.totalItemsCount === 1 ? 'parcela' : 'parcelas'}
          </Badge>
        </div>
      </Td>
      <Td>
        <TransactionGroupProgress group={group} />
      </Td>
      <Td className={`whitespace-nowrap text-right font-semibold ${amountColor}`}>
        {formatCurrency(group.totalAmount)}
      </Td>
      <Td />
    </TableRow>
  );
}
