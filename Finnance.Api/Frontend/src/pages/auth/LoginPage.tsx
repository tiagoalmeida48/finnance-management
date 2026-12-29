import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Lock, LogIn, Mail } from 'lucide-react';
import { useAuth } from '@/features/auth';
import { Button, Input, Label } from '@/shared/components/ui';
import { AuthShell } from './AuthShell';

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Informe a senha.').max(128, 'Senha inválida.'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginPage() {
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      await login(data);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      title="Bem-vindo de volta"
      subtitle="Entre com suas credenciais para continuar."
      footer="O acesso é criado após a confirmação da assinatura."
      showLoginLink={false}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-[18px]">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            icon={Mail}
            autoComplete="email"
            placeholder="seu@email.com"
            {...register('email')}
          />
          {errors.email && <p className="mt-1 text-small text-expense">{errors.email.message}</p>}
        </div>

        <div className="mb-3">
          <Label htmlFor="password">Senha</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              icon={Lock}
              autoComplete="current-password"
              className="pr-10"
              placeholder="Sua senha"
              {...register('password')}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xs text-text-muted hover:text-text"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-small text-expense">{errors.password.message}</p>
          )}
        </div>

        <div className="mb-6 flex justify-end">
          <Link
            to="/forgot-password"
            className="rounded-xs text-small font-semibold text-primary-text hover:text-primary-hover"
          >
            Esqueci minha senha
          </Link>
        </div>

        <Button type="submit" size="lg" className="w-full" loading={isLoading}>
          Entrar
          <LogIn size={16} />
        </Button>
      </form>
    </AuthShell>
  );
}
