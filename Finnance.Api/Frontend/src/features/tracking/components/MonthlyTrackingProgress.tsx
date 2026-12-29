interface MonthlyTrackingProgressProps {
  progress: number;
  isSettled: boolean;
  paidItems: number;
  totalItems: number;
}

export function MonthlyTrackingProgress({
  progress,
  isSettled,
  paidItems,
  totalItems,
}: MonthlyTrackingProgressProps) {
  return (
    <div className="mb-2">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-small text-text-muted">
          {paidItems} de {totalItems} pagos
        </span>
        <span className="nums text-small font-semibold text-text">{progress}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-surface-2">
        <div
          className={`h-full rounded-full transition-all ${isSettled ? 'bg-income' : 'bg-[var(--warn-solid)]'}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
