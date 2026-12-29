import { KeyRound, Power, Trash2 } from 'lucide-react';
import { Badge, RowAction } from '@/shared/components/ui';
import type { ManagedUser } from '../types/users.types';

export interface UserHandlers {
  onEdit: (user: ManagedUser) => void;
  onResetPassword: (user: ManagedUser) => void;
  onDelete: (user: ManagedUser) => void;
  onToggleActive: (user: ManagedUser) => void;
}

export function UserStatusBadge({ user }: { user: ManagedUser }) {
  if (!user.active) return <Badge>Inativo</Badge>;
  if (user.subscriptionBlocked) return <Badge variant="expense">Assinatura bloqueada</Badge>;
  return <Badge variant="income">Ativo</Badge>;
}

export function UserActions({
  user,
  onResetPassword,
  onDelete,
  onToggleActive,
}: Omit<UserHandlers, 'onEdit'> & { user: ManagedUser }) {
  return (
    <div className="flex justify-end gap-1">
      <RowAction
        icon={Power}
        label={user.active ? 'Desativar usuário' : 'Ativar usuário'}
        onClick={() => onToggleActive(user)}
      />
      <RowAction icon={KeyRound} label="Redefinir senha" onClick={() => onResetPassword(user)} />
      <RowAction
        icon={Trash2}
        label="Remover usuário"
        tone="danger"
        onClick={() => onDelete(user)}
      />
    </div>
  );
}
