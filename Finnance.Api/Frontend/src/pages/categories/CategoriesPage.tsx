import { Plus, Tags } from 'lucide-react';
import {
  Alert,
  Button,
  Card,
  CardContent,
  EmptyState,
  PageHeader,
  SegmentedControl,
  Spinner,
} from '@/shared/components/ui';
import {
  CategoriesList,
  CategoryFormModal,
  DeleteCategoryDialog,
  useCategoriesPageLogic,
} from '@/features/categories';

export function CategoriesPage() {
  const {
    groups,
    hasCategories,
    typeFilter,
    setTypeFilter,
    isEmpty,
    isLoading,
    isError,
    formOpen,
    editing,
    pendingDelete,
    saving,
    deleting,
    openCreate,
    openEdit,
    closeForm,
    submitForm,
    requestDelete,
    cancelDelete,
    confirmDelete,
    toggleActive,
  } = useCategoriesPageLogic();

  return (
    <>
      <Card>
        <PageHeader
          icon={Tags}
          title="Categorias"
          description="Organize suas receitas e despesas por categoria."
          actions={
            <Button onClick={openCreate}>
              <Plus size={16} />
              Nova categoria
            </Button>
          }
        />

        <CardContent className="p-4">
          {isLoading ? (
            <div className="py-16">
              <Spinner />
            </div>
          ) : isError ? (
            <Alert variant="error">Não foi possível carregar as categorias.</Alert>
          ) : isEmpty ? (
            <EmptyState
              icon={Tags}
              title="Nenhuma categoria cadastrada"
              description="Crie sua primeira categoria para começar a organizar suas finanças."
              action={<Button onClick={openCreate}>Criar categoria</Button>}
            />
          ) : (
            <div className="space-y-4">
              {hasCategories && (
                <SegmentedControl
                  value={typeFilter}
                  onChange={setTypeFilter}
                  options={[
                    { value: 'all', label: 'Todas' },
                    { value: 'income', label: 'Receitas' },
                    { value: 'expense', label: 'Despesas' },
                  ]}
                />
              )}

              {groups.length === 0 ? (
                <p className="py-10 text-center text-small text-text-muted">
                  Nenhuma categoria neste filtro.
                </p>
              ) : (
                <CategoriesList
                  groups={groups}
                  onEdit={openEdit}
                  onDelete={requestDelete}
                  onToggleActive={toggleActive}
                />
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <CategoryFormModal
        open={formOpen}
        category={editing}
        saving={saving}
        onClose={closeForm}
        onSubmit={submitForm}
      />

      <DeleteCategoryDialog
        category={pendingDelete}
        deleting={deleting}
        onClose={cancelDelete}
        onConfirm={confirmDelete}
      />
    </>
  );
}
