import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { CreditCard, Wallet } from 'lucide-react';
import {
  Alert,
  Button,
  Card,
  CardContent,
  CardGrid,
  CardHeader,
  CardTitle,
  ItemCard,
  Table,
  TableHead,
  TableRow,
  Td,
  Th,
} from '@/shared/components/ui';
import { TrackingItemModals, useTrackingItemLogic } from '@/features/tracking';
import { useUiPreferences } from '@/shared/stores';
import { formatCurrency } from '@/shared/utils';
import { DUE_VISIBLE_ITEMS, DUE_WINDOW_DAYS } from '../constants';
import { DueBadge } from './DueBadge';
import type { DueItem } from '../types/due.types';

interface DashboardDuesProps {
  dues: DueItem[];
  total: number;
  overdueCount: number;
  isLoading: boolean;
  isError: boolean;
}

const dueIcon = (item: DueItem) => (item.itemType === 'card' ? CreditCard : Wallet);

export function DashboardDues({
  dues,
  total,
  overdueCount,
  isLoading,
  isError,
}: DashboardDuesProps) {
  const { view } = useUiPreferences();
  const logic = useTrackingItemLogic();
  const visible = dues.slice(0, DUE_VISIBLE_ITEMS);

  const renderPay = (item: DueItem) => (
    <Button
      type="button"
      variant="outline"
      size="sm"
      aria-label={`Pagar ${item.name}`}
      onClick={() => logic.selectItem(item)}
    >
      Pagar
    </Button>
  );

  const renderContent = () => {
    if (isLoading) {
      return (
        <CardContent className="space-y-2 p-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-9 animate-pulse rounded-md bg-surface-2" />
          ))}
        </CardContent>
      );
    }

    if (isError) {
      return (
        <CardContent>
          <Alert variant="error">Não foi possível carregar os vencimentos.</Alert>
        </CardContent>
      );
    }

    if (visible.length === 0) {
      return (
        <p className="p-4 text-small text-text-muted">
          Nenhuma conta pendente para os próximos {DUE_WINDOW_DAYS} dias.
        </p>
      );
    }

    if (view === 'cards') {
      return (
        <CardGrid className="gap-2 p-3">
          {visible.map((item) => {
            const Icon = dueIcon(item);
            return (
              <ItemCard key={`${item.itemType}-${item.id}`}>
                <div className="flex items-center gap-2">
                  <Icon size={16} className="shrink-0 text-text-muted" aria-hidden />
                  <p className="min-w-0 flex-1 truncate font-semibold text-text" title={item.name}>
                    {item.name}
                  </p>
                  <DueBadge daysLeft={item.daysLeft} />
                </div>
                <div className="flex items-center gap-2">
                  <span className="nums font-semibold text-text">
                    {formatCurrency(item.remaining)}
                  </span>
                  <span className="nums mr-auto text-small text-text-muted">
                    {format(item.dueDate, 'dd/MM')}
                  </span>
                  {renderPay(item)}
                </div>
              </ItemCard>
            );
          })}
        </CardGrid>
      );
    }

    return (
      <Table className="min-w-[560px]">
        <TableHead>
          <tr>
            <Th>Vencimento</Th>
            <Th>Conta</Th>
            <Th>Prazo</Th>
            <Th className="text-right">Valor</Th>
            <Th className="w-px" />
          </tr>
        </TableHead>
        <tbody>
          {visible.map((item) => {
            const Icon = dueIcon(item);
            return (
              <TableRow key={`${item.itemType}-${item.id}`}>
                <Td className="text-text-soft">{format(item.dueDate, 'dd/MM/yyyy')}</Td>
                <Td>
                  <span className="flex items-center gap-2 font-medium">
                    <Icon size={16} className="shrink-0 text-text-muted" aria-hidden />
                    {item.name}
                  </span>
                </Td>
                <Td>
                  <DueBadge daysLeft={item.daysLeft} />
                </Td>
                <Td className="whitespace-nowrap text-right font-semibold">
                  {formatCurrency(item.remaining)}
                </Td>
                <Td className="py-1">{renderPay(item)}</Td>
              </TableRow>
            );
          })}
        </tbody>
      </Table>
    );
  };

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Próximos vencimentos</CardTitle>
          {!isLoading && !isError && dues.length > 0 ? (
            <p className="nums text-small text-text-muted">
              {formatCurrency(total)} a pagar em {dues.length}{' '}
              {dues.length === 1 ? 'conta' : 'contas'}
              {overdueCount > 0 ? (
                <span className="font-semibold text-expense">
                  {' '}
                  · {overdueCount} {overdueCount === 1 ? 'atrasada' : 'atrasadas'}
                </span>
              ) : null}
            </p>
          ) : null}
        </div>
        <Link
          to="/tracking"
          className="rounded-xs text-small font-semibold text-primary-text hover:text-primary-hover"
        >
          Ver acompanhamento →
        </Link>
      </CardHeader>

      {renderContent()}

      <TrackingItemModals logic={logic} />
    </Card>
  );
}
