import { ReceiptText, RotateCw } from 'lucide-react';
import {
  Button,
  Card,
  CardGrid,
  CardHeader,
  CardTitle,
  EmptyState,
  Pagination,
  Spinner,
  Table,
  TableHead,
  Th,
} from '@/shared/components/ui';
import { useUiPreferences } from '@/shared/stores';
import { INVOICES_PAGE_SIZE } from '../constants';
import { InvoiceCard } from './InvoiceCard';
import { InvoiceRow } from './InvoiceRow';
import type { CreditCardInvoice } from '../types/cards.types';

interface StatementInvoiceListProps {
  invoices: CreditCardInvoice[];
  totalCount: number;
  hasNextPage: boolean;
  offset: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  isLoading: boolean;
  isRecalculating: boolean;
  onRecalculate: (invoiceId: number) => void;
}

export function StatementInvoiceList({
  invoices,
  totalCount,
  hasNextPage,
  offset,
  onPrevPage,
  onNextPage,
  isLoading,
  isRecalculating,
  onRecalculate,
}: StatementInvoiceListProps) {
  const { view } = useUiPreferences();
  const recalculateAll = () =>
    invoices.forEach((invoice) => onRecalculate(invoice.creditCardInvoice));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Histórico de faturas</CardTitle>
        {invoices.length > 0 ? (
          <Button variant="outline" size="sm" loading={isRecalculating} onClick={recalculateAll}>
            <RotateCw size={14} />
            Recalcular
          </Button>
        ) : null}
      </CardHeader>

      {isLoading ? (
        <div className="py-10">
          <Spinner />
        </div>
      ) : invoices.length > 0 ? (
        <>
          {view === 'table' ? (
            <Table className="min-w-[560px]">
              <TableHead>
                <tr>
                  <Th>Fatura</Th>
                  <Th>Status</Th>
                  <Th>Lançamentos</Th>
                  <Th className="text-right">Total</Th>
                  <Th className="w-px" />
                </tr>
              </TableHead>
              <tbody>
                {invoices.map((invoice) => (
                  <InvoiceRow key={invoice.creditCardInvoice} invoice={invoice} />
                ))}
              </tbody>
            </Table>
          ) : (
            <CardGrid className="p-3">
              {invoices.map((invoice) => (
                <InvoiceCard key={invoice.creditCardInvoice} invoice={invoice} />
              ))}
            </CardGrid>
          )}
          {totalCount > invoices.length || offset > 0 ? (
            <Pagination
              page={Math.round(offset / INVOICES_PAGE_SIZE)}
              summary={`${offset + 1}–${offset + invoices.length} de ${totalCount}`}
              hasNextPage={hasNextPage}
              onPrev={onPrevPage}
              onNext={onNextPage}
            />
          ) : null}
        </>
      ) : (
        <EmptyState
          icon={ReceiptText}
          title="Nenhuma fatura no período"
          description="As faturas aparecem aqui conforme você lança compras no cartão."
        />
      )}
    </Card>
  );
}
