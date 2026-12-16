import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Bell,
  CalendarHeart,
  ChevronRight,
  Globe,
  HelpCircle,
  KeyRound,
  Lock,
  LogOut,
  Palette,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useOnboarding } from '../../context/OnboardingContext';
import { getCycleaDict, LANGUAGE_CATALOG } from '../../design/i18n';
import { useTheme } from '../../context/ThemeContext';
import { CYCLEA_MOTION } from '../../design/tokens';
import {
  DEFAULT_MADOVA_PREFERENCES,
  DEFAULT_NOTIFICATION_SETTINGS,
} from '../../types/onboarding';
import { GlassButton } from '../../components/ui/GlassButton';
import { GlassCard } from '../../components/ui/GlassCard';
import { MadovaEmblem } from '../../components/ui/MadovaEmblem';
import { SettingsRow } from '../../components/settings/SettingsRow';
import { AppearanceSettingsScreen } from './settings/AppearanceSettingsScreen';
import { CycleSettingsScreen } from './settings/CycleSettingsScreen';
import { HelpSupportScreen } from './settings/HelpSupportScreen';
import { LanguageRegionScreen } from './settings/LanguageRegionScreen';
import { MadovaSettingsScreen } from './settings/MadovaSettingsScreen';
import { NotificationsSettingsScreen } from './settings/NotificationsSettingsScreen';
import { PrivacySettingsScreen } from './settings/PrivacySettingsScreen';
import { ProfileSettingsScreen } from './settings/ProfileSettingsScreen';
import { SecuritySettingsScreen } from './settings/SecuritySettingsScreen';

export type SettingsSection =
  | 'profile'
  | 'cycle'
  | 'notifications'
  | 'appearance'
  | 'madova'
  | 'privacy'
  | 'security'
  | 'language'
  | 'support';

const THEME_LABELS = {
  light: 'Clair perlé',
  dark: 'Sombre lavande',
  auto: 'Automatique',
} as const;

const MADOVA_STYLE_LABELS = {
  concise: 'Concis',
  balanced: 'Équilibré',
  detailed: 'Détaillé',
} as const;

export function ParametresTab() {
  const {
    user,
    language,
    localeSettings,
    logoutUser,
    requestedSettingsSection,
    clearRequestedSettingsSection,
  } = useOnboarding();
  const { mode } = useTheme();
  const [activeSection, setActiveSection] = useState<SettingsSection | null>(null);
  const dict = getCycleaDict(language);
  const sDict = dict.settings;

  useEffect(() => {
    if (requestedSettingsSection) {
      setActiveSection(requestedSettingsSection as SettingsSection);
      clearRequestedSettingsSection();
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [clearRequestedSettingsSection, requestedSettingsSection]);

  const selectSection = (next: SettingsSection | null) => {
    setActiveSection(next);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (activeSection === 'profile') {
    return <ProfileSettingsScreen onBack={() => selectSection(null)} />;
  }
  if (activeSection === 'cycle') {
    return <CycleSettingsScreen onBack={() => selectSection(null)} />;
  }
  if (activeSection === 'notifications') {
    return <NotificationsSettingsScreen onBack={() => selectSection(null)} />;
  }
  if (activeSection === 'appearance') {
    return <AppearanceSettingsScreen onBack={() => selectSection(null)} />;
  }
  if (activeSection === 'madova') {
    return <MadovaSettingsScreen onBack={() => selectSection(null)} />;
  }
  if (activeSection === 'privacy') {
    return (
      <PrivacySettingsScreen
        onBack={() => selectSection(null)}
        onOpenSecurity={() => selectSection('security')}
      />
    );
  }
  if (activeSection === 'security') {
    return <SecuritySettingsScreen onBack={() => selectSection(null)} />;
  }
  if (activeSection === 'language') {
    return <LanguageRegionScreen onBack={() => selectSection(null)} />;
  }
  if (activeSection === 'support') {
    return <HelpSupportScreen onBack={() => selectSection(null)} />;
  }

  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || 'Profil CYCLEA';
  const initial = (user?.firstName || 'C').charAt(0).toUpperCase();

  const cycleSummary = user?.cycleProfile
    ? user.cycleProfile.deferCycleLength || !user.cycleProfile.cycleLengthDays
      ? 'Durée variable'
      : `${user.cycleProfile.cycleLengthDays} j · ${user.cycleProfile.periodLengthDays ?? 5} j`
    : 'À configurer';

  const notifSettings = user?.notificationSettings || DEFAULT_NOTIFICATION_SETTINGS;
  const notifEnabled =
    notifSettings.notificationsEnabled ?? Boolean(user?.finalSetup?.notificationsEnabled);
  const notifSummary = notifEnabled
    ? `Activés · ${notifSettings.reminderTime || '09:00'}`
    : 'Désactivés';

  const madovaPrefs = {
    ...DEFAULT_MADOVA_PREFERENCES,
    ...(user?.madovaPreferences || {}),
  };
  const madovaSummary = MADOVA_STYLE_LABELS[madovaPrefs.responseStyle || 'balanced'];

  const localeSummary = `${LANGUAGE_CATALOG[localeSettings.language]?.nativeName || localeSettings.language.toUpperCase()} · ${localeSettings.timeFormat}`;

  const securitySummary = user?.finalSetup?.biometricLockEnabled
    ? 'Verrou actif'
    : 'Mot de passe & sessions';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={CYCLEA_MOTION.screenTransition}
      className="space-y-6"
    >
      {/* Profile Hero Control Card */}
      <GlassCard variant="frosted" className="p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
              {sDict.kicker}
            </p>
            <h1
              className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC]"
              style={{ textWrap: 'balance' }}
            >
              {sDict.title}
            </h1>
          </div>

          <GlassButton
            variant="ghost"
            onClick={logoutUser}
            icon={<LogOut className="h-4 w-4 opacity-100" />}
            className="self-start sm:self-auto"
          >
            {dict.common.logout}
          </GlassButton>
        </div>

        <button
          type="button"
          onClick={() => selectSection('profile')}
          className="w-full p-4 rounded-2xl border border-[#FFFFFF]/82 dark:border-[#F8F7FC]/20 bg-[#F8F7FC]/60 dark:bg-[#1B1E36]/62 hover:bg-[#F8F7FC]/80 dark:hover:bg-[#1B1E36]/80 transition-all flex items-center justify-between gap-4 text-left cursor-pointer active:scale-[0.99]"
        >
          <div className="flex items-center gap-4 min-w-0">
            <div className="h-16 w-16 rounded-2xl overflow-hidden border-2 border-[#FFFFFF] bg-gradient-to-br from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] flex items-center justify-center shrink-0 shadow-sm">
              {user?.avatarDataUrl ? (
                <img
                  src={user.avatarDataUrl}
                  alt={`Avatar de ${fullName}`}
                  className="h-full w-full object-cover opacity-100"
                />
              ) : (
                <span className="font-editorial text-2xl font-bold text-[#20212B]">
                  {initial}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC] truncate">
                {fullName}
              </h2>
              <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC] truncate">
                {user?.email || '—'}
              </p>
              <p className="mt-1 text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2] truncate">
                {sDict.profilePrompt}
              </p>
            </div>
          </div>

          <ChevronRight
            className="h-5 w-5 opacity-100 text-[#4C5066] dark:text-[#DCE2EC] shrink-0"
            aria-hidden="true"
          />
        </button>
      </GlassCard>

      {/* Group 1: Compte & cycle */}
      <GlassCard className="p-4 sm:p-5 space-y-2">
        <p className="px-3 pt-1 text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
          {sDict.groupAccount}
        </p>
        <div className="divide-y divide-[#FFFFFF]/65 dark:divide-[#F8F7FC]/14">
          <SettingsRow
            icon={<User className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />}
            tone="glacier"
            title={sDict.rows.profile.title}
            subtitle={sDict.rows.profile.subtitle}
            valueText={fullName}
            onClick={() => selectSection('profile')}
          />
          <SettingsRow
            icon={<CalendarHeart className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />}
            tone="rose"
            title={sDict.rows.cycle.title}
            subtitle={sDict.rows.cycle.subtitle}
            valueText={cycleSummary}
            onClick={() => selectSection('cycle')}
          />
          <SettingsRow
            icon={<Bell className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />}
            tone="lavender"
            title={sDict.rows.notifications.title}
            subtitle={sDict.rows.notifications.subtitle}
            valueText={notifSummary}
            onClick={() => selectSection('notifications')}
          />
        </div>
      </GlassCard>

      {/* Group 2: Expérience & intelligence */}
      <GlassCard className="p-4 sm:p-5 space-y-2">
        <p className="px-3 pt-1 text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
          {sDict.groupExperience}
        </p>
        <div className="divide-y divide-[#FFFFFF]/65 dark:divide-[#F8F7FC]/14">
          <SettingsRow
            icon={<Palette className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />}
            tone="glacier"
            title={sDict.rows.appearance.title}
            subtitle={sDict.rows.appearance.subtitle}
            valueText={THEME_LABELS[mode]}
            onClick={() => selectSection('appearance')}
          />
          <SettingsRow
            icon={<MadovaEmblem size={20} />}
            tone="lavender"
            title={sDict.rows.madova.title}
            subtitle={sDict.rows.madova.subtitle}
            valueText={madovaSummary}
            onClick={() => selectSection('madova')}
          />
          <SettingsRow
            icon={<Globe className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />}
            tone="glacier"
            title={sDict.rows.language.title}
            subtitle={sDict.rows.language.subtitle}
            valueText={localeSummary}
            onClick={() => selectSection('language')}
          />
        </div>
      </GlassCard>

      {/* Group 3: Confidentialité, sécurité & aide */}
      <GlassCard className="p-4 sm:p-5 space-y-2">
        <p className="px-3 pt-1 text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
          {sDict.groupPrivacy}
        </p>
        <div className="divide-y divide-[#FFFFFF]/65 dark:divide-[#F8F7FC]/14">
          <SettingsRow
            icon={<ShieldCheck className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />}
            tone="glacier"
            title={sDict.rows.privacy.title}
            subtitle={sDict.rows.privacy.subtitle}
            valueText="Mes données"
            onClick={() => selectSection('privacy')}
          />
          <SettingsRow
            icon={<KeyRound className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />}
            tone="rose"
            title={sDict.rows.security.title}
            subtitle={sDict.rows.security.subtitle}
            valueText={securitySummary}
            onClick={() => selectSection('security')}
          />
          <SettingsRow
            icon={<HelpCircle className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />}
            tone="lavender"
            title={sDict.rows.support.title}
            subtitle={sDict.rows.support.subtitle}
            valueText="Support"
            onClick={() => selectSection('support')}
          />
        </div>
      </GlassCard>

      {/* Footer Logout & Privacy Reminder */}
      <GlassCard variant="inset" className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Lock className="h-4.5 w-4.5 opacity-100 text-[#3B6488] dark:text-[#B9DDF2] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
            CYCLEA vous accompagne au quotidien sans diagnostic médical. Vos données restent sous votre contrôle à tout moment.
          </p>
        </div>

        <GlassButton
          variant="secondary"
          onClick={logoutUser}
          icon={<LogOut className="h-4 w-4 opacity-100" />}
          className="shrink-0"
        >
          Déconnexion
        </GlassButton>
      </GlassCard>
    </motion.div>
  );
}
