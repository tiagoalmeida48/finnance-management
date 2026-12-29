import { ChevronDown } from 'lucide-react';
import { Badge, Button, ItemCard } from '@/shared/components/ui';
import { formatCurrency } from '@/shared/utils';
import { useInvoiceRowLogic } from '../hooks/useInvoiceRowLogic';
import { InvoiceRowDialogs } from './InvoiceRowDialogs';
import { formatMonthKey, getInvoiceStatusMeta } from './invoiceStatus';
import { InvoiceTransactionsPanel } from './InvoiceTransactionsPanel';
import type { CreditCardInvoice } from '../types/cards.types';

interface InvoiceCardProps {
  invoice: CreditCardInvoice;
}

export function InvoiceCard({ invoice }: InvoiceCardProps) {
  const logic = useInvoiceRowLogic(invoice);
  const status = getInvoiceStatusMeta(invoice.invoiceStatus);
  const month = formatMonthKey(invoice.monthKey);
  const itemsLabel = `${invoice.itemsCount} ${invoice.itemsCount === 1 ? 'item' : 'itens'}`;

  return (
    <ItemCard className={logic.expanded ? 'col-span-full' : undefined}>
      <div className="flex items-center justify-between gap-2">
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
        <Badge variant={status.variant}>{status.label}</Badge>
      </div>

      <div className="flex min-h-ctl-sm items-center gap-2">
        <span className="nums font-display text-h3 font-semibold text-text">
          {formatCurrency(invoice.totalAmount)}
        </span>
        <span className="mr-auto text-small text-text-muted">{itemsLabel}</span>
        {logic.isSettled ? null : (
          <Button variant="outline" size="sm" onClick={logic.openPay}>
            Pagar
          </Button>
        )}
      </div>

      {logic.expanded ? (
        <div className="-mx-3 -mb-3 border-t border-border">
          <InvoiceTransactionsPanel logic={logic} />
        </div>
      ) : null}

      <InvoiceRowDialogs invoice={invoice} logic={logic} />
    </ItemCard>
  );
}
