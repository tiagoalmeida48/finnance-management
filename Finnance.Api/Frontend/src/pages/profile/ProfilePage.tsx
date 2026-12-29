import { UserRound } from 'lucide-react';
import { PageHeader, Spinner } from '@/shared/components/ui';
import {
  MarketingPreferencesForm,
  PersonalInfoForm,
  ProfileSummaryCard,
  SecurityForm,
  useProfilePageLogic,
} from '@/features/profile';

export function ProfilePage() {
  const {
    fullName,
    email,
    isAdmin,
    isReady,
    personalForm,
    passwordForm,
    marketingForm,
    submitPersonal,
    submitPassword,
    submitMarketing,
    savingPersonal,
    savingPassword,
    savingMarketing,
  } = useProfilePageLogic();

  if (!isReady) {
    return (
      <div className="py-16">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        variant="plain"
        icon={UserRound}
        title="Meu perfil"
        description="Atualize seus dados pessoais, preferências de comunicação e senha."
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[320px_minmax(0,1fr)] 2xl:grid-cols-[320px_repeat(2,minmax(0,1fr))]">
        <div className="lg:row-span-2 2xl:row-span-1">
          <ProfileSummaryCard fullName={fullName} email={email} isAdmin={isAdmin} />
        </div>

        <div className="flex min-w-0 flex-col gap-4 *:last:grow">
          <PersonalInfoForm
            form={personalForm}
            email={email}
            saving={savingPersonal}
            onSubmit={submitPersonal}
          />
          <MarketingPreferencesForm
            form={marketingForm}
            saving={savingMarketing}
            onSubmit={submitMarketing}
          />
        </div>

        <SecurityForm form={passwordForm} saving={savingPassword} onSubmit={submitPassword} />
      </div>
    </div>
  );
}
