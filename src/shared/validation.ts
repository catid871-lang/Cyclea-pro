import { z } from 'zod';

export const THEME_MODES = ['light', 'dark', 'auto'] as const;
export const CYCLE_GOALS = ['track_periods', 'understand_cycle', 'symptoms_wellbeing', 'fertility_awareness', 'later'] as const;
export const REGULARITY_OPTIONS = ['regular', 'irregular', 'unknown'] as const;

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

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type CycleProfileInput = z.infer<typeof cycleProfileSchema>;
export type FinalSetupInput = z.infer<typeof finalSetupSchema>;
