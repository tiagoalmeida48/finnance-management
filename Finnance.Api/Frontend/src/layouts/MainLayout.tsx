import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { ErrorBoundary } from '@/shared/components/feedback';

export function MainLayout() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem('sidebar-collapsed') === '1',
  );

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const toggleCollapsed = () =>
    setCollapsed((value) => {
      localStorage.setItem('sidebar-collapsed', value ? '0' : '1');
      return !value;
    });

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-bg">
      <Topbar onOpenMenu={() => setMobileOpen(true)} />

      <div className="flex min-h-0 flex-1">
        <div className="hidden shrink-0 lg:block">
          <Sidebar collapsed={collapsed} onToggleCollapse={toggleCollapsed} />
        </div>

        {mobileOpen && (
          <div className="fixed inset-0 z-modal lg:hidden">
            <div
              className="animate-overlay-in absolute inset-0 bg-scrim"
              onClick={() => setMobileOpen(false)}
            />
            <div className="animate-drawer-in absolute left-0 top-0 h-full shadow-e3">
              <Sidebar onNavigate={() => setMobileOpen(false)} />
            </div>
          </div>
        )}

        <main className="bg-canvas min-w-0 flex-1 overflow-y-auto">
          <div
            key={location.pathname}
            className="flex min-h-full flex-col px-4 py-5 *:min-w-0 sm:px-6 sm:py-6"
          >
            <ErrorBoundary key={location.pathname}>
              <Outlet />
            </ErrorBoundary>
          </div>
        </main>
      </div>
    </div>
  );
}
