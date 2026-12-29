import type { HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/shared/utils';

const badgeVariants = cva(
  'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold leading-[15px]',
  {
    variants: {
      variant: {
        default: 'bg-neutral-soft text-neutral',
        income: 'bg-income-soft text-income',
        expense: 'bg-expense-soft text-expense',
        transfer: 'bg-transfer-soft text-transfer',
        warning: 'bg-warning-soft text-warning',
        primary: 'bg-primary-soft text-primary-text',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

interface BadgeProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
