import { Plus, Power, Trash2 } from 'lucide-react';
import { RowAction } from '@/shared/components/ui';
import type { BankAccount } from '@/features/accounts';
import type { FinancesHandlers } from './AccountWithCards';

interface AccountActionsProps {
  account: BankAccount;
  handlers: FinancesHandlers;
}

export function AccountActions({ account, handlers }: AccountActionsProps) {
  return (
    <div className="flex shrink-0 justify-end gap-1">
      <RowAction
        icon={Plus}
        label="Adicionar cartão"
        onClick={() => handlers.onAddCard(account.bankAccount)}
      />
      <RowAction
        icon={Power}
        label={account.active ? 'Desativar conta' : 'Ativar conta'}
        onClick={() => handlers.onToggleAccountActive(account)}
      />
      <RowAction
        icon={Trash2}
        label="Excluir conta"
        tone="danger"
        onClick={() => handlers.onDeleteAccount(account)}
      />
    </div>
  );
}
