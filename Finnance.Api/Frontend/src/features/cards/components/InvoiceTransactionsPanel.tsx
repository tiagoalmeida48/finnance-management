import { Spinner } from '@/shared/components/ui';
import { InvoiceTransactionList } from './InvoiceTransactionList';
import type { InvoiceRowLogic } from '../hooks/useInvoiceRowLogic';

export function InvoiceTransactionsPanel({ logic }: { logic: InvoiceRowLogic }) {
  if (logic.loadingTransactions) {
    return (
      <div className="py-4">
        <Spinner />
      </div>
    );
  }

  if (logic.transactions.length === 0) {
    return <p className="p-3 text-small text-text-muted">Nenhum lançamento nesta fatura.</p>;
  }

  return (
    <InvoiceTransactionList
      transactions={logic.transactions}
      sortField={logic.sortField}
      sortAsc={logic.sortAsc}
      onSort={logic.toggleSort}
      onEdit={logic.setEditing}
      onDelete={logic.setPendingDelete}
    />
  );
}
