import { ChevronDown } from 'lucide-react';
import { Badge, Button, TableRow, Td } from '@/shared/components/ui';
import { formatCurrency } from '@/shared/utils';
import { useInvoiceRowLogic } from '../hooks/useInvoiceRowLogic';
import { InvoiceRowDialogs } from './InvoiceRowDialogs';
import { formatMonthKey, getInvoiceStatusMeta } from './invoiceStatus';
import { InvoiceTransactionsPanel } from './InvoiceTransactionsPanel';
import type { CreditCardInvoice } from '../types/cards.types';

interface InvoiceRowProps {
  invoice: CreditCardInvoice;
}

export function InvoiceRow({ invoice }: InvoiceRowProps) {
  const logic = useInvoiceRowLogic(invoice);
  const status = getInvoiceStatusMeta(invoice.invoiceStatus);
  const month = formatMonthKey(invoice.monthKey);
  const itemsLabel = `${invoice.itemsCount} ${invoice.itemsCount === 1 ? 'item' : 'itens'}`;

  return (
    <>
      <TableRow className="even:bg-transparent">
        <Td>
          <button
            type="button"
            onClick={logic.toggleExpanded}
            aria-expanded={logic.expanded}
            className="flex items-center gap-2 rounded-sm font-semibold text-text"
            aria-label={`${logic.expanded ? 'Ocultar' : 'Ver'} lançamentos de ${month}`}
          >
            <ChevronDown
              size={16}
              className={`text-text-muted transition-transform ${logic.expanded ? '' : '-rotate-90'}`}
            />
            {month}
          </button>
        </Td>
        <Td>
          <Badge variant={status.variant}>{status.label}</Badge>
        </Td>
        <Td className="text-text-soft">{itemsLabel}</Td>
        <Td className="whitespace-nowrap text-right font-semibold">
          {formatCurrency(invoice.totalAmount)}
        </Td>
        <Td className="h-[46px] text-right">
          {logic.isSettled ? null : (
            <Button variant="outline" size="sm" onClick={logic.openPay}>
              Pagar
            </Button>
          )}
        </Td>
      </TableRow>
      {logic.expanded ? (
        <tr className="border-b border-border">
          <td colSpan={5} className="pl-6">
            <InvoiceTransactionsPanel logic={logic} />
          </td>
        </tr>
      ) : null}

      <InvoiceRowDialogs invoice={invoice} logic={logic} />
    </>
  );
}
