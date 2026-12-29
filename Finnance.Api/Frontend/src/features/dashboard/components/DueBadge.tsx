import { Badge } from '@/shared/components/ui';

function describeDue(daysLeft: number) {
  if (daysLeft === -1) return 'Venceu ontem';
  if (daysLeft < 0) return `Atrasado há ${-daysLeft} dias`;
  if (daysLeft === 0) return 'Vence hoje';
  if (daysLeft === 1) return 'Vence amanhã';
  return `Em ${daysLeft} dias`;
}

export function DueBadge({ daysLeft }: { daysLeft: number }) {
  const variant = daysLeft < 0 ? 'expense' : daysLeft <= 3 ? 'warning' : 'default';
  return <Badge variant={variant}>{describeDue(daysLeft)}</Badge>;
}
