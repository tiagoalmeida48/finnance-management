import { Link } from 'react-router-dom';
import { ArrowRightLeft, TrendingDown, TrendingUp } from 'lucide-react';
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  IconTile,
  ItemCard,
  Table,
  TableHead,
  TableRow,
  Td,
  Th,
} from '@/shared/components/ui';
import { useUiPreferences } from '@/shared/stores';
import { TransactionTypeId } from '@/config/constants';
import { formatCurrency } from '@/shared/utils';
import type { RecentTransaction } from '../types/recentTransaction.types';

interface DashboardRecentTransactionsProps {
  transactions: RecentTransaction[] | undefined;
  isLoading: boolean;
}

function getTypeConfig(type: number) {
  switch (type) {
    case TransactionTypeId.INCOME:
      return { icon: TrendingUp, tone: 'income', textClass: 'text-income', prefix: '+' } as const;
    case TransactionTypeId.EXPENSE:
      return {
        icon: TrendingDown,
        tone: 'expense',
        textClass: 'text-expense',
        prefix: '-',
      } as const;
    default:
      return {
        icon: ArrowRightLeft,
        tone: 'transfer',
        textClass: 'text-transfer',
        prefix: '',
      } as const;
  }
}

function formatPaymentDate(value: string | null) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('pt-BR').format(date);
}

export function DashboardRecentTransactions({
  transactions,
  isLoading,
}: DashboardRecentTransactionsProps) {
  const { view } = useUiPreferences();
  const recent = (transactions ?? []).slice(0, 8);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transações recentes</CardTitle>
        <Link
          to="/transactions"
          className="rounded-xs text-small font-semibold text-primary-text hover:text-primary-hover"
        >
          Ver todas →
        </Link>
      </CardHeader>
      {isLoading ? (
        <div className="space-y-2 p-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="h-10 animate-pulse rounded-md bg-surface-2" />
          ))}
        </div>
      ) : recent.length === 0 ? (
        <p className="py-6 text-center text-small text-text-muted">Nenhuma transação recente.</p>
      ) : view === 'table' ? (
        <Table>
          <TableHead>
            <tr>
              <Th>Data</Th>
              <Th>Descrição</Th>
              <Th className="text-right">Valor</Th>
            </tr>
          </TableHead>
          <tbody>
            {recent.map((transaction) => {
              const config = getTypeConfig(transaction.transactionType);
              return (
                <TableRow key={transaction.transaction}>
                  <Td className="text-small text-text-soft">
                    {formatPaymentDate(transaction.paymentDate)}
                  </Td>
                  <Td>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      {transaction.description}
                      {!transaction.paid && <Badge variant="warning">Pendente</Badge>}
                    </div>
                  </Td>
                  <Td className={`whitespace-nowrap text-right font-semibold ${config.textClass}`}>
                    {config.prefix}
                    {formatCurrency(transaction.amount ?? 0)}
                  </Td>
                </TableRow>
              );
            })}
          </tbody>
        </Table>
      ) : (
        <CardContent className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-2 p-3">
          {recent.map((transaction) => {
            const config = getTypeConfig(transaction.transactionType);
            return (
              <ItemCard key={transaction.transaction} className="flex-row items-center gap-3 p-2">
                <IconTile icon={config.icon} tone={config.tone} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-text">{transaction.description}</p>
                  <p className="nums text-small text-text-muted">
                    {formatPaymentDate(transaction.paymentDate)}
                  </p>
                </div>
                {!transaction.paid && <Badge variant="warning">Pendente</Badge>}
                <p className={`nums shrink-0 font-semibold ${config.textClass}`}>
                  {config.prefix}
                  {formatCurrency(transaction.amount ?? 0)}
                </p>
              </ItemCard>
            );
          })}
        </CardContent>
      )}
    </Card>
  );
}
