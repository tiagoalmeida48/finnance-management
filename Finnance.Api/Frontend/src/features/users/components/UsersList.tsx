import {
  Badge,
  CardGrid,
  ItemCard,
  RowTitle,
  SortableTh,
  SortSelect,
  Table,
  TableHead,
  TableRow,
  Td,
  Th,
} from '@/shared/components/ui';
import { useSortableData, type SortAccessors } from '@/shared/hooks';
import { useUiPreferences } from '@/shared/stores';
import { onRowClick } from '@/shared/utils';
import { UserActions, UserStatusBadge, type UserHandlers } from './UserCells';
import type { ManagedUser } from '../types/users.types';

interface UsersListProps extends UserHandlers {
  users: ManagedUser[];
}

const accessors: SortAccessors<ManagedUser> = {
  fullName: (u) => u.fullName,
  email: (u) => u.email,
  isAdmin: (u) => u.isAdmin,
  active: (u) => u.active,
};

const columns = [
  { value: 'fullName', label: 'Nome' },
  { value: 'email', label: 'E-mail' },
  { value: 'isAdmin', label: 'Administrador' },
  { value: 'active', label: 'Status' },
];

export function UsersList({ users, onEdit, ...handlers }: UsersListProps) {
  const { view } = useUiPreferences();
  const { sorted, sortKey, direction, toggleSort } = useSortableData(users, accessors, 'fullName');
  const sort = { activeKey: sortKey, direction, onSort: toggleSort };

  if (view === 'cards') {
    return (
      <div className="space-y-3 p-4">
        <SortSelect options={columns} {...sort} className="justify-end" />
        <CardGrid>
          {sorted.map((user) => (
            <ItemCard
              key={user.user}
              className="cursor-pointer"
              onClick={onRowClick(() => onEdit(user))}
            >
              <div className="flex items-center gap-2">
                <RowTitle
                  className="flex-1 truncate font-semibold text-text"
                  onClick={() => onEdit(user)}
                >
                  {user.fullName || '-'}
                </RowTitle>
                <UserStatusBadge user={user} />
              </div>
              <p className="truncate text-small text-text-muted">{user.email}</p>
              <div className="flex items-center justify-between gap-2">
                <Badge variant={user.isAdmin ? 'transfer' : 'default'}>
                  {user.isAdmin ? 'Administrador' : 'Usuário'}
                </Badge>
                <UserActions user={user} {...handlers} />
              </div>
            </ItemCard>
          ))}
        </CardGrid>
      </div>
    );
  }

  return (
    <Table className="min-w-[720px]">
      <TableHead>
        <tr>
          {columns.map((column) => (
            <SortableTh key={column.value} label={column.label} sortKey={column.value} {...sort} />
          ))}
          <Th className="text-right">Ações</Th>
        </tr>
      </TableHead>
      <tbody>
        {sorted.map((user) => (
          <TableRow
            key={user.user}
            className="cursor-pointer"
            onClick={onRowClick(() => onEdit(user))}
          >
            <Td className="font-medium">
              <RowTitle onClick={() => onEdit(user)}>{user.fullName || '-'}</RowTitle>
            </Td>
            <Td>{user.email}</Td>
            <Td>
              <Badge variant={user.isAdmin ? 'transfer' : 'default'}>
                {user.isAdmin ? 'Sim' : 'Não'}
              </Badge>
            </Td>
            <Td>
              <UserStatusBadge user={user} />
            </Td>
            <Td>
              <UserActions user={user} {...handlers} />
            </Td>
          </TableRow>
        ))}
      </tbody>
    </Table>
  );
}
