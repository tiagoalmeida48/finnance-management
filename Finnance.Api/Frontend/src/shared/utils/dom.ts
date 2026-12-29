import type { MouseEvent } from 'react';

function isInteractiveTarget(target: EventTarget) {
  return target instanceof Element && target.closest('button, a, input, label, select') !== null;
}

export function onRowClick(action: () => void) {
  return (event: MouseEvent<HTMLElement>) => {
    if (isInteractiveTarget(event.target)) return;
    event.stopPropagation();
    action();
  };
}
