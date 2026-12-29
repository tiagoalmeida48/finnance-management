import { useState } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import { Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from '@/shared/components/ui';
import type { PasswordFormValues } from '../constants';

interface SecurityFormProps {
  form: UseFormReturn<PasswordFormValues>;
  saving: boolean;
  onSubmit: () => void;
}

export function SecurityForm({ form, saving, onSubmit }: SecurityFormProps) {
  const [show, setShow] = useState(false);
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Segurança</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <Label htmlFor="profile-current-password">Senha atual</Label>
            <Input
              id="profile-current-password"
              type={show ? 'text' : 'password'}
              autoComplete="current-password"
              icon={Lock}
              {...register('currentPassword')}
            />
            {errors.currentPassword && (
              <p className="mt-1 text-small text-expense">{errors.currentPassword.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="profile-password">Nova senha</Label>
            <div className="relative">
              <Input
                id="profile-password"
                type={show ? 'text' : 'password'}
                autoComplete="new-password"
                icon={Lock}
                className="pr-10"
                {...register('password')}
              />
              <button
                type="button"
                onClick={() => setShow((value) => !value)}
                aria-label={show ? 'Ocultar senha' : 'Mostrar senha'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text"
              >
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-small text-expense">{errors.password.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="profile-password-confirm">Confirmar nova senha</Label>
            <Input
              id="profile-password-confirm"
              type={show ? 'text' : 'password'}
              autoComplete="new-password"
              icon={Lock}
              {...register('confirmPassword')}
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-small text-expense">{errors.confirmPassword.message}</p>
            )}
          </div>

          <Button type="submit" loading={saving}>
            <ShieldCheck size={16} />
            Atualizar senha
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
