import type { LucideIcon } from 'lucide-react';
import { cn } from '@/shared/utils';
import { Button } from './Button';

interface RowActionProps {
  icon: LucideIcon;
  label: string;
  title?: string;
  tone?: 'default' | 'danger';
  disabled?: boolean;
  onClick: () => void;
}

export function RowAction({
  icon: Icon,
  label,
  title = label,
  tone = 'default',
  disabled,
  onClick,
}: RowActionProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="row"
      aria-label={label}
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={cn(tone === 'danger' && 'text-expense hover:bg-expense-soft hover:text-expense')}
    >
      <Icon size={16} />
    </Button>
  );
}
