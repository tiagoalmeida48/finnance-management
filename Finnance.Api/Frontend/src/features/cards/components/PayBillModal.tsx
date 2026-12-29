import { useState } from 'react';
import { ReceiptText } from 'lucide-react';
import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  SelectMenu,
  entityOptionIcon,
} from '@/shared/components/ui';
import { formatCurrency, todayInputValue } from '@/shared/utils';
import { useBankAccountsLookup } from '../hooks/useCards';
import type { CreditCardInvoice } from '../types/cards.types';

interface PayBillModalProps {
  invoice: CreditCardInvoice;
  isPending: boolean;
  defaultAccount?: number;
  onClose: () => void;
  onConfirm: (input: { account: number; paymentDate: string }) => void;
}

export function PayBillModal({
  invoice,
  isPending,
  defaultAccount,
  onClose,
  onConfirm,
}: PayBillModalProps) {
  const { data: accounts, isLoading } = useBankAccountsLookup();
  const [paymentDate, setPaymentDate] = useState(todayInputValue);
  const [accountId, setAccountId] = useState(defaultAccount ? String(defaultAccount) : '');

  const handleConfirm = () => {
    if (!paymentDate || !accountId) return;
    onConfirm({ account: Number(accountId), paymentDate });
  };

  return (
    <Dialog open onOpenChange={(value) => (value ? undefined : onClose())}>
      <DialogContent>
        <DialogHeader icon={ReceiptText}>
          <DialogTitle>Pagar fatura {invoice.monthKey}</DialogTitle>
        </DialogHeader>

        <div className="mb-4 rounded-md border border-border bg-surface-2 px-4 py-3">
          <p className="text-sm text-text-muted">Valor a pagar</p>
          <p className="nums font-display text-h2 font-semibold text-text">
            {formatCurrency(invoice.totalAmount - invoice.paidAmount)}
          </p>
          {invoice.paidAmount > 0 ? (
            <p className="nums text-small text-text-muted">
              Total da fatura {formatCurrency(invoice.totalAmount)}, já pago{' '}
              {formatCurrency(invoice.paidAmount)}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col">
            <Label htmlFor="paybill-date">Data de pagamento</Label>
            <Input
              id="paybill-date"
              type="date"
              value={paymentDate}
              onChange={(e) => setPaymentDate(e.target.value)}
            />
          </div>

          <div className="flex flex-col">
            <Label htmlFor="paybill-account">Conta de débito</Label>
            <SelectMenu
              id="paybill-account"
              value={accountId}
              disabled={isLoading}
              onChange={setAccountId}
              placeholder="Selecione a conta"
              options={(accounts ?? []).map((account) => ({
                value: account.bankAccount,
                label: account.name,
                icon: entityOptionIcon(account.icon, account.color),
              }))}
            />
          </div>

          <p className="text-small text-text-muted">
            As transações em aberto desta fatura serão marcadas como pagas e debitadas da conta
            escolhida.
          </p>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isPending}>
            Cancelar
          </Button>
          <Button onClick={handleConfirm} loading={isPending} disabled={!paymentDate || !accountId}>
            Confirmar pagamento
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
