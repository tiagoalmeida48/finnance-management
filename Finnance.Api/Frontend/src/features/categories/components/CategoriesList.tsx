import { Card, CardGrid } from '@/shared/components/ui';
import { useUiPreferences } from '@/shared/stores';
import { CategoriesTable } from './CategoriesTable';
import type { CategoryHandlers } from './CategoryActions';
import { CategoryCard } from './CategoryCard';
import type { Category } from '../types/categories.types';

interface CategoriesListProps extends CategoryHandlers {
  groups: { label: string; items: Category[] }[];
}

export function CategoriesList({ groups, ...handlers }: CategoriesListProps) {
  const { view } = useUiPreferences();

  if (view === 'table') {
    return (
      <Card>
        <CategoriesTable categories={groups.flatMap((group) => group.items)} {...handlers} />
      </Card>
    );
  }

  return groups.map((group) => (
    <section key={group.label}>
      <h2 className="label-caps mb-2 flex items-center gap-2 text-text-hint">
        {group.label}
        <span className="nums">{group.items.length}</span>
      </h2>
      <CardGrid>
        {group.items.map((category) => (
          <CategoryCard key={category.category} category={category} {...handlers} />
        ))}
      </CardGrid>
    </section>
  ));
}
