import type { UseFormReturn } from 'react-hook-form';
import { Phone, Save } from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  Label,
} from '@/shared/components/ui';
import type { MarketingPreferencesFormValues } from '../constants';

interface MarketingPreferencesFormProps {
  form: UseFormReturn<MarketingPreferencesFormValues>;
  saving: boolean;
  onSubmit: () => void;
}

export function MarketingPreferencesForm({
  form,
  saving,
  onSubmit,
}: MarketingPreferencesFormProps) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Comunicações</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <Label htmlFor="profile-phone">Telefone</Label>
            <Input
              id="profile-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              icon={Phone}
              placeholder="(11) 99999-9999"
              {...register('phone')}
            />
            {errors.phone && <p className="mt-1 text-small text-expense">{errors.phone.message}</p>}
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-md border border-border bg-surface-2 p-3">
            <Checkbox className="mt-0.5" {...register('marketingConsent')} />
            <span className="text-sm leading-relaxed text-text-muted">
              Aceito receber ofertas, novidades e recomendações pelo WhatsApp. Posso retirar esta
              autorização a qualquer momento.
            </span>
          </label>

          <Button type="submit" loading={saving}>
            <Save size={16} />
            Salvar preferências
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
