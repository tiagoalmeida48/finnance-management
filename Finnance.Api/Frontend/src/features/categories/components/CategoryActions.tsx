import { Power, Trash2 } from 'lucide-react';
import { RowAction } from '@/shared/components/ui';
import type { Category } from '../types/categories.types';

export interface CategoryHandlers {
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
  onToggleActive: (category: Category) => void;
}

export function CategoryActions({
  category,
  onDelete,
  onToggleActive,
}: Omit<CategoryHandlers, 'onEdit'> & { category: Category }) {
  const toggleLabel = category.active ? 'Desativar' : 'Ativar';

  return (
    <div className="flex shrink-0 justify-end gap-1">
      <RowAction
        icon={Power}
        label={`${toggleLabel} categoria ${category.name}`}
        title={toggleLabel}
        onClick={() => onToggleActive(category)}
      />
      <RowAction
        icon={Trash2}
        label={`Excluir categoria ${category.name}`}
        title="Excluir"
        tone="danger"
        onClick={() => onDelete(category)}
      />
    </div>
  );
}
