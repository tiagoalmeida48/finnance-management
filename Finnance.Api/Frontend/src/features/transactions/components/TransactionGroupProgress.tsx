import type { TransactionGroup } from '../types/transactions.types';

export function TransactionGroupProgress({ group }: { group: TransactionGroup }) {
  const barColor = group.isAllPaid ? 'bg-income' : 'bg-partial';

  return (
    <div className="flex min-w-[180px] items-center gap-2">
      <div className="h-2 w-full max-w-[160px] overflow-hidden rounded-full bg-border">
        <div
          className={`h-full rounded-full transition-all ${barColor}`}
          style={{ width: `${group.paidItemsPercent}%` }}
        />
      </div>
      <span className="nums whitespace-nowrap text-small text-text-muted">
        {group.paidItemsCount}/{group.totalItemsCount} ({group.paidItemsPercent}%)
      </span>
    </div>
  );
}
