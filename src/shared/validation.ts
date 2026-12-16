import { z } from 'zod';

export const THEME_MODES = ['light', 'dark', 'auto'] as const;
export const CYCLE_GOALS = ['track_periods', 'understand_cycle', 'symptoms_wellbeing', 'fertility_awareness', 'later'] as const;
export const REGULARITY_OPTIONS = ['regular', 'irregular', 'unknown'] as const;
export const DAILY_FLOW_LEVELS = ['none', 'light', 'medium', 'heavy'] as const;
export const MOOD_OPTIONS = ['calm', 'happy', 'sensitive', 'tired', 'stressed'] as const;
export const SYMPTOM_OPTIONS = [
  'cramps',
  'headache',
  'bloating',
  'backache',
  'tender_breasts',
  'acne',
  'nausea',
  'cravings',
] as const;
export const APP_LANGUAGES = ['fr', 'ln', 'en', 'sw', 'kg', 'lua'] as const;
export const SUPPORT_CATEGORIES = ['cycle', 'privacy', 'account', 'bug'] as const;

export const registerSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(2, 'Le prénom doit contenir au moins 2 caractères.')
      .max(50, 'Le prénom ne peut pas dépasser 50 caractères.'),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email('Veuillez saisir une adresse e-mail valide.')
      .max(120, 'Adresse e-mail trop longue.'),
    password: z
      .string()
      .min(8, 'Le mot de passe doit contenir au moins 8 caractères.')
      .max(72, 'Le mot de passe est trop long.')
      .regex(/[A-Z]/, 'Incluez au moins une lettre majuscule.')
      .regex(/[a-z]/, 'Incluez au moins une lettre minuscule.')
      .regex(/[0-9]/, 'Incluez au moins un chiffre.'),
    confirmPassword: z.string(),
    acceptedPrivacy: z.boolean().refine((val) => val === true, {
      message: 'Votre consentement explicite est requis pour protéger vos données de santé.',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Les mots de passe ne correspondent pas.',
  });

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Veuillez saisir une adresse e-mail valide.')
    .max(120),
  password: z
    .string()
    .min(1, 'Veuillez saisir votre mot de passe.')
    .max(72),
});

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Veuillez saisir une adresse e-mail valide.')
    .max(120),
});

export const resetPasswordSchema = z
  .object({
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email('Adresse e-mail invalide.')
      .max(120),
    code: z
      .string()
      .trim()
      .min(6, 'Le code de vérification doit contenir 6 caractères.')
      .max(12, 'Code de vérification invalide.'),
    newPassword: z
      .string()
      .min(8, 'Le nouveau mot de passe doit contenir au moins 8 caractères.')
      .max(72)
      .regex(/[A-Z]/, 'Incluez au moins une lettre majuscule.')
      .regex(/[a-z]/, 'Incluez au moins une lettre minuscule.')
      .regex(/[0-9]/, 'Incluez au moins un chiffre.'),
    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    path: ['confirmNewPassword'],
    message: 'Les mots de passe ne correspondent pas.',
  });

export const TEXT_SCALES = ['normal', 'large', 'xlarge'] as const;
export const DATE_FORMATS = ['dd/mm/yyyy', 'yyyy-mm-dd', 'long'] as const;
export const TIME_FORMATS = ['24h', '12h'] as const;
export const MADOVA_RESPONSE_STYLES = ['concise', 'balanced', 'detailed'] as const;
export const MADOVA_TONES = ['gentle', 'warm', 'direct'] as const;
export const MADOVA_MEMORY_CATEGORIES = [
  'preference',
  'communication',
  'personal_context',
  'wellbeing_goal',
] as const;

export const cycleTrackingPreferencesSchema = z.object({
  showOvulationWindow: z.boolean(),
  showFertileWindow: z.boolean(),
  showCycleDayNumbers: z.boolean(),
  highlightFlowDays: z.boolean(),
});

export const cycleProfileSchema = z.object({
  goal: z.enum(CYCLE_GOALS),
  deferLastPeriodDate: z.boolean(),
  lastPeriodDate: z
    .string()
    .trim()
    .refine(
      (val) => {
        if (!val) return true;
        const parsed = Date.parse(val);
        if (Number.isNaN(parsed)) return false;
        const date = new Date(parsed);
        const now = new Date();
        const oneYearAgo = new Date();
        oneYearAgo.setFullYear(now.getFullYear() - 1);
        return date <= now && date >= oneYearAgo;
      },
      { message: 'Choisissez une date valide au cours des 12 derniers mois.' }
    ),
  deferCycleLength: z.boolean(),
  cycleLengthDays: z.number().int().min(21).max(45).nullable(),
  deferPeriodLength: z.boolean(),
  periodLengthDays: z.number().int().min(2).max(10).nullable(),
  regularity: z.enum(REGULARITY_OPTIONS),
  deferredAll: z.boolean(),
  trackingPreferences: cycleTrackingPreferencesSchema.optional(),
});

export const finalSetupSchema = z.object({
  themeMode: z.enum(THEME_MODES),
  notificationsEnabled: z.boolean(),
  notificationPermission: z.enum(['default', 'granted', 'denied', 'unsupported']),
  reminderTime: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Format horaire invalide (HH:MM).'),
  biometricLockEnabled: z.boolean(),
  biometricAvailable: z.boolean(),
  localDraftSyncEnabled: z.boolean(),
  healthDataConsentConfirmed: z.boolean().refine((val) => val === true, {
    message: 'Veuillez confirmer la prise en compte de vos préférences de confidentialité.',
  }),
});

export const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const dailyLogSchema = z.object({
  date: z.string().regex(isoDateRegex, 'Date invalide (AAAA-MM-JJ).'),
  flow: z.enum(DAILY_FLOW_LEVELS),
  symptoms: z.array(z.enum(SYMPTOM_OPTIONS)).max(8),
  mood: z.enum(MOOD_OPTIONS),
  energy: z.number().int().min(1).max(5).nullable(),
  sleepQuality: z.number().int().min(1).max(5),
  sleepHours: z.number().min(0).max(16),
  painLevel: z.number().int().min(0).max(5),
  notes: z.string().trim().max(500, 'Les notes ne peuvent pas dépasser 500 caractères.'),
});

export const cycleHistoryEntrySchema = z
  .object({
    startDate: z.string().regex(isoDateRegex, 'Choisissez une date de début valide.'),
    endDate: z
      .string()
      .regex(isoDateRegex, 'Choisissez une date de fin valide.')
      .optional()
      .or(z.literal('')),
    periodLengthDays: z.number().int().min(1).max(14).optional(),
  })
  .refine(
    (d) => {
      if (!d.endDate) return true;
      return d.endDate >= d.startDate;
    },
    {
      path: ['endDate'],
      message: 'La date de fin doit être le même jour ou après la date de début.',
    }
  );

export const madovaPreferencesSchema = z.object({
  shareCycleProfile: z.boolean(),
  shareDailyLogs: z.boolean(),
  sharePersonalNotes: z.boolean(),
  saveHistory: z.boolean(),
  memoryEnabled: z.boolean().optional(),
  responseStyle: z.enum(MADOVA_RESPONSE_STYLES).optional(),
  preferredTone: z.enum(MADOVA_TONES).optional(),
  customFocus: z.string().trim().max(140, 'Maximum 140 caractères.').optional(),
});

export const madovaChatSchema = z.object({
  threadId: z.string().trim().max(80).optional(),
  message: z
    .string()
    .trim()
    .min(1, 'Écrivez une question ou un ressenti pour échanger avec Madova.')
    .max(1200, 'Votre message ne peut pas dépasser 1200 caractères.'),
  regenerate: z.boolean().optional(),
});

export const madovaThreadUpdateSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, 'Le titre ne peut pas être vide.')
      .max(80, 'Le titre ne peut pas dépasser 80 caractères.')
      .optional(),
    archived: z.boolean().optional(),
  })
  .refine((d) => d.title !== undefined || d.archived !== undefined, {
    message: 'Aucune modification spécifiée.',
  });

export const madovaFeedbackSchema = z.object({
  feedback: z.enum(['up', 'down']).nullable(),
});

export const madovaMemoryCreateSchema = z.object({
  category: z.enum(MADOVA_MEMORY_CATEGORIES),
  label: z
    .string()
    .trim()
    .min(2, 'Précisez un libellé d’au moins 2 caractères.')
    .max(60, 'Le libellé ne peut pas dépasser 60 caractères.'),
  value: z
    .string()
    .trim()
    .min(2, 'Précisez une information d’au moins 2 caractères.')
    .max(240, 'L’information ne peut pas dépasser 240 caractères.'),
});

export const madovaMemoryUpdateSchema = z
  .object({
    category: z.enum(MADOVA_MEMORY_CATEGORIES).optional(),
    label: z
      .string()
      .trim()
      .min(2, 'Précisez un libellé d’au moins 2 caractères.')
      .max(60, 'Le libellé ne peut pas dépasser 60 caractères.')
      .optional(),
    value: z
      .string()
      .trim()
      .min(2, 'Précisez une information d’au moins 2 caractères.')
      .max(240, 'L’information ne peut pas dépasser 240 caractères.')
      .optional(),
  })
  .refine((d) => d.category !== undefined || d.label !== undefined || d.value !== undefined, {
    message: 'Aucune modification spécifiée.',
  });

export const lessonProgressSchema = z.object({
  lessonId: z.string().trim().min(1).max(120),
  favorite: z.boolean().optional(),
  completed: z.boolean().optional(),
  lastOpened: z.boolean().optional(),
  watchedSeconds: z.number().int().min(0).max(3600).optional(),
  progressPercent: z.number().int().min(0).max(100).optional(),
});

export const LESSON_EDITORIAL_STATUSES = [
  'draft',
  'in_review',
  'approved',
  'published',
  'archived',
] as const;

export const LESSON_SOURCE_TYPES = [
  'who',
  'nhs',
  'acog',
  'cdc',
  'owh',
  'medlineplus',
  'pubmed',
  'guideline',
] as const;

export const adminLessonSourceSchema = z.object({
  sourceTitle: z.string().trim().min(3, 'Titre de source requis.').max(220),
  organization: z.string().trim().min(2, 'Organisme requis.').max(140),
  author: z.string().trim().max(140).optional().default(''),
  publicationDate: z.string().trim().max(40).optional().default(''),
  sourceUrl: z
    .string()
    .trim()
    .url('URL invalide.')
    .refine((u) => u.startsWith('https://'), {
      message: 'Seuls les liens HTTPS vérifiés sont autorisés.',
    }),
  sourceType: z.enum(LESSON_SOURCE_TYPES).default('guideline'),
  accessedAt: z.string().regex(isoDateRegex, 'Date de consultation invalide (AAAA-MM-JJ).'),
  verificationStatus: z.enum(['pending', 'verified', 'broken', 'replaced']).default('verified'),
});

export const adminLessonUpsertSchema = z.object({
  slug: z.string().trim().min(3).max(120).regex(/^[a-z0-9-]+$/).optional(),
  categoryId: z.string().trim().min(1, 'Catégorie requise.').max(80),
  title: z.string().trim().min(4, 'Titre requis.').max(140),
  shortDescription: z.string().trim().min(10, 'Description courte requise.').max(260),
  introduction: z.string().trim().min(20, 'Introduction requise.').max(1800),
  sections: z
    .array(
      z.object({
        heading: z.string().trim().min(2).max(140),
        body: z.string().trim().min(20).max(3000),
      })
    )
    .min(2, 'Ajoutez au moins 2 sections explicatives.')
    .max(10),
  scientificNotes: z.string().trim().min(10).max(1200),
  keyTakeaways: z.array(z.string().trim().min(4).max(240)).min(2).max(6),
  whenToConsult: z.string().trim().max(800).nullable().optional(),
  readingMinutes: z.number().int().min(1).max(30),
  audioUrl: z.string().url().refine((u) => u.startsWith('https://')).nullable().optional(),
  videoUrl: z.string().url().refine((u) => u.startsWith('https://')).nullable().optional(),
  transcript: z.string().trim().max(10000).nullable().optional(),
  mediaDurationSec: z.number().int().min(1).max(7200).nullable().optional(),
});

export const adminLessonStatusSchema = z.object({
  editorialStatus: z.enum(LESSON_EDITORIAL_STATUSES),
  notes: z.string().trim().max(500).optional().default(''),
});

const safeAvatarDataUrlRegex = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;

export const accountProfileUpdateSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, 'Le prénom doit contenir au moins 2 caractères.')
    .max(50, 'Le prénom ne peut pas dépasser 50 caractères.'),
  lastName: z
    .string()
    .trim()
    .max(60, 'Le nom ne peut pas dépasser 60 caractères.')
    .optional(),
  birthDate: z
    .string()
    .trim()
    .refine(
      (val) => {
        if (!val) return true;
        if (!isoDateRegex.test(val)) return false;
        const dt = Date.parse(val);
        if (Number.isNaN(dt)) return false;
        const parsed = new Date(dt);
        const now = new Date();
        const ageYears = (now.getTime() - parsed.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
        return ageYears >= 12 && ageYears <= 110;
      },
      { message: 'Saisissez une date de naissance valide (entre 12 et 110 ans).' }
    )
    .optional(),
  avatarDataUrl: z
    .string()
    .max(260000, 'Image trop volumineuse (max 190 Ko).')
    .refine((val) => !val || safeAvatarDataUrlRegex.test(val), {
      message: 'Format photo non pris en charge (PNG, JPEG ou WebP uniquement).',
    })
    .nullable()
    .optional(),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Veuillez saisir une adresse e-mail valide.')
    .max(120, 'Adresse e-mail trop longue.'),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Veuillez saisir votre mot de passe actuel.').max(72),
    newPassword: z
      .string()
      .min(8, 'Le nouveau mot de passe doit contenir au moins 8 caractères.')
      .max(72)
      .regex(/[A-Z]/, 'Incluez au moins une lettre majuscule.')
      .regex(/[a-z]/, 'Incluez au moins une lettre minuscule.')
      .regex(/[0-9]/, 'Incluez au moins un chiffre.'),
    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    path: ['confirmNewPassword'],
    message: 'Les mots de passe ne correspondent pas.',
  });

export const notificationsSettingsSchema = z.object({
  notificationsEnabled: z.boolean(),
  notificationPermission: z.enum(['default', 'granted', 'denied', 'unsupported']),
  reminderTime: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Format horaire invalide (HH:MM).'),
  periodReminder: z.boolean(),
  periodReminderDaysBefore: z.number().int().min(1).max(7),
  dailyTrackingReminder: z.boolean(),
  madovaReminder: z.boolean(),
  lessonReminder: z.boolean(),
});

export const appearanceSettingsSchema = z.object({
  themeMode: z.enum(THEME_MODES),
  textScale: z.enum(TEXT_SCALES),
  reducedMotion: z.boolean(),
  highContrast: z.boolean(),
});

export const localeSettingsSchema = z.object({
  language: z.enum(APP_LANGUAGES),
  dateFormat: z.enum(DATE_FORMATS),
  timeFormat: z.enum(TIME_FORMATS),
});

export const privacyConsentsSchema = z.object({
  localDraftSyncEnabled: z.boolean(),
  productImprovementOptIn: z.boolean(),
});

export const appPreferencesSchema = z.object({
  language: z.enum(APP_LANGUAGES),
  themeMode: z.enum(THEME_MODES),
  notificationsEnabled: z.boolean(),
  notificationPermission: z.enum(['default', 'granted', 'denied', 'unsupported']),
  reminderTime: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Format horaire invalide (HH:MM).'),
  biometricLockEnabled: z.boolean(),
  localDraftSyncEnabled: z.boolean(),
  notificationSettings: notificationsSettingsSchema.optional(),
  appearanceSettings: appearanceSettingsSchema.optional(),
  localeSettings: localeSettingsSchema.optional(),
  privacyConsents: privacyConsentsSchema.optional(),
});

export const supportTicketSchema = z.object({
  category: z.enum(SUPPORT_CATEGORIES),
  subject: z
    .string()
    .trim()
    .min(3, 'Précisez un objet d’au moins 3 caractères.')
    .max(120, 'Objet trop long.'),
  message: z
    .string()
    .trim()
    .min(10, 'Décrivez votre besoin en au moins 10 caractères.')
    .max(1500, 'Message trop long (1500 caractères max).'),
});

export const deleteAccountSchema = z.object({
  password: z.string().min(1, 'Saisissez votre mot de passe pour confirmer la suppression.').max(72),
  confirmText: z
    .string()
    .trim()
    .refine((val) => val.toUpperCase() === 'SUPPRIMER' || val.toUpperCase() === 'DELETE', {
      message: 'Saisissez SUPPRIMER pour confirmer définitivement.',
    }),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type CycleTrackingPreferencesInput = z.infer<typeof cycleTrackingPreferencesSchema>;
export type CycleProfileInput = z.infer<typeof cycleProfileSchema>;
export type FinalSetupInput = z.infer<typeof finalSetupSchema>;
export type DailyLogInput = z.infer<typeof dailyLogSchema>;
export type CycleHistoryEntryInput = z.infer<typeof cycleHistoryEntrySchema>;
export type MadovaPreferencesInput = z.infer<typeof madovaPreferencesSchema>;
export type MadovaChatInput = z.infer<typeof madovaChatSchema>;
export type MadovaThreadUpdateInput = z.infer<typeof madovaThreadUpdateSchema>;
export type MadovaFeedbackInput = z.infer<typeof madovaFeedbackSchema>;
export type MadovaMemoryCreateInput = z.infer<typeof madovaMemoryCreateSchema>;
export type MadovaMemoryUpdateInput = z.infer<typeof madovaMemoryUpdateSchema>;
export type MadovaMemoryCategory = (typeof MADOVA_MEMORY_CATEGORIES)[number];
export type MadovaTone = (typeof MADOVA_TONES)[number];
export type LessonProgressInput = z.infer<typeof lessonProgressSchema>;
export type AccountProfileUpdateInput = z.infer<typeof accountProfileUpdateSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type NotificationsSettingsInput = z.infer<typeof notificationsSettingsSchema>;
export type AppearanceSettingsInput = z.infer<typeof appearanceSettingsSchema>;
export type LocaleSettingsInput = z.infer<typeof localeSettingsSchema>;
export type PrivacyConsentsInput = z.infer<typeof privacyConsentsSchema>;
export type AppPreferencesInput = z.infer<typeof appPreferencesSchema>;
export type SupportTicketInput = z.infer<typeof supportTicketSchema>;
export type DeleteAccountInput = z.infer<typeof deleteAccountSchema>;
export type AppLanguage = (typeof APP_LANGUAGES)[number];
export type TextScale = (typeof TEXT_SCALES)[number];
export type DateFormatOption = (typeof DATE_FORMATS)[number];
export type TimeFormatOption = (typeof TIME_FORMATS)[number];

