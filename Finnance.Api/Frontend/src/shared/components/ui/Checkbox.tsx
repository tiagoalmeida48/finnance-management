import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  type InputHTMLAttributes,
} from 'react';
import { cn } from '@/shared/utils';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { className, indeterminate = false, ...props },
  ref,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, []);

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <input
      ref={inputRef}
      type="checkbox"
      className={cn(
        "inline-flex h-5 w-5 shrink-0 cursor-pointer appearance-none items-center justify-center rounded-xs border border-border-strong bg-surface align-middle transition duration-200 after:scale-0 after:text-[10px] after:font-bold after:leading-none after:text-on-primary after:transition-transform after:content-['✓'] hover:scale-105 active:scale-95 checked:border-primary checked:bg-primary checked:after:scale-100 indeterminate:border-primary indeterminate:bg-primary indeterminate:after:scale-100 indeterminate:after:content-['–'] focus-visible:shadow-focus focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
});
