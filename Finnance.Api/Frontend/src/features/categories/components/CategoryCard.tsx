import { Badge, EntityIcon, ItemCard, RowTitle } from '@/shared/components/ui';
import { onRowClick } from '@/shared/utils';
import { CategoryActions, type CategoryHandlers } from './CategoryActions';
import type { Category } from '../types/categories.types';

interface CategoryCardProps extends CategoryHandlers {
  category: Category;
}

export function CategoryCard({ category, onEdit, ...handlers }: CategoryCardProps) {
  return (
    <ItemCard
      className="cursor-pointer flex-row items-center"
      onClick={onRowClick(() => onEdit(category))}
    >
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md"
        style={{ backgroundColor: `${category.color}26`, color: category.color }}
      >
        <EntityIcon name={category.icon} size={18} />
      </span>

      <div className="min-w-0 flex-1">
        <RowTitle
          className="block max-w-full truncate font-semibold text-text"
          title={category.name}
          onClick={() => onEdit(category)}
        >
          {category.name}
        </RowTitle>
        <Badge variant={category.active ? 'income' : 'default'}>
          {category.active ? 'Ativa' : 'Inativa'}
        </Badge>
      </div>

      <CategoryActions category={category} {...handlers} />
    </ItemCard>
  );
}
