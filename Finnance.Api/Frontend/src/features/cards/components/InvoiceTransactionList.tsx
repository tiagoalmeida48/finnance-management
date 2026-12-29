import { Trash2 } from 'lucide-react';
import {
  Badge,
  CardGrid,
  ItemCard,
  RowAction,
  RowTitle,
  SortableTh,
  SortSelect,
  Table,
  TableHead,
  TableRow,
  Td,
  Th,
} from '@/shared/components/ui';
import { useUiPreferences } from '@/shared/stores';
import { formatCurrency, formatDate, onRowClick } from '@/shared/utils';
import type { Transaction } from '../types/cards.types';

interface InvoiceTransactionListProps {
  transactions: Transaction[];
  sortField: string;
  sortAsc: boolean;
  onSort: (field: string) => void;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
}

const sortOptions = [
  { value: 'description', label: 'Descrição' },
  { value: 'payment_date', label: 'Data' },
  { value: 'amount', label: 'Valor' },
];

function formatItemDate(item: Transaction): string {
  const date = item.purchaseDate ?? item.paymentDate;
  return date ? formatDate(date) : '—';
}

export function InvoiceTransactionList({
  transactions,
  sortField,
  sortAsc,
  onSort,
  onEdit,
  onDelete,
}: InvoiceTransactionListProps) {
  const { view } = useUiPreferences();
  const sortProps = {
    activeKey: sortField,
    direction: sortAsc ? 'asc' : 'desc',
    onSort,
  } as const;

  const renderActions = (item: Transaction) => (
    <div className="flex justify-end gap-1">
      <RowAction
        icon={Trash2}
        label="Excluir lançamento"
        tone="danger"
        onClick={() => onDelete(item)}
      />
    </div>
  );

  if (view === 'cards') {
    return (
      <div className="space-y-3 p-3">
        <SortSelect options={sortOptions} {...sortProps} className="justify-end" />
        <CardGrid>
          {transactions.map((item) => (
            <ItemCard
              key={item.transaction}
              className="cursor-pointer"
              onClick={onRowClick(() => onEdit(item))}
            >
              <div className="flex items-center gap-2">
                <RowTitle
                  className="flex-1 truncate font-medium text-text"
                  onClick={() => onEdit(item)}
                >
                  {item.description || 'Lançamento'}
                </RowTitle>
                <span className="nums shrink-0 font-semibold text-text">
                  {formatCurrency(item.amount ?? 0)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="nums text-small text-text-muted">{formatItemDate(item)}</span>
                {!item.paid ? <Badge variant="warning">Pendente</Badge> : null}
                <div className="ml-auto">{renderActions(item)}</div>
              </div>
            </ItemCard>
          ))}
        </CardGrid>
      </div>
    );
  }

  return (
    <Table>
      <TableHead>
        <tr>
          <SortableTh label="Descrição" sortKey="description" {...sortProps} />
          <SortableTh label="Data" sortKey="payment_date" {...sortProps} />
          <SortableTh label="Valor" sortKey="amount" {...sortProps} align="right" />
          <Th className="w-px" />
        </tr>
      </TableHead>
      <tbody>
        {transactions.map((item) => {
          return (
            <TableRow
              key={item.transaction}
              className="cursor-pointer"
              onClick={onRowClick(() => onEdit(item))}
            >
              <Td>
                <div className="flex flex-wrap items-center gap-2">
                  <RowTitle onClick={() => onEdit(item)}>
                    {item.description || 'Lançamento'}
                  </RowTitle>
                  {!item.paid ? <Badge variant="warning">Pendente</Badge> : null}
                </div>
              </Td>
              <Td className="whitespace-nowrap text-text-soft">{formatItemDate(item)}</Td>
              <Td className="whitespace-nowrap text-right font-semibold">
                {formatCurrency(item.amount ?? 0)}
              </Td>
              <Td>{renderActions(item)}</Td>
            </TableRow>
          );
        })}
      </tbody>
    </Table>
  );
}
