import { useState } from 'react';
import { CreditCard, Wallet } from 'lucide-react';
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
import { todayInputValue } from '@/shared/utils';
import { formatCurrency } from '../constants';
import type { PayItemInput, TrackingItem } from '../types/tracking.types';
import type { TrackingAccount } from '../services/trackingService';

interface TrackingPayModalProps {
  item: TrackingItem;
  accounts: TrackingAccount[];
  isPending: boolean;
  onClose: () => void;
  onConfirm: (input: PayItemInput) => void;
  onEdit?: () => void;
}

export function TrackingPayModal({
  item,
  accounts,
  isPending,
  onClose,
  onConfirm,
  onEdit,
}: TrackingPayModalProps) {
  const [accountId, setAccountId] = useState(item.account ? String(item.account) : '');
  const [paymentDate, setPaymentDate] = useState(todayInputValue);

  const handleConfirm = () => {
    if (!accountId || !paymentDate) return;
    onConfirm({ account: Number(accountId), paymentDate });
  };

  return (
    <Dialog open onOpenChange={(value) => (value ? undefined : onClose())}>
      <DialogContent>
        <DialogHeader icon={Wallet}>
          <DialogTitle>Registrar pagamento</DialogTitle>
        </DialogHeader>

        <div className="mb-4 flex items-center gap-2 rounded-md border border-border bg-surface-2 px-4 py-3">
          {item.itemType === 'card' ? (
            <CreditCard size={16} className="shrink-0 text-text-muted" />
          ) : (
            <Wallet size={16} className="shrink-0 text-text-muted" />
          )}
          <div className="min-w-0">
            <p className="truncate font-semibold text-text">{item.name}</p>
            <p className="nums text-small text-text-muted">
              {formatCurrency(item.isPaid ? item.total : item.remaining)}
              {!item.isPaid && item.remaining < item.total
                ? ` em aberto, de ${formatCurrency(item.total)}`
                : ''}
            </p>
          </div>
        </div>

        {item.isPaid ? (
          <p className="text-sm text-text-muted">Lançamento já pago.</p>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex flex-col">
              <Label htmlFor="tracking-date">Data do pagamento</Label>
              <Input
                id="tracking-date"
                type="date"
                value={paymentDate}
                onChange={(event) => setPaymentDate(event.target.value)}
              />
            </div>
            <div className="flex flex-col">
              <Label htmlFor="tracking-account">Conta de débito</Label>
              <SelectMenu
                id="tracking-account"
                value={accountId}
                onChange={setAccountId}
                placeholder="Selecione a conta"
                options={accounts.map((account) => ({
                  value: account.bankAccount,
                  label: account.name,
                  icon: entityOptionIcon(account.icon, account.color),
                }))}
              />
            </div>
          </div>
        )}

        <DialogFooter className="sm:justify-between">
          {onEdit ? (
            <Button variant="outline" onClick={onEdit} disabled={isPending}>
              Editar
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose} disabled={isPending}>
              {item.isPaid ? 'Fechar' : 'Cancelar'}
            </Button>
            {!item.isPaid ? (
              <Button
                onClick={handleConfirm}
                loading={isPending}
                disabled={!accountId || !paymentDate}
              >
                Confirmar pagamento
              </Button>
            ) : null}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
