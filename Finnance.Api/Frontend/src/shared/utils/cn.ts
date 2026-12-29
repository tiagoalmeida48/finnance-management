import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['display', 'h1', 'h2', 'dialog', 'h3', 'small', 'overline'],
      shadow: ['e1', 'e2', 'e3', 'focus'],
      spacing: ['ctl-xs', 'ctl-sm', 'ctl-md', 'ctl-lg', 'cellx', 'rowy'],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
