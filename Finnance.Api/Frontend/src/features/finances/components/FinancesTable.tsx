import { Fragment } from 'react';
import { CreditCard as CreditCardIcon, Power, ReceiptText, Trash2 } from 'lucide-react';
import {
  Badge,
  Card,
  EntityIcon,
  RowAction,
  RowTitle,
  Table,
  TableHead,
  TableRow,
  Td,
  Th,
} from '@/shared/components/ui';
import { formatCurrency, onRowClick } from '@/shared/utils';
import type { CreditCard } from '@/features/cards';
import { AccountActions } from './AccountActions';
import type { AccountGroup } from '../hooks/useFinancesPageLogic';
import type { FinancesViewProps } from './FinancesList';

export function FinancesTable({ groups, orphanCards, statsByCard, handlers }: FinancesViewProps) {
  const renderAccount = ({ account, accountTypeName }: AccountGroup) => (
    <TableRow
      className="cursor-pointer bg-surface-2"
      onClick={onRowClick(() => handlers.onEditAccount(account))}
    >
      <Td>
        <span className="flex items-center gap-2.5 font-semibold">
          <EntityIcon
            name={account.icon}
            size={18}
            fallback="Wallet"
            style={{ color: account.color }}
          />
          <RowTitle onClick={() => handlers.onEditAccount(account)}>{account.name}</RowTitle>
        </span>
      </Td>
      <Td className="text-text-soft">{accountTypeName ?? 'Conta'}</Td>
      <Td>
        <Badge variant={account.active ? 'income' : 'default'}>
          {account.active ? 'Ativa' : 'Inativa'}
        </Badge>
      </Td>
      <Td className="whitespace-nowrap text-right font-semibold">
        {formatCurrency(account.currentBalance)}
      </Td>
      <Td colSpan={3} />
      <Td>
        <AccountActions account={account} handlers={handlers} />
      </Td>
    </TableRow>
  );

  const renderCard = (card: CreditCard) => {
    const stats = statsByCard.get(card.creditCard);
    const usage = stats?.usage ?? 0;
    const limit = stats?.creditLimit ?? card.creditLimit;
    const available = stats?.availableLimit ?? Math.max(limit - usage, 0);

    return (
      <TableRow
        key={card.creditCard}
        className="cursor-pointer even:bg-transparent"
        onClick={onRowClick(() => handlers.onEditCard(card))}
      >
        <Td className="pl-9">
          <span className="flex items-center gap-2.5">
            <CreditCardIcon size={16} style={{ color: card.color || 'var(--primary)' }} />
            <RowTitle onClick={() => handlers.onEditCard(card)}>{card.name}</RowTitle>
          </span>
        </Td>
        <Td className="text-text-soft">Cartão</Td>
        <Td>
          <Badge variant={card.active ? 'income' : 'default'}>
            {card.active ? 'Ativo' : 'Inativo'}
          </Badge>
        </Td>
        <Td />
        <Td className="whitespace-nowrap text-right">{formatCurrency(limit)}</Td>
        <Td className="whitespace-nowrap text-right text-expense">{formatCurrency(usage)}</Td>
        <Td className="whitespace-nowrap text-right text-income">{formatCurrency(available)}</Td>
        <Td>
          <div className="flex justify-end gap-1">
            <RowAction
              icon={ReceiptText}
              label="Ver faturas"
              onClick={() => handlers.onViewCard(card)}
            />
            <RowAction
              icon={Power}
              label={card.active ? 'Desativar cartão' : 'Ativar cartão'}
              onClick={() => handlers.onToggleCardActive(card)}
            />
            <RowAction
              icon={Trash2}
              label="Excluir cartão"
              tone="danger"
              onClick={() => handlers.onDeleteCard(card)}
            />
          </div>
        </Td>
      </TableRow>
    );
  };

  return (
    <Card>
      <Table className="min-w-[960px]">
        <TableHead>
          <tr>
            <Th>Conta / cartão</Th>
            <Th>Tipo</Th>
            <Th>Status</Th>
            <Th className="text-right">Saldo</Th>
            <Th className="text-right">Limite</Th>
            <Th className="text-right">Usado</Th>
            <Th className="text-right">Disponível</Th>
            <Th className="text-right">Ações</Th>
          </tr>
        </TableHead>
        <tbody>
          {groups.map((group) => (
            <Fragment key={group.account.bankAccount}>
              {renderAccount(group)}
              {group.cards.map(renderCard)}
            </Fragment>
          ))}
          {orphanCards.length > 0 && (
            <TableRow className="bg-surface-2">
              <Td colSpan={8} className="font-semibold">
                Cartões sem conta vinculada
              </Td>
            </TableRow>
          )}
          {orphanCards.map(renderCard)}
        </tbody>
      </Table>
    </Card>
  );
}
