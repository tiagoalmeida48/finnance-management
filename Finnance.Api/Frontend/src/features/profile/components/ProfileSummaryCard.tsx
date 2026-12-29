import { Badge, Card, CardContent } from '@/shared/components/ui';
import { getInitials } from '@/shared/utils';

interface ProfileSummaryCardProps {
  fullName: string;
  email: string;
  isAdmin: boolean;
}

export function ProfileSummaryCard({ fullName, email, isAdmin }: ProfileSummaryCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
        <span className="flex h-24 w-24 items-center justify-center rounded-full bg-primary font-display text-[32px] font-semibold text-on-primary">
          {getInitials(fullName)}
        </span>
        <div className="min-w-0 max-w-full">
          <h2 className="text-h2 text-text">{fullName}</h2>
          <p className="mt-1 break-words text-small text-text-muted">{email}</p>
        </div>
        <Badge variant={isAdmin ? 'transfer' : 'default'}>
          {isAdmin ? 'Administrador' : 'Usuário'}
        </Badge>
      </CardContent>
    </Card>
  );
}
