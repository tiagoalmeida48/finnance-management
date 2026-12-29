import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/shared/utils';

interface PeriodStepperProps {
  label: string | number;
  prevLabel: string;
  nextLabel: string;
  onPrev: () => void;
  onNext: () => void;
  disabled?: boolean;
  className?: string;
}

const stepClass =
  'flex h-[26px] w-[26px] items-center justify-center rounded-sm text-text-muted transition-colors hover:bg-surface hover:text-text';

export function PeriodStepper({
  label,
  prevLabel,
  nextLabel,
  onPrev,
  onNext,
  disabled = false,
  className,
}: PeriodStepperProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 rounded-md border border-border bg-surface-2 p-1',
        disabled && 'pointer-events-none opacity-55',
        className,
      )}
    >
      <button
        type="button"
        onClick={onPrev}
        aria-label={prevLabel}
        disabled={disabled}
        className={stepClass}
      >
        <ChevronLeft size={16} />
      </button>
      <span className="nums min-w-14 px-1 text-center text-small font-semibold capitalize text-text">
        {label}
      </span>
      <button
        type="button"
        onClick={onNext}
        aria-label={nextLabel}
        disabled={disabled}
        className={stepClass}
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
