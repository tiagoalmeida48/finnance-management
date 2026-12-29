import type { ButtonHTMLAttributes } from 'react';
import { Loader2 } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/shared/utils';

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition duration-150 active:scale-[0.975] disabled:pointer-events-none disabled:opacity-55 focus-visible:shadow-focus focus-visible:outline-none',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-on-primary shadow-e1 hover:bg-primary-hover',
        secondary: 'border border-border-strong bg-surface text-text-soft hover:bg-surface-2',
        ghost: 'text-text-muted hover:bg-surface-2 hover:text-text',
        danger: 'border border-expense text-expense hover:bg-expense-soft',
        outline: 'border border-border-strong bg-surface text-text-soft hover:bg-surface-2',
      },
      size: {
        row: 'h-ctl-xs w-ctl-xs rounded-sm p-0',
        icon: 'h-ctl-md w-ctl-md p-0',
        sm: 'h-ctl-sm rounded-sm px-3 text-small',
        md: 'h-ctl-md px-4 text-sm',
        lg: 'h-ctl-lg px-5 text-sm',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

const spinnerSize = {
  row: 'h-3.5 w-3.5',
  icon: 'h-4 w-4',
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-4 w-4',
};

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
  children: React.ReactNode;
}

export function Button({
  className,
  variant,
  size,
  loading,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={loading || disabled}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <Loader2 className={cn('animate-spin', spinnerSize[size ?? 'md'])} aria-hidden /> : null}
      {children}
    </button>
  );
}
