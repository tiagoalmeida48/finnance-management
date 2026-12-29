import { Card, CardContent, CardGrid, CardHeader, CardTitle } from '@/shared/components/ui';
import { useUiPreferences } from '@/shared/stores';
import { CardRow } from '@/features/cards';
import type { CreditCard, CreditCardStats } from '@/features/cards';
import { AccountCompactCard } from './AccountCompactCard';
import { AccountWithCards, type FinancesHandlers } from './AccountWithCards';
import { FinancesTable } from './FinancesTable';
import type { AccountGroup } from '../hooks/useFinancesPageLogic';

export interface FinancesViewProps {
  groups: AccountGroup[];
  orphanCards: CreditCard[];
  statsByCard: Map<number, CreditCardStats>;
  handlers: FinancesHandlers;
}

export function FinancesList(props: FinancesViewProps) {
  const { view } = useUiPreferences();
  const { groups, orphanCards, statsByCard, handlers } = props;

  const withCards = groups.filter((group) => group.cards.length > 0);
  const withoutCards = groups.filter((group) => group.cards.length === 0);

  if (view === 'table') return <FinancesTable {...props} />;

  return (
    <div className="space-y-3">
      {withCards.length > 0 && (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,24rem),1fr))] gap-3">
          {withCards.map((group) => (
            <AccountWithCards
              key={group.account.bankAccount}
              account={group.account}
              accountTypeName={group.accountTypeName}
              cards={group.cards}
              statsByCard={statsByCard}
              {...handlers}
            />
          ))}
        </div>
      )}

      {withoutCards.length > 0 && (
        <section>
          <h2 className="label-caps mb-2 text-text-hint">Contas sem cartão</h2>
          <CardGrid className="grid-cols-[repeat(auto-fill,minmax(min(100%,22rem),1fr))]">
            {withoutCards.map((group) => (
              <AccountCompactCard
                key={group.account.bankAccount}
                group={group}
                handlers={handlers}
              />
            ))}
          </CardGrid>
        </section>
      )}

      {orphanCards.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Cartões sem conta vinculada</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-3 p-3">
            {orphanCards.map((card) => (
              <CardRow
                key={card.creditCard}
                card={card}
                stats={statsByCard.get(card.creditCard)}
                onView={handlers.onViewCard}
                onEdit={handlers.onEditCard}
                onDelete={handlers.onDeleteCard}
                onToggleActive={handlers.onToggleCardActive}
              />
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
