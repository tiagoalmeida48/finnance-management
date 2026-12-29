import { Badge, EntityIcon, ItemCard, RowTitle } from '@/shared/components/ui';
import { formatCurrency, onRowClick } from '@/shared/utils';
import { AccountActions } from './AccountActions';
import type { FinancesHandlers } from './AccountWithCards';
import type { AccountGroup } from '../hooks/useFinancesPageLogic';

interface AccountCompactCardProps {
  group: AccountGroup;
  handlers: FinancesHandlers;
}

export function AccountCompactCard({ group, handlers }: AccountCompactCardProps) {
  const { account, accountTypeName } = group;

  return (
    <ItemCard
      className="cursor-pointer"
      onClick={onRowClick(() => handlers.onEditAccount(account))}
    >
      <div className="flex items-center gap-3">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md"
          style={{ backgroundColor: `${account.color}33`, color: account.color }}
        >
          <EntityIcon name={account.icon} size={20} fallback="Wallet" />
        </span>
        <div className="min-w-0 flex-1">
          <RowTitle
            className="block max-w-full truncate font-semibold text-text"
            title={account.name}
            onClick={() => handlers.onEditAccount(account)}
          >
            {account.name}
          </RowTitle>
          <p className="truncate text-small text-text-muted">{accountTypeName ?? 'Conta'}</p>
        </div>
        <p className="nums shrink-0 font-display text-h3 font-semibold text-text">
          {formatCurrency(account.currentBalance)}
        </p>
      </div>
      <div className="flex items-center justify-between gap-2">
        <Badge variant={account.active ? 'income' : 'default'}>
          {account.active ? 'Ativa' : 'Inativa'}
        </Badge>
        <AccountActions account={account} handlers={handlers} />
      </div>
    </ItemCard>
  );
}
