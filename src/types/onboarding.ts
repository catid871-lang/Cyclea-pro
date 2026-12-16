import type {
  AppearanceSettingsInput,
  AppLanguage,
  CycleProfileInput,
  CycleTrackingPreferencesInput,
  DailyLogInput,
  FinalSetupInput,
  LocaleSettingsInput,
  MadovaPreferencesInput,
  NotificationsSettingsInput,
  PrivacyConsentsInput,
} from '../shared/validation';
import type { ThemeMode } from '../design/tokens';

export type OnboardingScreenId =
  | 'splash'
  | 'welcome'
  | 'features'
  | 'signup'
  | 'login'
  | 'forgot_password'
  | 'personalization'
  | 'final_setup'
  | 'completed';

export interface AccountSessionRecord {
  id: string;
  deviceLabel: string;
  createdAt: string;
  lastActiveAt: string;
  isCurrent?: boolean;
}

export interface PublicUserProfile {
  id: string;
  firstName: string;
  lastName?: string;
  birthDate?: string;
  avatarDataUrl?: string | null;
  email: string;
  acceptedPrivacyAt: string;
  createdAt: string;
  onboardingCompleted: boolean;
  language?: AppLanguage;
  cycleProfile: CycleProfileInput | null;
  finalSetup: FinalSetupInput | null;
  madovaPreferences?: MadovaPreferencesInput;
  notificationSettings?: NotificationsSettingsInput;
  appearanceSettings?: AppearanceSettingsInput;
  localeSettings?: LocaleSettingsInput;
  privacyConsents?: PrivacyConsentsInput;
}

export interface OnboardingDraft {
  currentScreen: OnboardingScreenId;
  featureSlide: number;
  firstName: string;
  email: string;
  cycleProfile: CycleProfileInput;
  finalSetup: FinalSetupInput;
  themeMode: ThemeMode;
  updatedAt: string;
}

export const DEFAULT_CYCLE_TRACKING_PREFERENCES: CycleTrackingPreferencesInput = {
  showOvulationWindow: true,
  showFertileWindow: true,
  showCycleDayNumbers: true,
  highlightFlowDays: true,
};

export const DEFAULT_CYCLE_PROFILE: CycleProfileInput = {
  goal: 'track_periods',
  deferLastPeriodDate: false,
  lastPeriodDate: '',
  deferCycleLength: false,
  cycleLengthDays: 28,
  deferPeriodLength: false,
  periodLengthDays: 5,
  regularity: 'unknown',
  deferredAll: false,
  trackingPreferences: DEFAULT_CYCLE_TRACKING_PREFERENCES,
};

export const DEFAULT_FINAL_SETUP: FinalSetupInput = {
  themeMode: 'auto',
  notificationsEnabled: false,
  notificationPermission: 'default',
  reminderTime: '09:00',
  biometricLockEnabled: false,
  biometricAvailable: false,
  localDraftSyncEnabled: true,
  healthDataConsentConfirmed: false,
};

export const DEFAULT_MADOVA_PREFERENCES: MadovaPreferencesInput = {
  shareCycleProfile: true,
  shareDailyLogs: true,
  sharePersonalNotes: false,
  saveHistory: true,
  memoryEnabled: true,
  responseStyle: 'balanced',
  preferredTone: 'warm',
  customFocus: '',
};

export const DEFAULT_NOTIFICATION_SETTINGS: NotificationsSettingsInput = {
  notificationsEnabled: false,
  notificationPermission: 'default',
  reminderTime: '09:00',
  periodReminder: true,
  periodReminderDaysBefore: 2,
  dailyTrackingReminder: true,
  madovaReminder: false,
  lessonReminder: false,
};

export const DEFAULT_APPEARANCE_SETTINGS: AppearanceSettingsInput = {
  themeMode: 'auto',
  textScale: 'normal',
  reducedMotion: false,
  highContrast: false,
};

export const DEFAULT_LOCALE_SETTINGS: LocaleSettingsInput = {
  language: 'fr',
  dateFormat: 'dd/mm/yyyy',
  timeFormat: '24h',
};

export const DEFAULT_PRIVACY_CONSENTS: PrivacyConsentsInput = {
  localDraftSyncEnabled: true,
  productImprovementOptIn: false,
};

export type DailyLogRecord = DailyLogInput & {
  updatedAt: string;
};
