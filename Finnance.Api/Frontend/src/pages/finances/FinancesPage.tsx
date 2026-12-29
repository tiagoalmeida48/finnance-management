import { Landmark, Plus, Wallet } from 'lucide-react';
import {
  Alert,
  Button,
  Card,
  CardContent,
  EmptyState,
  PageHeader,
  Spinner,
} from '@/shared/components/ui';
import { AccountFormModal, DeleteAccountDialog } from '@/features/accounts';
import { CardFormModal, DeleteCardDialog } from '@/features/cards';
import { FinancesList, FinancesSummary, useFinancesPageLogic } from '@/features/finances';

export function FinancesPage() {
  const { accounts, cards, groups, orphanCards, totals } = useFinancesPageLogic();

  return (
    <>
      <Card>
        <PageHeader
          icon={Wallet}
          title="Contas e Cartões"
          description="Gerencie suas contas bancárias e os cartões de crédito vinculados a elas."
          actions={
            <Button onClick={accounts.openCreate}>
              <Plus size={16} />
              Nova conta
            </Button>
          }
        />

        <CardContent className="p-4">
          {accounts.isLoading ? (
            <div className="py-16">
              <Spinner />
            </div>
          ) : accounts.isError ? (
            <Alert variant="error">Não foi possível carregar as contas.</Alert>
          ) : groups.length === 0 ? (
            <EmptyState
              icon={Landmark}
              title="Nenhuma conta cadastrada"
              description="Crie sua primeira conta para começar a controlar suas finanças."
              action={<Button onClick={accounts.openCreate}>Criar conta</Button>}
            />
          ) : (
            <div className="space-y-3">
              <FinancesSummary totals={totals} />
              <FinancesList
                groups={groups}
                orphanCards={orphanCards}
                statsByCard={cards.statsByCard}
                handlers={{
                  onEditAccount: accounts.openEdit,
                  onDeleteAccount: accounts.setAccountToDelete,
                  onToggleAccountActive: accounts.toggleActive,
                  onAddCard: cards.openCreate,
                  onViewCard: cards.openDetail,
                  onEditCard: cards.openEdit,
                  onDeleteCard: cards.requestDelete,
                  onToggleCardActive: cards.toggleActive,
                }}
              />
            </div>
          )}
        </CardContent>
      </Card>

      <AccountFormModal
        open={accounts.formOpen}
        onOpenChange={accounts.handleFormOpenChange}
        onSubmit={accounts.submitForm}
        accountTypes={accounts.accountTypes}
        account={accounts.editingAccount}
        submitting={accounts.submitting}
      />
      <DeleteAccountDialog
        account={accounts.accountToDelete}
        onOpenChange={(open) => !open && accounts.setAccountToDelete(null)}
        onConfirm={accounts.confirmDelete}
        deleting={accounts.deleting}
      />

      <CardFormModal
        open={cards.formOpen}
        card={cards.editing}
        saving={cards.saving}
        defaultBankAccount={cards.createBankAccount}
        onClose={cards.closeForm}
        onSubmit={cards.handleSubmit}
      />
      <DeleteCardDialog
        card={cards.pendingDelete}
        deleting={cards.deleting}
        onClose={cards.cancelDelete}
        onConfirm={cards.confirmDelete}
      />
    </>
  );
}
