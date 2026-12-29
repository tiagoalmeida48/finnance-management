import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth';
import { groupedNavigation, pinnedNavigation, type NavigationItem } from '../navigation';

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();

export function useSidebarLogic() {
  const location = useLocation();
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [closedGroups, setClosedGroups] = useState<string[]>([]);

  const term = normalize(search);
  const isVisible = (item: NavigationItem) =>
    (!item.adminOnly || Boolean(user?.isAdmin)) && normalize(item.label).includes(term);

  const pinned = pinnedNavigation.filter(isVisible);
  const groups = groupedNavigation
    .map((group) => ({
      label: group.label,
      items: group.items.filter(isVisible),
      isOpen: term !== '' || !closedGroups.includes(group.label),
    }))
    .filter((group) => group.items.length > 0);

  const toggleGroup = (label: string) =>
    setClosedGroups((current) =>
      current.includes(label) ? current.filter((item) => item !== label) : [...current, label],
    );

  const isActive = (item: NavigationItem) =>
    location.pathname === item.path ||
    Boolean(item.childPrefix && location.pathname.startsWith(item.childPrefix));

  return {
    search,
    setSearch,
    pinned,
    groups,
    toggleGroup,
    isActive,
    isEmpty: pinned.length === 0 && groups.length === 0,
  };
}
