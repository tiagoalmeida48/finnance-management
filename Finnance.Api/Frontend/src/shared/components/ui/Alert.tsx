import type { ReactNode } from 'react';
import { CircleAlert, CircleCheck, Info, TriangleAlert, type LucideIcon } from 'lucide-react';
import { cn } from '@/shared/utils';

type AlertVariant = 'info' | 'success' | 'warning' | 'error';

interface AlertProps {
  variant?: AlertVariant;
  icon?: LucideIcon;
  title?: string;
  children?: ReactNode;
  className?: string;
}

const styles: Record<AlertVariant, { box: string; icon: string; Icon: LucideIcon }> = {
  info: { box: 'bg-transfer-soft', icon: 'text-transfer', Icon: Info },
  success: { box: 'bg-income-soft', icon: 'text-income', Icon: CircleCheck },
  warning: { box: 'bg-warning-soft', icon: 'text-warning', Icon: TriangleAlert },
  error: { box: 'bg-expense-soft', icon: 'text-expense', Icon: CircleAlert },
};

export function Alert({ variant = 'info', icon, title, children, className }: AlertProps) {
  const style = styles[variant];
  const Icon = icon ?? style.Icon;

  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-md border border-border px-4 py-3 text-sm',
        style.box,
        className,
      )}
    >
      <Icon size={20} className={cn('mt-px shrink-0', style.icon)} aria-hidden />
      <div className="min-w-0 flex-1">
        {title && <p className="font-semibold text-text">{title}</p>}
        {children && (
          <div className={title ? 'mt-0.5 text-text-soft' : 'text-text'}>{children}</div>
        )}
      </div>
    </div>
  );
}
