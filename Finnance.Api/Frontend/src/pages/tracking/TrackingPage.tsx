import { format } from 'date-fns';
import { CalendarCheck, ChevronsDownUp, ChevronsUpDown } from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  PageHeader,
  PeriodStepper,
  Spinner,
} from '@/shared/components/ui';
import { MonthlyTrackingList, useTrackingPageLogic } from '@/features/tracking';

export function TrackingPage() {
  const { currentYear, goToPreviousYear, goToNextYear, isLoading, monthlyData, expansion } =
    useTrackingPageLogic();

  return (
    <Card>
      <PageHeader
        icon={CalendarCheck}
        title="Acompanhamento"
        description="Acompanhe o pagamento das contas mês a mês."
        actions={
          <>
            {expansion.canToggleAll ? (
              <Button type="button" variant="outline" onClick={expansion.toggleAll}>
                {expansion.allExpanded ? (
                  <ChevronsDownUp size={16} />
                ) : (
                  <ChevronsUpDown size={16} />
                )}
                {expansion.allExpanded ? 'Recolher todos' : 'Expandir todos'}
              </Button>
            ) : null}
            <PeriodStepper
              label={format(currentYear, 'yyyy')}
              prevLabel="Ano anterior"
              nextLabel="Próximo ano"
              onPrev={goToPreviousYear}
              onNext={goToNextYear}
            />
          </>
        }
      />

      <CardContent className="p-4">
        {isLoading ? (
          <div className="py-16">
            <Spinner />
          </div>
        ) : monthlyData.length === 0 ? (
          <p className="py-10 text-center text-small text-text-muted">
            Nenhum dado de acompanhamento disponível para este ano.
          </p>
        ) : (
          <MonthlyTrackingList months={monthlyData} expansion={expansion} />
        )}
      </CardContent>
    </Card>
  );
}
