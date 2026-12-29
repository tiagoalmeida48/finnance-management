import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, UserRound } from 'lucide-react';
import { useAuth } from '@/features/auth';
import { useDismiss, useDisclosure } from '@/shared/hooks';
import { getInitials } from '@/shared/utils';

const itemClass =
  'flex w-full items-center gap-2.5 rounded-sm px-3 py-2 text-left text-sm transition-colors';

export function UserMenu() {
  const { user, logout } = useAuth();
  const { isOpen, close, toggle } = useDisclosure();
  const containerRef = useRef<HTMLDivElement>(null);
  useDismiss(containerRef, isOpen, close);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label="Menu do usuário"
        className="inline-flex h-ctl-lg items-center gap-2 rounded-full border border-border bg-surface p-1 text-small font-semibold text-text transition-colors hover:bg-surface-2 sm:pr-3"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-on-primary">
          {getInitials(user?.fullName)}
        </span>
        <span className="hidden max-w-48 truncate sm:block">{user?.fullName}</span>
      </button>

      {isOpen && (
        <div
          role="menu"
          className="animate-pop absolute right-0 top-full z-popover mt-1.5 min-w-[220px] rounded-md border border-border bg-surface p-1 shadow-e2"
        >
          <div className="border-b border-border px-3 pb-2 pt-1.5">
            <p className="truncate text-small font-semibold text-text">{user?.fullName}</p>
            <p className="text-small text-text-muted">
              {user?.isAdmin ? 'Administrador' : 'Usuário'}
            </p>
          </div>
          <Link
            role="menuitem"
            to="/profile"
            onClick={close}
            className={`${itemClass} mt-1 text-text-soft hover:bg-surface-2 hover:text-text`}
          >
            <UserRound size={16} strokeWidth={1.75} />
            Meu perfil
          </Link>
          <button
            role="menuitem"
            type="button"
            onClick={logout}
            className={`${itemClass} text-expense hover:bg-expense-soft`}
          >
            <LogOut size={16} strokeWidth={1.75} />
            Sair
          </button>
        </div>
      )}
    </div>
  );
}
