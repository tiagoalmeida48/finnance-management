import { Moon, Sun } from 'lucide-react';
import { useUiPreferences } from '@/shared/stores';
import { Button } from './Button';

export function ThemeToggle() {
  const { theme, toggleTheme } = useUiPreferences();
  const label = theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro';

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="border-border"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
    >
      {theme === 'dark' ? (
        <Sun size={18} strokeWidth={1.75} />
      ) : (
        <Moon size={18} strokeWidth={1.75} />
      )}
    </Button>
  );
}
