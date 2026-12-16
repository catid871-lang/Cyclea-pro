export const CYCLEA_PALETTE = {
  glacierBlue: '#B9DDF2',
  skyBlue: '#83B9E0',
  lavender: '#D9C9F0',
  powderRose: '#F2C6DE',
  brightRose: '#EBA8D1',
  pearlWhite: '#F8F7FC',
  mistGray: '#DCE2EC',
  deepInk: '#20212B',
  mutedInk: '#4C5066',
  nightCanvas: '#111322',
  deepLavenderNight: '#1B1E36',
  plumNotice: '#6B3354',
  white: '#FFFFFF',
} as const;

export type ThemeMode = 'light' | 'dark' | 'auto';

export const CYCLEA_TYPOGRAPHY = {
  editorialFamily: '"Cormorant Garamond", Georgia, serif',
  secondaryFamily: '"Playfair Display", Georgia, serif',
  uiFamily: '"Manrope", system-ui, -apple-system, sans-serif',
  scale: {
    editorialHero: 'text-4xl sm:text-[2.65rem] leading-[1.06] font-semibold tracking-tight',
    editorialDisplay: 'text-3xl sm:text-4xl leading-[1.1] font-semibold tracking-tight',
    secondaryHeading: 'text-xl sm:text-2xl leading-[1.22] font-semibold tracking-tight',
    cardSubheading: 'text-base sm:text-lg leading-[1.3] font-semibold',
    body: 'text-[15px] leading-[1.6] font-normal',
    medicalHint: 'text-[13.5px] leading-[1.55] font-medium',
    caption: 'text-xs leading-[1.45] font-medium',
  },
} as const;

export const CYCLEA_SURFACES = {
  frostedCard: 'cyclea-frost-card rounded-3xl',
  frostedInset: 'cyclea-frost-inset rounded-2xl',
  smokedCard: 'cyclea-smoked-card rounded-3xl',
} as const;

export const CYCLEA_SPACING = {
  cardPadding: 'p-6 sm:p-8',
  sectionGap: 'space-y-5',
  controlRadius: 'rounded-2xl',
} as const;

export const CYCLEA_MOTION = {
  easeOutExpo: [0.16, 1, 0.3, 1] as const,
  fastMs: 180,
  screenTransition: {
    duration: 0.28,
    ease: [0.16, 1, 0.3, 1] as const,
  },
} as const;

export const CYCLEA_STORAGE_KEYS = {
  themeMode: 'cyclea_theme_mode',
  onboardingDraft: 'cyclea_onboarding_draft_v1',
  localPrivacyLock: 'cyclea_local_privacy_v1',
  language: 'cyclea_language_v1',
  appearance: 'cyclea_appearance_v1',
  locale: 'cyclea_locale_v1',
  notifications: 'cyclea_notifications_v1',
} as const;
