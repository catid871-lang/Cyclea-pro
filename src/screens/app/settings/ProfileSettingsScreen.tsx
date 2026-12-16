import { useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Calendar, Camera, CheckCircle2, Mail, Trash2, User } from 'lucide-react';
import {
  accountProfileUpdateSchema,
  type AccountProfileUpdateInput,
} from '../../../shared/validation';
import { ApiError, cycleaApi } from '../../../services/api';
import { useOnboarding } from '../../../context/OnboardingContext';
import { GlassButton } from '../../../components/ui/GlassButton';
import { GlassCard } from '../../../components/ui/GlassCard';
import { GlassInput } from '../../../components/ui/GlassInput';
import { SettingsSubScreen } from '../../../components/settings/SettingsSubScreen';

interface ProfileSettingsScreenProps {
  onBack: () => void;
}

async function compressImageToAvatarDataUrl(file: File): Promise<string> {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
    throw new Error('Utilisez une image PNG, JPEG ou WebP.');
  }
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Impossible de lire ce fichier image.'));
      el.src = objectUrl;
    });
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Traitement image indisponible.');

    const minSide = Math.min(img.width, img.height);
    const sx = (img.width - minSide) / 2;
    const sy = (img.height - minSide) / 2;
    ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.84);
    if (dataUrl.length > 240000) {
      throw new Error('Image trop lourde après compression. Choisissez un autre fichier.');
    }
    return dataUrl;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function ProfileSettingsScreen({ onBack }: ProfileSettingsScreenProps) {
  const { authToken, user, syncUserSession } = useOnboarding();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [processingPhoto, setProcessingPhoto] = useState(false);

  const form = useForm<AccountProfileUpdateInput>({
    resolver: zodResolver(accountProfileUpdateSchema),
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      birthDate: user?.birthDate || '',
      avatarDataUrl: user?.avatarDataUrl ?? null,
      email: user?.email || '',
    },
  });

  const avatarDataUrl = form.watch('avatarDataUrl');
  const firstNameValue = form.watch('firstName') || user?.firstName || 'C';
  const todayIso = new Date().toISOString().split('T')[0];

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    setSuccessMsg('');
    setProcessingPhoto(true);
    try {
      const dataUrl = await compressImageToAvatarDataUrl(file);
      form.setValue('avatarDataUrl', dataUrl, { shouldDirty: true });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erreur de lecture de la photo.');
    } finally {
      setProcessingPhoto(false);
      e.target.value = '';
    }
  };

  const onSubmit = async (values: AccountProfileUpdateInput) => {
    if (!authToken) return;
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await cycleaApi.updateAccountProfile(authToken, {
        firstName: values.firstName,
        lastName: values.lastName || '',
        birthDate: values.birthDate || '',
        avatarDataUrl: values.avatarDataUrl ?? null,
        email: values.email,
      });
      syncUserSession(res.user, res.token);
      setSuccessMsg('Votre profil a bien été enregistré sur votre compte.');
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Impossible de mettre à jour votre profil.'
      );
    }
  };

  return (
    <SettingsSubScreen
      kicker="Paramètres · Identité"
      title="Mon profil"
      subtitle="Gérez votre photo, votre identité, votre date de naissance facultative et votre adresse e-mail."
      icon={<User className="h-5 w-5 opacity-100" aria-hidden="true" />}
      tone="glacier"
      onBack={onBack}
      loading={form.formState.isSubmitting || processingPhoto}
      error={errorMsg}
      success={successMsg}
    >
      <GlassCard className="p-6 sm:p-8">
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
          {/* Photo Picker */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl overflow-hidden bg-gradient-to-br from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] border-2 border-[#FFFFFF] shadow-sm">
              {avatarDataUrl ? (
                <img
                  src={avatarDataUrl}
                  alt={`Portrait de ${firstNameValue}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="font-editorial text-4xl font-bold text-[#20212B]">
                  {firstNameValue.slice(0, 1).toUpperCase()}
                </span>
              )}
            </div>

            <div className="space-y-2.5">
              <div>
                <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  Photo de profil
                </p>
                <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                  PNG, JPEG ou WebP — optimisée localement avant l’enregistrement.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handlePhotoSelect}
                  className="hidden"
                />
                <GlassButton
                  type="button"
                  variant="secondary"
                  loading={processingPhoto}
                  onClick={() => fileInputRef.current?.click()}
                  icon={<Camera className="h-4 w-4" />}
                  className="min-h-[42px] px-4 text-xs"
                >
                  {avatarDataUrl ? 'Changer la photo' : 'Ajouter une photo'}
                </GlassButton>
                {avatarDataUrl && (
                  <GlassButton
                    type="button"
                    variant="ghost"
                    onClick={() => form.setValue('avatarDataUrl', null, { shouldDirty: true })}
                    icon={<Trash2 className="h-4 w-4" />}
                    className="min-h-[42px] px-3 text-xs"
                  >
                    Retirer
                  </GlassButton>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <GlassInput
              label="Prénom"
              leftIcon={<User className="h-4 w-4" />}
              error={form.formState.errors.firstName?.message}
              {...form.register('firstName')}
            />
            <GlassInput
              label="Nom (facultatif)"
              placeholder="Ex. Moreau"
              error={form.formState.errors.lastName?.message}
              {...form.register('lastName')}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <GlassInput
              label="Adresse e-mail"
              type="email"
              leftIcon={<Mail className="h-4 w-4" />}
              error={form.formState.errors.email?.message}
              {...form.register('email')}
            />

            <Controller
              name="birthDate"
              control={form.control}
              render={({ field }) => (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="profile-birthdate"
                      className="text-[13px] font-semibold text-[#20212B] dark:text-[#F8F7FC]"
                    >
                      Date de naissance (facultative)
                    </label>
                    {field.value && (
                      <button
                        type="button"
                        onClick={() => field.onChange('')}
                        className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2] hover:underline cursor-pointer"
                      >
                        Effacer
                      </button>
                    )}
                  </div>
                  <div className="relative flex items-center">
                    <Calendar
                      className="pointer-events-none absolute left-3.5 h-4 w-4 opacity-100 text-[#20212B] dark:text-[#B9DDF2]"
                      aria-hidden="true"
                    />
                    <input
                      id="profile-birthdate"
                      type="date"
                      max={todayIso}
                      value={field.value || ''}
                      onChange={(e) => field.onChange(e.target.value)}
                      className="w-full min-h-[48px] rounded-2xl border border-[#FFFFFF]/88 dark:border-[#F8F7FC]/24 bg-[#F8F7FC]/72 dark:bg-[#111322]/48 pl-10 pr-3.5 text-sm text-[#20212B] dark:text-[#F8F7FC] focus:outline-none focus:ring-2 focus:ring-[#83B9E0]/75"
                    />
                  </div>
                  {form.formState.errors.birthDate && (
                    <p role="alert" className="text-xs font-semibold text-[#6B3354] dark:text-[#F2C6DE]">
                      {form.formState.errors.birthDate.message}
                    </p>
                  )}
                </div>
              )}
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
            <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
              Membre depuis le{' '}
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString('fr-FR')
                : '—'}
            </p>
            <GlassButton
              type="submit"
              loading={form.formState.isSubmitting}
              icon={<CheckCircle2 className="h-4 w-4" />}
            >
              Enregistrer mon profil
            </GlassButton>
          </div>
        </form>
      </GlassCard>
    </SettingsSubScreen>
  );
}
