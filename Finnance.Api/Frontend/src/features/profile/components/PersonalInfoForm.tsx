import type { UseFormReturn } from 'react-hook-form';
import { Mail, Save, User as UserIcon } from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from '@/shared/components/ui';
import type { PersonalInfoFormValues } from '../constants';

interface PersonalInfoFormProps {
  form: UseFormReturn<PersonalInfoFormValues>;
  email: string;
  saving: boolean;
  onSubmit: () => void;
}

export function PersonalInfoForm({ form, email, saving, onSubmit }: PersonalInfoFormProps) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Dados da conta</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <Label htmlFor="profile-fullname">Nome completo</Label>
            <Input
              id="profile-fullname"
              icon={UserIcon}
              placeholder="Seu nome"
              {...register('fullName')}
            />
            {errors.fullName && (
              <p className="mt-1 text-small text-expense">{errors.fullName.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="profile-email">E-mail</Label>
            <Input id="profile-email" icon={Mail} disabled value={email} />
          </div>

          <Button type="submit" loading={saving}>
            <Save size={16} />
            Salvar alterações
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
