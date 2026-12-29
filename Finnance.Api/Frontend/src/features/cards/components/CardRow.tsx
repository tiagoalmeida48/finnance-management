import { CreditCard as CreditCardIcon, Power, Trash2 } from 'lucide-react';
import { Badge, Button, RowTitle } from '@/shared/components/ui';
import { formatCurrency, onRowClick } from '@/shared/utils';
import { textClassOnColor } from './cardColor';
import { UsageBar } from './UsageBar';
import type { CreditCard, CreditCardStats } from '../types/cards.types';

interface CardRowProps {
  card: CreditCard;
  stats?: CreditCardStats;
  onView: (card: CreditCard) => void;
  onEdit: (card: CreditCard) => void;
  onDelete: (card: CreditCard) => void;
  onToggleActive: (card: CreditCard) => void;
}

export function CardRow({ card, stats, onView, onEdit, onDelete, onToggleActive }: CardRowProps) {
  const usage = stats?.usage ?? 0;
  const limit = stats?.creditLimit ?? card.creditLimit;
  const available = stats?.availableLimit ?? Math.max(limit - usage, 0);
  const accent = card.color || 'var(--primary)';

  return (
    <div
      className="cursor-pointer space-y-2 overflow-clip rounded-md border border-border bg-surface p-3"
      onClick={onRowClick(() => onEdit(card))}
    >
      <div
        className={`-mx-3 -mt-3 mb-3 flex items-center gap-2 px-3 py-2.5 ${textClassOnColor(accent)} ${
          card.active ? '' : 'opacity-70'
        }`}
        style={{ backgroundColor: accent }}
      >
        <CreditCardIcon className="h-5 w-5 shrink-0" aria-hidden />
        <RowTitle
          className="flex-1 truncate font-semibold"
          title={card.name}
          onClick={() => onEdit(card)}
        >
          {card.name}
        </RowTitle>
        <Badge variant={card.active ? 'income' : 'default'} className="bg-surface">
          {card.active ? 'Ativo' : 'Inativo'}
        </Badge>
      </div>

      <dl className="nums grid grid-cols-3 gap-2 text-small">
        <div>
          <dt className="text-text-muted">Limite</dt>
          <dd className="font-semibold text-text">{formatCurrency(limit)}</dd>
        </div>
        <div>
          <dt className="text-text-muted">Usado</dt>
          <dd className="font-semibold text-expense">{formatCurrency(usage)}</dd>
        </div>
        <div>
          <dt className="text-text-muted">Disponível</dt>
          <dd className="font-semibold text-income">{formatCurrency(available)}</dd>
        </div>
      </dl>

      <UsageBar usage={usage} creditLimit={limit} />

      <div className="flex items-center gap-2 border-t border-border pt-2">
        <Button variant="secondary" size="sm" className="mr-auto" onClick={() => onView(card)}>
          Faturas
        </Button>
        <Button
          variant="ghost"
          size="row"
          aria-label={card.active ? 'Desativar cartão' : 'Ativar cartão'}
          title={card.active ? 'Desativar' : 'Ativar'}
          onClick={() => onToggleActive(card)}
        >
          <Power className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="row"
          aria-label="Excluir cartão"
          className="text-expense hover:bg-expense-soft hover:text-expense"
          onClick={() => onDelete(card)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
