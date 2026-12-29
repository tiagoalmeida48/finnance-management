import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { cn } from '@/shared/utils';
import { useSidebarLogic } from './hooks/useSidebarLogic';
import { SidebarLink } from './SidebarLink';

interface SidebarProps {
  onNavigate?: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function Sidebar({ onNavigate, collapsed = false, onToggleCollapse }: SidebarProps) {
  const { search, setSearch, pinned, groups, toggleGroup, isActive, isEmpty } = useSidebarLogic();

  return (
    <aside
      className={cn(
        'flex h-full flex-col border-r border-border bg-surface transition-[width] duration-200',
        collapsed ? 'w-[72px]' : 'w-[248px]',
      )}
    >
      {onToggleCollapse && (
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'}
          title={collapsed ? 'Expandir menu' : undefined}
          className={cn(
            'mx-2.5 mt-2.5 flex items-center gap-[11px] rounded-md py-2 text-[13px] font-medium text-text-nav transition-colors hover:bg-surface-2',
            collapsed ? 'justify-center' : 'px-2.5',
          )}
        >
          <ChevronLeft
            size={18}
            strokeWidth={1.75}
            className={cn('text-text-muted transition-transform', collapsed && 'rotate-180')}
          />
          {!collapsed && <span>Recolher</span>}
        </button>
      )}

      {!collapsed && (
        <div className="relative mx-2.5 mb-1 mt-2">
          <Search
            size={15}
            aria-hidden
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-text-hint"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar no menu"
            aria-label="Buscar no menu"
            className="h-ctl-md w-full rounded-md border border-border-strong bg-surface-2 pl-8 pr-2.5 text-small text-text transition duration-150 placeholder:text-text-hint focus:border-primary focus:shadow-focus focus:outline-none"
          />
        </div>
      )}

      <nav className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-2.5 py-3">
        {pinned.length > 0 && (
          <div className="mb-2 flex flex-col gap-0.5 border-b border-border pb-2">
            {pinned.map((item) => (
              <SidebarLink
                key={item.path}
                item={item}
                active={isActive(item)}
                collapsed={collapsed}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        )}

        {groups.map((group) => (
          <div key={group.label} className="flex flex-col gap-0.5">
            {!collapsed && (
              <button
                type="button"
                onClick={() => toggleGroup(group.label)}
                aria-expanded={group.isOpen}
                className="label-caps mb-0.5 mt-1 flex w-full items-center gap-1.5 rounded-md px-[11px] py-1.5 text-left text-text-hint transition-colors hover:bg-surface-2"
              >
                <ChevronRight
                  size={12}
                  className={cn('-ml-0.5 transition-transform', group.isOpen && 'rotate-90')}
                />
                {group.label}
                <span className="nums ml-auto">{group.items.length}</span>
              </button>
            )}
            {(group.isOpen || collapsed) &&
              group.items.map((item) => (
                <SidebarLink
                  key={item.path}
                  item={item}
                  active={isActive(item)}
                  collapsed={collapsed}
                  onNavigate={onNavigate}
                />
              ))}
          </div>
        ))}

        {isEmpty && (
          <p className="py-6 text-center text-small text-text-muted">Nenhum item encontrado.</p>
        )}
      </nav>
    </aside>
  );
}
