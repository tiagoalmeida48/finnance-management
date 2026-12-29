import type { TrackingItem } from '@/features/tracking';

export interface DueItem extends TrackingItem {
  dueDate: Date;
  daysLeft: number;
}

export interface CardNearLimit {
  creditCard: number;
  name: string;
  usage: number;
  creditLimit: number;
  availableLimit: number;
}
