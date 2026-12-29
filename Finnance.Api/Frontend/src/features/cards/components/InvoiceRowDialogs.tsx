import { Trash2 } from 'lucide-react';
import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui';
import { TransactionFormModal } from '@/features/transactions';
import { PayBillModal } from './PayBillModal';
import type { InvoiceRowLogic } from '../hooks/useInvoiceRowLogic';
import type { CreditCardInvoice } from '../types/cards.types';

interface InvoiceRowDialogsProps {
  invoice: CreditCardInvoice;
  logic: InvoiceRowLogic;
}

export function InvoiceRowDialogs({ invoice, logic }: InvoiceRowDialogsProps) {
  return (
    <>
      {logic.payOpen ? (
        <PayBillModal
          invoice={invoice}
          isPending={logic.paying}
          defaultAccount={logic.defaultAccount}
          onClose={logic.closePay}
          onConfirm={logic.handlePay}
        />
      ) : null}

      <TransactionFormModal
        open={logic.editing !== null}
        editing={logic.editing}
        onClose={() => logic.setEditing(null)}
      />

      <Dialog
        open={logic.pendingDelete !== null}
        onOpenChange={(open) => !open && logic.setPendingDelete(null)}
      >
        <DialogContent>
          <DialogHeader icon={Trash2} tone="expense">
            <DialogTitle>Excluir lançamento</DialogTitle>
          </DialogHeader>

          <p className="text-text-muted">
            Tem certeza que deseja excluir{' '}
            <span className="font-semibold text-text">
              {logic.pendingDelete?.description || 'este lançamento'}
            </span>
            ? A fatura será recalculada.
          </p>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => logic.setPendingDelete(null)}
              disabled={logic.deleting}
            >
              Cancelar
            </Button>
            <Button
              type="button"
              variant="danger"
              loading={logic.deleting}
              onClick={logic.confirmDelete}
            >
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
