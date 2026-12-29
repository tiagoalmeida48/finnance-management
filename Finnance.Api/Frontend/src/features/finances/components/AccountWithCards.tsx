import { Plus, Power, Trash2 } from 'lucide-react';
import { Badge, Button, Card, EntityIcon, RowTitle } from '@/shared/components/ui';
import { formatCurrency, onRowClick } from '@/shared/utils';
import { CardRow } from '@/features/cards';
import type { BankAccount } from '@/features/accounts';
import type { CreditCard, CreditCardStats } from '@/features/cards';

export interface FinancesHandlers {
  onEditAccount: (account: BankAccount) => void;
  onDeleteAccount: (account: BankAccount) => void;
  onToggleAccountActive: (account: BankAccount) => void;
  onAddCard: (bankAccount: number) => void;
  onViewCard: (card: CreditCard) => void;
  onEditCard: (card: CreditCard) => void;
  onDeleteCard: (card: CreditCard) => void;
  onToggleCardActive: (card: CreditCard) => void;
}

interface AccountWithCardsProps extends FinancesHandlers {
  account: BankAccount;
  accountTypeName?: string;
  cards: CreditCard[];
  statsByCard: Map<number, CreditCardStats>;
}

export function AccountWithCards({
  account,
  accountTypeName,
  cards,
  statsByCard,
  onEditAccount,
  onDeleteAccount,
  onToggleAccountActive,
  onAddCard,
  onViewCard,
  onEditCard,
  onDeleteCard,
  onToggleCardActive,
}: AccountWithCardsProps) {
  return (
    <Card
      className="flex h-full cursor-pointer flex-col gap-3 p-3"
      onClick={onRowClick(() => onEditAccount(account))}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <div className="flex min-w-0 flex-1 basis-48 items-center gap-3">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md"
            style={{ backgroundColor: `${account.color}33`, color: account.color }}
          >
            <EntityIcon name={account.icon} size={20} fallback="Wallet" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <RowTitle
                className="truncate font-semibold text-text"
                onClick={() => onEditAccount(account)}
              >
                {account.name}
              </RowTitle>
              <Badge variant={account.active ? 'income' : 'default'}>
                {account.active ? 'Ativa' : 'Inativa'}
              </Badge>
            </div>
            {accountTypeName && (
              <p className="text-sm text-text-muted truncate">{accountTypeName}</p>
            )}
          </div>
        </div>

        <p className="nums shrink-0 font-display text-h2 font-semibold text-text">
          {formatCurrency(account.currentBalance)}
        </p>
      </div>

      <div className="grid flex-1 grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] content-start gap-3 border-t border-border pt-3">
        {cards.map((card) => (
          <CardRow
            key={card.creditCard}
            card={card}
            stats={statsByCard.get(card.creditCard)}
            onView={onViewCard}
            onEdit={onEditCard}
            onDelete={onDeleteCard}
            onToggleActive={onToggleCardActive}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
        <Button variant="outline" size="sm" onClick={() => onAddCard(account.bankAccount)}>
          <Plus className="h-4 w-4" />
          Adicionar cartão
        </Button>
        <Button
          variant="ghost"
          size="row"
          className="ml-auto"
          aria-label={account.active ? 'Desativar conta' : 'Ativar conta'}
          title={account.active ? 'Desativar' : 'Ativar'}
          onClick={() => onToggleAccountActive(account)}
        >
          <Power className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="text-expense hover:bg-expense-soft hover:text-expense"
          onClick={() => onDeleteAccount(account)}
        >
          <Trash2 className="h-4 w-4" />
          Excluir
        </Button>
      </div>
    </Card>
  );
}
