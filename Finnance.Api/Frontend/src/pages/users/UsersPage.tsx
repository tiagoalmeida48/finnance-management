import { Plus, Users } from 'lucide-react';
import {
  Alert,
  Button,
  Card,
  CardContent,
  EmptyState,
  PageHeader,
  Spinner,
} from '@/shared/components/ui';
import {
  DeleteUserDialog,
  UserFormModal,
  UserPasswordModal,
  UsersList,
  useUsersPageLogic,
} from '@/features/users';

export function UsersPage() {
  const {
    users,
    isEmpty,
    isLoading,
    isError,
    formOpen,
    editing,
    passwordTarget,
    pendingDelete,
    submitting,
    savingPassword,
    deleting,
    openCreate,
    openEdit,
    handleFormOpenChange,
    submitForm,
    requestPassword,
    submitPassword,
    requestDelete,
    confirmDelete,
    toggleActive,
  } = useUsersPageLogic();

  return (
    <>
      <Card>
        <PageHeader
          icon={Users}
          title="Usuários"
          description="Gerencie os usuários com acesso ao sistema."
          actions={
            <Button onClick={openCreate}>
              <Plus size={16} />
              Novo usuário
            </Button>
          }
        />

        {isLoading ? (
          <div className="py-16">
            <Spinner />
          </div>
        ) : isError ? (
          <CardContent>
            <Alert variant="error">Não foi possível carregar os usuários.</Alert>
          </CardContent>
        ) : isEmpty ? (
          <EmptyState
            icon={Users}
            title="Nenhum usuário cadastrado"
            description="Crie o primeiro usuário para liberar o acesso ao sistema."
            action={<Button onClick={openCreate}>Criar usuário</Button>}
          />
        ) : (
          <UsersList
            users={users}
            onEdit={openEdit}
            onResetPassword={requestPassword}
            onDelete={requestDelete}
            onToggleActive={toggleActive}
          />
        )}
      </Card>

      <UserFormModal
        open={formOpen}
        user={editing}
        submitting={submitting}
        onOpenChange={handleFormOpenChange}
        onSubmit={submitForm}
      />

      <UserPasswordModal
        user={passwordTarget}
        submitting={savingPassword}
        onOpenChange={(open) => !open && requestPassword(null)}
        onSubmit={submitPassword}
      />

      <DeleteUserDialog
        user={pendingDelete}
        deleting={deleting}
        onOpenChange={(open) => !open && requestDelete(null)}
        onConfirm={confirmDelete}
      />
    </>
  );
}
