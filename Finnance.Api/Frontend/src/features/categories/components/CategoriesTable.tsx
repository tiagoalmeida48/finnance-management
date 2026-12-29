import {
  Badge,
  EntityIcon,
  RowTitle,
  SortableTh,
  Table,
  TableHead,
  TableRow,
  Td,
  Th,
} from '@/shared/components/ui';
import { CategoryTypeId } from '@/config/constants';
import { useSortableData, type SortAccessors } from '@/shared/hooks';
import { onRowClick } from '@/shared/utils';
import { CategoryActions, type CategoryHandlers } from './CategoryActions';
import type { Category } from '../types/categories.types';

interface CategoriesTableProps extends CategoryHandlers {
  categories: Category[];
}

const accessors: SortAccessors<Category> = {
  name: (category) => category.name,
  categoryType: (category) => category.categoryType,
  active: (category) => category.active,
};

export function CategoriesTable({ categories, onEdit, ...handlers }: CategoriesTableProps) {
  const { sorted, sortKey, direction, toggleSort } = useSortableData(categories, accessors, 'name');
  const sort = { activeKey: sortKey, direction, onSort: toggleSort };

  return (
    <Table className="min-w-[560px]">
      <TableHead>
        <tr>
          <SortableTh label="Categoria" sortKey="name" {...sort} />
          <SortableTh label="Tipo" sortKey="categoryType" {...sort} />
          <SortableTh label="Status" sortKey="active" {...sort} />
          <Th className="text-right">Ações</Th>
        </tr>
      </TableHead>
      <tbody>
        {sorted.map((category) => {
          const isIncome = category.categoryType === CategoryTypeId.INCOME;
          return (
            <TableRow
              key={category.category}
              className="cursor-pointer"
              onClick={onRowClick(() => onEdit(category))}
            >
              <Td>
                <span className="flex items-center gap-2.5 font-medium">
                  <EntityIcon name={category.icon} size={18} style={{ color: category.color }} />
                  <RowTitle onClick={() => onEdit(category)}>{category.name}</RowTitle>
                </span>
              </Td>
              <Td>
                <Badge variant={isIncome ? 'income' : 'expense'}>
                  {isIncome ? 'Receita' : 'Despesa'}
                </Badge>
              </Td>
              <Td>
                <Badge variant={category.active ? 'income' : 'default'}>
                  {category.active ? 'Ativa' : 'Inativa'}
                </Badge>
              </Td>
              <Td>
                <CategoryActions category={category} {...handlers} />
              </Td>
            </TableRow>
          );
        })}
      </tbody>
    </Table>
  );
}
