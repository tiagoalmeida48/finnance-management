import type { LucideIcon } from 'lucide-react';
import { cn } from '@/shared/utils';

export type IconTileTone = 'primary' | 'income' | 'expense' | 'transfer' | 'warning' | 'neutral';

interface IconTileProps {
  icon: LucideIcon;
  tone?: IconTileTone;
  size?: 'sm' | 'md';
  className?: string;
}

const tones: Record<IconTileTone, string> = {
  primary: 'bg-primary-soft text-primary-text',
  income: 'bg-income-soft text-income',
  expense: 'bg-expense-soft text-expense',
  transfer: 'bg-transfer-soft text-transfer',
  warning: 'bg-warning-soft text-warning',
  neutral: 'bg-surface-2 text-text-muted',
};

export function IconTile({ icon: Icon, tone = 'primary', size = 'md', className }: IconTileProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-md',
        size === 'sm' ? 'h-[30px] w-[30px]' : 'h-10 w-10',
        tones[tone],
        className,
      )}
    >
      <Icon size={size === 'sm' ? 18 : 20} strokeWidth={1.75} aria-hidden />
    </span>
  );
}
