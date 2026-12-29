import { create } from 'zustand';
import { UI_THEME_KEY, UI_VIEW_KEY } from '@/config/constants';

export type Theme = 'light' | 'dark';
export type ViewMode = 'table' | 'cards';

interface UiPreferencesState {
  theme: Theme;
  view: ViewMode;
  toggleTheme: () => void;
  toggleView: () => void;
}

const root = document.documentElement;

function initialView(): ViewMode {
  const saved = localStorage.getItem(UI_VIEW_KEY);
  if (saved === 'table' || saved === 'cards') return saved;
  return window.matchMedia('(min-width: 768px)').matches ? 'table' : 'cards';
}

export const useUiPreferences = create<UiPreferencesState>((set, get) => ({
  theme: root.dataset.theme === 'dark' ? 'dark' : 'light',
  view: initialView(),

  toggleTheme: () => {
    const theme = get().theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    localStorage.setItem(UI_THEME_KEY, theme);
    set({ theme });
  },

  toggleView: () => {
    const view = get().view === 'table' ? 'cards' : 'table';
    localStorage.setItem(UI_VIEW_KEY, view);
    set({ view });
  },
}));
