import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './Button';

interface PaginationProps {
  page: number;
  summary: string;
  hasNextPage: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export function Pagination({ page, summary, hasNextPage, onPrev, onNext }: PaginationProps) {
  return (
    <div className="nums flex flex-wrap items-center justify-between gap-3 border-t border-border px-cellx py-3 text-small text-text-muted">
      <span>{summary}</span>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-ctl-sm border-border p-0"
          aria-label="Página anterior"
          disabled={page === 0}
          onClick={onPrev}
        >
          <ChevronLeft size={16} />
        </Button>
        <span
          aria-current="page"
          className="inline-flex h-ctl-sm min-w-ctl-sm items-center justify-center rounded-sm bg-primary px-1 font-semibold text-on-primary"
        >
          {page + 1}
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-ctl-sm border-border p-0"
          aria-label="Próxima página"
          disabled={!hasNextPage}
          onClick={onNext}
        >
          <ChevronRight size={16} />
        </Button>
      </div>
    </div>
  );
}
