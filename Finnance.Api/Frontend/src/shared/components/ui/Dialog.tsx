import { createContext, useContext, useEffect, type HTMLAttributes } from 'react';
import { createPortal } from 'react-dom';
import { X, type LucideIcon } from 'lucide-react';
import { cn } from '@/shared/utils';
import { IconTile } from './IconTile';

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
  className?: string;
}

const DialogCloseContext = createContext<() => void>(() => undefined);

export function Dialog({ open, onOpenChange, children, className }: DialogProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };

    if (open) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [open, onOpenChange]);

  if (!open) return null;

  return createPortal(
    <div
      className="animate-overlay-in fixed inset-0 z-modal flex items-center justify-center bg-scrim p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onOpenChange(false);
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          'animate-pop max-h-full w-full max-w-[520px] overflow-y-auto rounded-lg border border-border bg-surface text-text shadow-e3',
          className,
        )}
      >
        <DialogCloseContext.Provider value={() => onOpenChange(false)}>
          {children}
        </DialogCloseContext.Provider>
      </div>
    </div>,
    document.body,
  );
}

interface DialogContentProps extends HTMLAttributes<HTMLDivElement> {}

export function DialogContent({ className, ...props }: DialogContentProps) {
  return <div className={cn('px-[22px] pb-5 pt-[22px]', className)} {...props} />;
}

interface DialogHeaderProps extends DialogContentProps {
  icon?: LucideIcon;
  tone?: 'primary' | 'expense';
}

export function DialogHeader({
  className,
  icon,
  tone = 'primary',
  children,
  ...props
}: DialogHeaderProps) {
  const onClose = useContext(DialogCloseContext);

  return (
    <div className={cn('mb-5 flex items-center gap-3.5', className)} {...props}>
      {icon && <IconTile icon={icon} tone={tone} />}
      <div className="min-w-0 flex-1">{children}</div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar"
        className="flex h-9 w-9 shrink-0 items-center justify-center self-start rounded-md text-text-hint transition-colors hover:bg-surface-2 hover:text-text"
      >
        <X size={18} />
      </button>
    </div>
  );
}

export function DialogTitle({ className, ...props }: DialogContentProps) {
  return <h2 className={cn('text-dialog text-text', className)} {...props} />;
}

export function DialogFooter({ className, ...props }: DialogContentProps) {
  return (
    <div className={cn('mt-5 flex flex-wrap items-center justify-end gap-2.5', className)} {...props} />
  );
}
