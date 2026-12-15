import type { CycleProfileInput, FinalSetupInput } from '../shared/validation';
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

export interface PublicUserProfile {
  id: string;
  firstName: string;
  email: string;
  acceptedPrivacyAt: string;
  createdAt: string;
  onboardingCompleted: boolean;
  cycleProfile: CycleProfileInput | null;
  finalSetup: FinalSetupInput | null;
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
