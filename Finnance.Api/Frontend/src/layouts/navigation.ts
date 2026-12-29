import {
  ArrowLeftRight,
  CalendarCheck,
  LayoutDashboard,
  Tags,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react';

export interface NavigationItem {
  label: string;
  path: string;
  icon: LucideIcon;
  adminOnly?: boolean;
  childPrefix?: string;
}

export interface NavigationGroup {
  label: string;
  items: NavigationItem[];
}

export const pinnedNavigation: NavigationItem[] = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Acompanhamento', path: '/tracking', icon: CalendarCheck },
];

export const groupedNavigation: NavigationGroup[] = [
  {
    label: 'Finanças',
    items: [
      { label: 'Transações', path: '/transactions', icon: ArrowLeftRight },
      { label: 'Contas e Cartões', path: '/finances', icon: Wallet, childPrefix: '/cards/' },
      { label: 'Categorias', path: '/categories', icon: Tags },
    ],
  },
  {
    label: 'Administração',
    items: [
      { label: 'Usuários', path: '/users', icon: Users, adminOnly: true },
    ],
  },
];
