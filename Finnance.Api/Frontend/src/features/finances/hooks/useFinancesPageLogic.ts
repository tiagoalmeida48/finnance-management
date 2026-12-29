import { useMemo } from 'react';
import { useAccountsPageLogic } from '@/features/accounts';
import { useCardsPageLogic } from '@/features/cards';
import type { BankAccount } from '@/features/accounts';
import type { CreditCard } from '@/features/cards';

export interface AccountGroup {
  account: BankAccount;
  accountTypeName?: string;
  cards: CreditCard[];
}

export interface FinancesTotals {
  balance: number;
  creditLimit: number;
  usage: number;
  available: number;
}

export function useFinancesPageLogic() {
  const accounts = useAccountsPageLogic();
  const cards = useCardsPageLogic();

  const { groups, orphanCards } = useMemo(() => {
    const byName = (a: { name: string }, b: { name: string }) =>
      a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' });
    const accountIds = new Set(accounts.accounts.map((account) => account.bankAccount));
    const grouped: AccountGroup[] = [...accounts.accounts].sort(byName).map((account) => ({
      account,
      accountTypeName: accounts.accountTypeNames.get(account.accountType),
      cards: cards.cards.filter((card) => card.bankAccount === account.bankAccount).sort(byName),
    }));
    const orphans = cards.cards.filter((card) => !accountIds.has(card.bankAccount)).sort(byName);
    return { groups: grouped, orphanCards: orphans };
  }, [accounts.accounts, accounts.accountTypeNames, cards.cards]);

  const totals = useMemo<FinancesTotals>(() => {
    const activeCards = cards.cards.filter((card) => card.active);
    const creditLimit = activeCards.reduce((sum, card) => sum + card.creditLimit, 0);
    const usage = activeCards.reduce(
      (sum, card) => sum + (cards.statsByCard.get(card.creditCard)?.usage ?? 0),
      0,
    );
    const balance = accounts.accounts
      .filter((account) => account.active)
      .reduce((sum, account) => sum + account.currentBalance, 0);
    return { balance, creditLimit, usage, available: creditLimit - usage };
  }, [accounts.accounts, cards.cards, cards.statsByCard]);

  return { accounts, cards, groups, orphanCards, totals };
}
