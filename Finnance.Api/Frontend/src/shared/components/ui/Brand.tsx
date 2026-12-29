import { cn } from '@/shared/utils';

interface BrandProps {
  inverted?: boolean;
}

export function Brand({ inverted = false }: BrandProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5',
        inverted ? 'text-white' : 'text-primary-text',
      )}
    >
      <span className="font-display text-[25px] font-bold leading-none tracking-[-0.03em]">
        finnance
      </span>
      <span
        className={cn(
          'ml-1 hidden h-5 w-px sm:block',
          inverted ? 'bg-white/30' : 'bg-border-strong',
        )}
      />
      <span
        className={cn(
          'hidden text-overline font-semibold uppercase tracking-[0.18em] sm:block',
          inverted ? 'text-white/75' : 'text-text-muted',
        )}
      >
        Gestão financeira
      </span>
    </span>
  );
}
