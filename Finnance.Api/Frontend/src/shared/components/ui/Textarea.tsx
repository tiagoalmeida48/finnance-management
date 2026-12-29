import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/shared/utils';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, ...props },
  ref,
) {
  return (
    <textarea
      className={cn(
        'min-h-[62px] w-full resize-y rounded-md border border-border-strong bg-surface px-3 py-2 text-sm text-text transition duration-150 placeholder:text-text-hint focus:border-primary focus:shadow-focus focus:outline-none disabled:cursor-not-allowed disabled:opacity-60',
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
