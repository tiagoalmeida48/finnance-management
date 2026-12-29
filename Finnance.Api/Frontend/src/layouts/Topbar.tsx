import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, Menu, LayoutGrid, Table2 } from 'lucide-react';
import { Brand, Button, ThemeToggle } from '@/shared/components/ui';
import { useUiPreferences } from '@/shared/stores';
import { UserMenu } from './UserMenu';

interface TopbarProps {
  onOpenMenu: () => void;
}

export function Topbar({ onOpenMenu }: TopbarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { view, toggleView } = useUiPreferences();
  const canGoBack = location.key !== 'default' && location.pathname !== '/';
  const viewLabel = view === 'table' ? 'Visualizar em cards' : 'Visualizar em tabela';

  return (
    <header className="relative z-header flex h-[60px] shrink-0 items-center justify-between gap-4 border-b border-border bg-surface px-4">
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="border-border lg:hidden"
          aria-label="Abrir menu"
          onClick={onOpenMenu}
        >
          <Menu size={18} strokeWidth={1.75} />
        </Button>
        {canGoBack && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="hidden sm:inline-flex"
            aria-label="Voltar"
            title="Voltar"
            onClick={() => navigate(-1)}
          >
            <ChevronLeft size={20} strokeWidth={1.75} />
          </Button>
        )}
        <Link to="/" aria-label="Ir para o dashboard" className="rounded-sm">
          <Brand />
        </Link>
      </div>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="border-border"
          aria-label={viewLabel}
          title={viewLabel}
          onClick={toggleView}
        >
          {view === 'table' ? (
            <LayoutGrid size={18} strokeWidth={1.75} />
          ) : (
            <Table2 size={18} strokeWidth={1.75} />
          )}
        </Button>
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
}
