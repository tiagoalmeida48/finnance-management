import { entityOptionIcon } from '@/shared/components/ui';
import {
  useAccountsLookup,
  useCardsLookup,
  useCategoriesLookup,
  usePaymentMethodsLookup,
} from './useLookups';

export function useTransactionFilterOptions() {
  const accounts = useAccountsLookup();
  const categories = useCategoriesLookup();
  const cards = useCardsLookup();
  const paymentMethods = usePaymentMethodsLookup();

  return {
    account: (accounts.data ?? []).map((item) => ({
      value: item.bankAccount,
      label: item.name,
      icon: entityOptionIcon(item.icon, item.color),
    })),
    category: (categories.data ?? []).map((item) => ({
      value: item.category,
      label: item.name,
      icon: entityOptionIcon(item.icon, item.color),
    })),
    card: (cards.data ?? []).map((item) => ({
      value: item.creditCard,
      label: item.name,
      icon: entityOptionIcon('CreditCard', item.color),
    })),
    paymentMethod: (paymentMethods.data ?? []).map((item) => ({
      value: item.paymentMethod,
      label: item.name,
    })),
  };
}

export type TransactionFilterOptions = ReturnType<typeof useTransactionFilterOptions>;
