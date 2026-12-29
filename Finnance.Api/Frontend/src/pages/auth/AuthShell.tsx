import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Brand, ThemeToggle } from '@/shared/components/ui';
import { AuthBrandPanel } from './AuthBrandPanel';

interface AuthShellProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  showLoginLink?: boolean;
}

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
  showLoginLink = true,
}: AuthShellProps) {
  return (
    <div className="relative grid min-h-screen bg-surface lg:grid-cols-[1.1fr_0.9fr]">
      <div className="absolute right-6 top-6 z-10">
        <ThemeToggle />
      </div>

      <AuthBrandPanel />

      <main className="flex items-center justify-center px-6 py-24 sm:px-10 lg:py-12">
        <div className="w-full max-w-[380px]">
          <div className="mb-10 lg:hidden">
            <Brand />
          </div>

          <h1 className="text-[28px] leading-[1.25] text-text">{title}</h1>
          {subtitle ? <p className="mt-[7px] text-text-muted">{subtitle}</p> : null}

          <div className="mt-[30px]">{children}</div>

          {footer ? (
            <div className="mt-8 text-center text-small text-text-muted">{footer}</div>
          ) : null}
          {showLoginLink ? (
            <p className="mt-6 text-center">
              <Link
                to="/login"
                className="rounded-xs text-small font-semibold text-primary-text hover:text-primary-hover"
              >
                Voltar para o login
              </Link>
            </p>
          ) : null}
        </div>
      </main>
    </div>
  );
}
