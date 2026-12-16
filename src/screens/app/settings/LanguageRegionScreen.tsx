import { useMemo, useState } from 'react';
import { Check, CheckCircle2, Globe } from 'lucide-react';
import { getCycleaDict, LANGUAGE_CATALOG } from '../../../design/i18n';
import {
  APP_LANGUAGES,
  type AppLanguage,
  type DateFormatOption,
  type LocaleSettingsInput,
  type TimeFormatOption,
} from '../../../shared/validation';
import { ApiError, cycleaApi } from '../../../services/api';
import { useOnboarding } from '../../../context/OnboardingContext';
import { useTheme } from '../../../context/ThemeContext';
import {
  DEFAULT_NOTIFICATION_SETTINGS,
  DEFAULT_PRIVACY_CONSENTS,
} from '../../../types/onboarding';
import { getIntlLocale } from '../../../utils/cycleMath';
import { GlassButton } from '../../../components/ui/GlassButton';
import { GlassCard } from '../../../components/ui/GlassCard';
import { SettingsSegmented } from '../../../components/settings/SettingsSegmented';
import { SettingsSubScreen } from '../../../components/settings/SettingsSubScreen';

interface LanguageRegionScreenProps {
  onBack: () => void;
}

export function LanguageRegionScreen({ onBack }: LanguageRegionScreenProps) {
  const { authToken, user, localeSettings, setLocaleSettings, syncUserSession } =
    useOnboarding();
  const { mode, textScale, reducedMotion, highContrast } = useTheme();

  const [state, setState] = useState<LocaleSettingsInput>(localeSettings);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const dict = getCycleaDict(state.language);
  const tLang = dict.settings.languageScreen;

  const previewText = useMemo(() => {
    const sample = new Date(2026, 11, 15, 19, 30);
    const pad = (n: number) => String(n).padStart(2, '0');
    const intlLocale = getIntlLocale(state.language);
    let dateStr = '';
    if (state.dateFormat === 'yyyy-mm-dd') {
      dateStr = `${sample.getFullYear()}-${pad(sample.getMonth() + 1)}-${pad(sample.getDate())}`;
    } else if (state.dateFormat === 'long') {
      dateStr = sample.toLocaleDateString(intlLocale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    } else {
      dateStr = `${pad(sample.getDate())}/${pad(sample.getMonth() + 1)}/${sample.getFullYear()}`;
    }

    const timeStr = sample.toLocaleTimeString(intlLocale, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: state.timeFormat === '12h',
    });

    return `${dateStr} · ${timeStr}`;
  }, [state]);

  const handleSave = async (nextState: LocaleSettingsInput = state) => {
    setState(nextState);
    setLocaleSettings(nextState);
    if (!authToken || !user) return;
    setSaving(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await cycleaApi.updateAppPreferences(authToken, {
        language: nextState.language,
        themeMode: mode,
        notificationsEnabled:
          user.notificationSettings?.notificationsEnabled ??
          user.finalSetup?.notificationsEnabled ??
          false,
        notificationPermission:
          user.notificationSettings?.notificationPermission ??
          user.finalSetup?.notificationPermission ??
          'default',
        reminderTime:
          user.notificationSettings?.reminderTime ??
          user.finalSetup?.reminderTime ??
          '09:00',
        biometricLockEnabled: user.finalSetup?.biometricLockEnabled ?? false,
        localDraftSyncEnabled:
          user.privacyConsents?.localDraftSyncEnabled ??
          user.finalSetup?.localDraftSyncEnabled ??
          true,
        notificationSettings: user.notificationSettings || DEFAULT_NOTIFICATION_SETTINGS,
        appearanceSettings: { themeMode: mode, textScale, reducedMotion, highContrast },
        localeSettings: nextState,
        privacyConsents: user.privacyConsents || DEFAULT_PRIVACY_CONSENTS,
      });
      syncUserSession(res.user);
      setSuccessMsg(getCycleaDict(nextState.language).settings.languageScreen.saveSuccess);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError
          ? err.message
          : getCycleaDict(nextState.language).settings.languageScreen.saveError
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <SettingsSubScreen
      kicker={tLang.kicker}
      title={tLang.title}
      subtitle={tLang.subtitle}
      icon={<Globe className="h-5 w-5 opacity-100" aria-hidden="true" />}
      tone="lavender"
      onBack={onBack}
      loading={saving}
      error={errorMsg}
      success={successMsg}
    >
      <GlassCard className="p-5 sm:p-8 space-y-6">
        {/* 6-Language Selector */}
        <div className="space-y-3 pb-5 border-b border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
          <div>
            <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              {tLang.sectionLanguageTitle}
            </p>
            <p className="text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC] mt-1">
              {tLang.sectionLanguageHint}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {APP_LANGUAGES.map((code: AppLanguage) => {
              const meta = LANGUAGE_CATALOG[code];
              const active = state.language === code;
              const coverageText =
                state.language === 'en' ? meta.coverageLabelEn : meta.coverageLabelFr;

              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleSave({ ...state, language: code })}
                  aria-pressed={active}
                  className={`min-h-[56px] w-full rounded-2xl px-4 py-3 border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-gradient-to-r from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] border-[#FFFFFF] text-[#20212B] shadow-sm'
                      : 'bg-[#F8F7FC]/55 dark:bg-[#1B1E36]/55 border-[#FFFFFF]/80 dark:border-[#F8F7FC]/18 text-[#20212B] dark:text-[#F8F7FC] hover:bg-[#F8F7FC]/80 dark:hover:bg-[#1B1E36]/80'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">
                      {meta.nativeName}
                      {meta.nativeName !== meta.frenchName ? ` · ${meta.frenchName}` : ''}
                    </p>
                    <p
                      className={`mt-0.5 text-[11.5px] truncate ${
                        active ? 'text-[#20212B]/80' : 'text-[#4C5066] dark:text-[#DCE2EC]'
                      }`}
                    >
                      {coverageText}
                    </p>
                  </div>

                  {active && (
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#20212B]">
                      <Check className="h-4 w-4 opacity-100" aria-hidden="true" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {LANGUAGE_CATALOG[state.language].coverage === 'essential' && (
            <p className="text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC] pt-1">
              {tLang.coverageDisclaimer}
            </p>
          )}
        </div>

        {/* Date Format */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14">
          <div>
            <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              {tLang.dateFormatTitle}
            </p>
            <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
              {tLang.dateFormatHint}
            </p>
          </div>
          <SettingsSegmented<DateFormatOption>
            ariaLabel={tLang.dateFormatTitle}
            value={state.dateFormat}
            onChange={(dateFormat) => handleSave({ ...state, dateFormat })}
            options={[
              { value: 'dd/mm/yyyy', label: '15/12/2026' },
              { value: 'yyyy-mm-dd', label: '2026-12-15' },
              { value: 'long', label: '15 déc. 2026' },
            ]}
          />
        </div>

        {/* Time Format */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              {tLang.timeFormatTitle}
            </p>
            <p className="text-xs text-[#4C5066] dark:text-[#DCE2EC]">
              {tLang.timeFormatHint}
            </p>
          </div>
          <SettingsSegmented<TimeFormatOption>
            ariaLabel={tLang.timeFormatTitle}
            value={state.timeFormat}
            onChange={(timeFormat) => handleSave({ ...state, timeFormat })}
            options={[
              { value: '24h', label: '24 heures' },
              { value: '12h', label: '12 heures' },
            ]}
          />
        </div>

        <GlassCard variant="inset" className="p-4 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold text-[#4C5066] dark:text-[#DCE2EC]">
            {tLang.livePreviewLabel}
          </span>
          <span className="text-sm font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
            {previewText}
          </span>
        </GlassCard>

        <div className="flex justify-end">
          <GlassButton
            type="button"
            loading={saving}
            onClick={() => handleSave(state)}
            icon={<CheckCircle2 className="h-4 w-4" />}
          >
            {tLang.saveCta}
          </GlassButton>
        </div>
      </GlassCard>
    </SettingsSubScreen>
  );
}
