import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { KeyRound } from 'lucide-react';
import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
} from '@/shared/components/ui';
import type { ManagedUser } from '../types/users.types';

const passwordSchema = z.object({
  password: z
    .string()
    .min(12, 'A senha deve ter ao menos 12 caracteres.')
    .max(128, 'A senha deve ter no máximo 128 caracteres.'),
});

export type UserPasswordValues = z.infer<typeof passwordSchema>;

interface UserPasswordModalProps {
  user: ManagedUser | null;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: UserPasswordValues) => void;
  submitting?: boolean;
}

export function UserPasswordModal({
  user,
  onOpenChange,
  onSubmit,
  submitting,
}: UserPasswordModalProps) {
  const open = Boolean(user);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserPasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: '' },
  });

  useEffect(() => {
    if (open) reset({ password: '' });
  }, [open, reset]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader icon={KeyRound}>
          <DialogTitle>Redefinir senha</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="user-new-password">Nova senha</Label>
            <Input
              id="user-new-password"
              type="password"
              className="w-full"
              {...register('password')}
            />
            {errors.password && (
              <p className="mt-1 text-small text-expense">{errors.password.message}</p>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" loading={submitting}>
              Salvar
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
