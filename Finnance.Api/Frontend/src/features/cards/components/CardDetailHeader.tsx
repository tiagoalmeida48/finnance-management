import {
  CalendarRange,
  ChevronLeft,
  CircleCheck,
  CreditCard as CardIcon,
  Gauge,
  ReceiptText,
} from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  PageHeader,
  PeriodStepper,
  SegmentedControl,
  StatCard,
} from '@/shared/components/ui';
import { formatCurrency } from '@/shared/utils';
import { UsageBar } from './UsageBar';
import type { CreditCard, CreditCardStats, StatementCycle } from '../types/cards.types';

interface CardDetailHeaderProps {
  card: CreditCard;
  stats: CreditCardStats | null;
  openCycle: StatementCycle | null;
  isAllTime: boolean;
  year: number;
  onSetAllTime: (value: boolean) => void;
  onPrevYear: () => void;
  onNextYear: () => void;
  onBack: () => void;
  onOpenCycles: () => void;
}

export function CardDetailHeader({
  card,
  stats,
  openCycle,
  isAllTime,
  year,
  onSetAllTime,
  onPrevYear,
  onNextYear,
  onBack,
  onOpenCycles,
}: CardDetailHeaderProps) {
  const limit = stats?.creditLimit ?? card.creditLimit;
  const usage = stats?.usage ?? 0;
  const currentInvoice = stats?.currentInvoice ?? 0;
  const available = stats?.availableLimit ?? limit;

  return (
    <Card>
      <PageHeader
        icon={CardIcon}
        title={card.name}
        description="Limite, faturas e ciclo de faturamento do cartão."
        actions={
          <>
            <Button variant="outline" onClick={onBack}>
              <ChevronLeft size={16} />
              Voltar
            </Button>
            <Button variant="outline" onClick={onOpenCycles}>
              <CalendarRange size={16} />
              Ciclo de faturamento
            </Button>
          </>
        }
      />

      <CardContent className="space-y-6 p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <SegmentedControl
            value={isAllTime ? 'all' : 'year'}
            onChange={(value) => onSetAllTime(value === 'all')}
            options={[
              { value: 'year', label: 'Anual' },
              { value: 'all', label: 'Tudo' },
            ]}
          />
          <PeriodStepper
            label={year}
            prevLabel="Ano anterior"
            nextLabel="Próximo ano"
            onPrev={onPrevYear}
            onNext={onNextYear}
            disabled={isAllTime}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[19rem_minmax(0,1fr)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
            <div
              className="relative h-44 w-full max-w-[19rem] shrink-0 overflow-hidden rounded-lg p-5 shadow-e2"
              style={{ backgroundColor: card.color || 'var(--primary)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/50" />
              <div className="relative flex h-full flex-col justify-between text-white">
                <div className="flex items-start justify-between">
                  <span className="label-caps text-white/80">Crédito</span>
                  <CardIcon size={22} className="text-white/90" />
                </div>
                <div className="h-7 w-10 rounded-sm bg-white/25 ring-1 ring-white/20" />
                <div>
                  <p className="font-mono text-sm tracking-[0.3em] text-white/80">
                    •••• •••• •••• ••••
                  </p>
                  <p className="mt-1 truncate font-display text-h3 font-semibold">{card.name}</p>
                </div>
              </div>
            </div>

            <dl className="flex gap-10">
              <div>
                <dt className="label-caps text-text-hint">Vencimento</dt>
                <dd className="nums mt-1 text-text">
                  {openCycle?.dueDay ? `dia ${openCycle.dueDay}` : '—'}
                </dd>
              </div>
              <div>
                <dt className="label-caps text-text-hint">Fechamento</dt>
                <dd className="nums mt-1 text-text">
                  {openCycle?.closingDay ? `dia ${openCycle.closingDay}` : '—'}
                </dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <StatCard label="Limite" icon={Gauge} value={limit} format={formatCurrency} />
            <StatCard
              label="Fatura atual"
              icon={ReceiptText}
              value={currentInvoice}
              format={formatCurrency}
            />
            <StatCard
              label="Disponível"
              icon={CircleCheck}
              iconTone="income"
              value={available}
              format={formatCurrency}
            />
            <StatCard label="Uso do limite" icon={CardIcon} value={usage} format={formatCurrency}>
              <UsageBar usage={usage} creditLimit={limit} />
            </StatCard>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
