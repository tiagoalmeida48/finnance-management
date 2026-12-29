import { Link } from 'react-router-dom';
import { cn } from '@/shared/utils';
import type { NavigationItem } from './navigation';

interface SidebarLinkProps {
  item: NavigationItem;
  active: boolean;
  collapsed: boolean;
  onNavigate?: () => void;
}

export function SidebarLink({ item, active, collapsed, onNavigate }: SidebarLinkProps) {
  const Icon = item.icon;

  return (
    <Link
      to={item.path}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      aria-label={collapsed ? item.label : undefined}
      title={collapsed ? item.label : undefined}
      className={cn(
        'flex min-h-10 items-center gap-[11px] rounded-md py-1 text-[13.5px] leading-tight text-text-nav transition-colors duration-150',
        collapsed ? 'justify-center' : 'px-[11px]',
        active ? 'bg-primary-soft font-semibold' : 'font-medium hover:bg-surface-2',
      )}
    >
      <Icon
        size={19}
        strokeWidth={1.75}
        className={cn('shrink-0', active ? 'text-primary' : 'text-text-muted')}
      />
      {!collapsed && <span>{item.label}</span>}
    </Link>
  );
}
