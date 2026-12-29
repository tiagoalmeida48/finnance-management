import { CreditCard, LogOut, RefreshCw, ShieldCheck, Sparkles, Wallet } from 'lucide-react';
import { useAuth } from '@/features/auth';
import { Brand, Button, IconTile } from '@/shared/components/ui';
import { SubscriptionStatusId } from '@/config/constants';
import type { SubscriptionStatus } from '../types/subscription.types';

interface PaywallScreenProps {
  status: SubscriptionStatus | null;
  isRechecking: boolean;
  onRecheck: () => void;
}

const highlights = [
  { icon: Wallet, text: 'Contas, cartões e faturas num só lugar' },
  { icon: Sparkles, text: 'Parcelas, recorrências e acompanhamento de metas' },
  { icon: ShieldCheck, text: 'Seus dados protegidos, cancele quando quiser' },
];

function headline(status: SubscriptionStatus | null) {
  if (status && !status.accountActive)
    return {
      title: 'Conta desativada',
      text: 'Sua conta foi desativada por um administrador. Fale com o suporte para reativá-la.',
      cta: '',
    };

  switch (status?.subscriptionStatus) {
    case SubscriptionStatusId.LATE:
      return {
        title: 'Pagamento em atraso',
        text: 'Identificamos uma pendência na sua assinatura. Regularize o pagamento para continuar usando o Finnance.',
        cta: 'Regularizar pagamento',
      };
    case SubscriptionStatusId.CANCELED:
      return {
        title: 'Assinatura encerrada',
        text: 'Sua assinatura foi cancelada e o período pago chegou ao fim. Reative para voltar a usar o Finnance.',
        cta: 'Reativar assinatura',
      };
    case SubscriptionStatusId.REFUNDED:
    case SubscriptionStatusId.CHARGEBACK:
      return {
        title: 'Assinatura encerrada',
        text: 'O pagamento desta assinatura foi estornado. Assine novamente para voltar a usar o Finnance.',
        cta: 'Assinar novamente',
      };
    default:
      return {
        title: 'Desbloqueie o Finnance completo',
        text: 'Sua conta está pronta, falta só a assinatura. Assine para acompanhar contas, cartões, receitas e metas sem limites.',
        cta: 'Assinar agora',
      };
  }
}

export function PaywallScreen({ status, isRechecking, onRecheck }: PaywallScreenProps) {
  const { user, logout } = useAuth();
  const content = headline(status);
  const checkoutUrl = status?.checkoutUrl ?? '';

  const openCheckout = () => {
    window.open(checkoutUrl, '_blank', 'noopener');
  };

  return (
    <div className="bg-canvas flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-[520px] rounded-lg border border-border bg-surface p-8 shadow-e1">
        <Brand />

        <h1 className="mt-8 text-balance text-h1 text-text">{content.title}</h1>
        <p className="mt-2 text-text-muted">{content.text}</p>

        <ul className="mt-6 space-y-3">
          {highlights.map((item) => (
            <li key={item.text} className="flex items-center gap-3 text-text-soft">
              <IconTile icon={item.icon} size="sm" />
              {item.text}
            </li>
          ))}
        </ul>

        <div className="mt-8 space-y-3">
          {content.cta && checkoutUrl && (
            <Button size="lg" className="w-full" onClick={openCheckout}>
              <CreditCard size={16} />
              {content.cta}
            </Button>
          )}
          {content.cta && !checkoutUrl && (
            <p className="rounded-md border border-border bg-surface-2 p-3 text-center text-sm text-text-muted">
              Link de assinatura indisponível no momento. Fale com o suporte.
            </p>
          )}

          <Button
            variant="secondary"
            size="lg"
            className="w-full"
            loading={isRechecking}
            onClick={onRecheck}
          >
            <RefreshCw size={16} />
            Já assinei, verificar novamente
          </Button>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5 text-small text-text-muted">
          <span className="truncate">{user?.email}</span>
          <button
            type="button"
            onClick={logout}
            className="flex shrink-0 items-center gap-1.5 hover:text-text"
          >
            <LogOut size={14} />
            Sair
          </button>
        </div>
      </div>
    </div>
  );
}
