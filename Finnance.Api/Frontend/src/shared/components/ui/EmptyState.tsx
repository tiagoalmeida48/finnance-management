import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { IconTile } from './IconTile';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
      <IconTile icon={icon} />
      <div>
        <p className="font-semibold text-text">{title}</p>
        {description && (
          <p className="mx-auto mt-1 max-w-sm text-small text-text-muted">{description}</p>
        )}
      </div>
      {action && <div className="pt-1">{action}</div>}
    </div>
  );
}
