import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { resolveWebAuthRedirectUrl } from '../shared/supabaseConfig';
import type {
  AccountProfileUpdateInput,
  AppPreferencesInput,
  ChangePasswordInput,
  CycleProfileInput,
  DailyLogInput,
  FinalSetupInput,
  LoginInput,
  MadovaMemoryCreateInput,
  MadovaMemoryUpdateInput,
  MadovaPreferencesInput,
  RegisterInput,
  SupportTicketInput,
} from '../shared/validation';
import {
  DEFAULT_APPEARANCE_SETTINGS,
  DEFAULT_CYCLE_PROFILE,
  DEFAULT_CYCLE_TRACKING_PREFERENCES,
  DEFAULT_FINAL_SETUP,
  DEFAULT_LOCALE_SETTINGS,
  DEFAULT_MADOVA_PREFERENCES,
  DEFAULT_NOTIFICATION_SETTINGS,
  DEFAULT_PRIVACY_CONSENTS,
  type AccountSessionRecord,
  type PublicUserProfile,
} from '../types/onboarding';
import type {
  DailyLogEntry,
  LessonProgressEntry,
  MadovaMemoryItem,
  MadovaThread,
  SupportTicketRecord,
} from '../types/app';

export class SupabaseServiceError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status = 400, code?: string) {
    super(message);
    this.name = 'SupabaseServiceError';
    this.status = status;
    this.code = code;
  }
}

export function translateSupabaseError(err: unknown, fallback: string): SupabaseServiceError {
  if (err instanceof SupabaseServiceError) return err;
  const raw =
    typeof err === 'object' && err !== null
      ? (err as { message?: string; status?: number; code?: string })
      : { message: String(err || '') };
  const msg = (raw.message || '').toLowerCase();
  const code = raw.code || '';

  if (
    msg.includes('invalid login credentials') ||
    msg.includes('invalid_credentials') ||
    code === 'invalid_credentials'
  ) {
    return new SupabaseServiceError('Adresse e-mail ou mot de passe incorrect.', 401, code);
  }
  if (msg.includes('email not confirmed') || code === 'email_not_confirmed') {
    return new SupabaseServiceError(
      'Votre adresse e-mail n’est pas encore confirmée. Consultez votre boîte mail ou renvoyez le lien de confirmation.',
      403,
      'email_not_confirmed'
    );
  }
  if (
    msg.includes('user already registered') ||
    msg.includes('already been registered') ||
    code === 'user_already_exists'
  ) {
    return new SupabaseServiceError(
      'Un compte existe déjà avec cette adresse e-mail.',
      409,
      'user_already_exists'
    );
  }
  if (msg.includes('rate limit') || code === 'over_email_send_rate_limit' || raw.status === 429) {
    return new SupabaseServiceError(
      'Trop de tentatives en peu de temps. Patientez un instant avant de réessayer.',
      429,
      code
    );
  }
  if (msg.includes('different from the old password') || msg.includes('same_password')) {
    return new SupabaseServiceError(
      'Le nouveau mot de passe doit être différent de votre mot de passe actuel.',
      400,
      'same_password'
    );
  }
  if (msg.includes('password should be at least') || msg.includes('weak_password')) {
    return new SupabaseServiceError(
      'Le mot de passe doit contenir au moins 8 caractères avec majuscule, minuscule et chiffre.',
      400,
      'weak_password'
    );
  }
  if (msg.includes('token has expired') || msg.includes('otp_expired') || code === 'otp_expired') {
    return new SupabaseServiceError(
      'Ce lien ou code de vérification est invalide ou expiré. Veuillez en demander un nouveau.',
      400,
      'otp_expired'
    );
  }
  if (msg.includes('permission denied') || code === '42501') {
    return new SupabaseServiceError(
      'Accès refusé sur cette ressource protégée.',
      403,
      code
    );
  }

  return new SupabaseServiceError(raw.message || fallback, raw.status || 400, code);
}

/**
 * Extracts a column name from PostgREST missing-column errors (`PGRST204` or `42703`)
 * so schema-adaptive updates never break if a pre-existing table omits an optional column.
 */
function extractMissingColumn(error: { code?: string; message?: string } | null): string | null {
  if (!error) return null;
  const msg = error.message || '';
  const pgrstMatch = msg.match(/Could not find the '([^']+)' column/i);
  if (pgrstMatch?.[1]) return pgrstMatch[1];
  const pgMatch = msg.match(/column "([^"]+)" of relation/i);
  if (pgMatch?.[1]) return pgMatch[1];
  const pgSelectMatch = msg.match(/column [a-zA-Z0-9_.]*\.?([a-zA-Z0-9_]+) does not exist/i);
  if (pgSelectMatch?.[1]) return pgSelectMatch[1];
  return null;
}

async function resilientUpdateByUser(
  table: string,
  userId: string,
  patch: Record<string, unknown>,
  preferredKeyOrder: string[] = ['id', 'user_id']
): Promise<Record<string, unknown> | null> {
  const payload = { ...patch };
  for (let attempt = 0; attempt < 8; attempt += 1) {
    if (Object.keys(payload).length === 0) return null;
    for (const keyCol of preferredKeyOrder) {
      const { data, error } = await supabase
        .from(table)
        .update(payload)
        .eq(keyCol, userId)
        .select('*')
        .maybeSingle();

      if (!error) {
        return (data as Record<string, unknown> | null) || null;
      }
      const missingCol = extractMissingColumn(error);
      if (missingCol === keyCol) {
        continue; // try next PK/FK column name
      }
      if (missingCol && missingCol in payload) {
        delete payload[missingCol];
        break; // retry without unsupported column
      }
      if (error.code === '42501') {
        return null;
      }
      throw error;
    }
  }
  return null;
}

async function resilientUpsertByUser(
  table: string,
  userId: string,
  row: Record<string, unknown>,
  preferredConflictCols: string[] = ['user_id', 'id']
): Promise<Record<string, unknown> | null> {
  // First check if a row already exists under RLS
  const existingRes = await supabase.from(table).select('*').limit(1).maybeSingle();
  if (existingRes.data) {
    const updated = await resilientUpdateByUser(table, userId, row, preferredConflictCols);
    return updated || (existingRes.data as Record<string, unknown>);
  }

  for (const conflictCol of preferredConflictCols) {
    const payload: Record<string, unknown> = { [conflictCol]: userId, ...row };
    for (let attempt = 0; attempt < 8; attempt += 1) {
      const { data, error } = await supabase
        .from(table)
        .upsert(payload, { onConflict: conflictCol })
        .select('*')
        .maybeSingle();
      if (!error) {
        return (data as Record<string, unknown> | null) || payload;
      }
      const missingCol = extractMissingColumn(error);
      if (missingCol === conflictCol) {
        break; // try next conflict col
      }
      if (missingCol && missingCol in payload) {
        delete payload[missingCol];
        continue;
      }
      if (error.code === '23505') {
        const fallback = await resilientUpdateByUser(table, userId, row, preferredConflictCols);
        return fallback;
      }
      if (error.code === '42501') {
        return null;
      }
      throw error;
    }
  }
  return null;
}

function readMetaString(meta: Record<string, unknown> | undefined, keys: string[]): string {
  if (!meta) return '';
  for (const k of keys) {
    const val = meta[k];
    if (typeof val === 'string' && val.trim()) {
      return val.trim();
    }
  }
  return '';
}

function mapCycleRow(row: Record<string, unknown> | null): CycleProfileInput | null {
  if (!row) return null;
  const trackingRaw = (row.tracking_preferences || row.trackingPreferences) as
    | Partial<CycleProfileInput['trackingPreferences']>
    | undefined;
  return {
    goal: (row.goal as CycleProfileInput['goal']) || DEFAULT_CYCLE_PROFILE.goal,
    deferLastPeriodDate: Boolean(
      row.defer_last_period_date ?? row.deferLastPeriodDate ?? !row.last_period_date
    ),
    lastPeriodDate: String(row.last_period_date ?? row.lastPeriodDate ?? ''),
    deferCycleLength: Boolean(
      row.defer_cycle_length ?? row.deferCycleLength ?? row.cycle_length_days === null
    ),
    cycleLengthDays:
      typeof row.cycle_length_days === 'number'
        ? row.cycle_length_days
        : typeof row.cycleLengthDays === 'number'
        ? row.cycleLengthDays
        : row.cycle_length_days === null
        ? null
        : 28,
    deferPeriodLength: Boolean(
      row.defer_period_length ?? row.deferPeriodLength ?? row.period_length_days === null
    ),
    periodLengthDays:
      typeof row.period_length_days === 'number'
        ? row.period_length_days
        : typeof row.periodLengthDays === 'number'
        ? row.periodLengthDays
        : row.period_length_days === null
        ? null
        : 5,
    regularity:
      (row.regularity as CycleProfileInput['regularity']) || DEFAULT_CYCLE_PROFILE.regularity,
    deferredAll: Boolean(row.deferred_all ?? row.deferredAll ?? false),
    trackingPreferences: {
      ...DEFAULT_CYCLE_TRACKING_PREFERENCES,
      ...(trackingRaw || {}),
    },
  };
}

export async function getAuthenticatedSupabaseUser(): Promise<User | null> {
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
}

export async function fetchSupabaseUserProfile(authUser: User): Promise<PublicUserProfile> {
  const meta = (authUser.user_metadata || {}) as Record<string, unknown>;

  const [profileRes, cycleRes, notifRes, privacyRes, madovaRes] = await Promise.allSettled([
    supabase.from('profiles').select('*').limit(1).maybeSingle(),
    supabase.from('cycle_profiles').select('*').limit(1).maybeSingle(),
    supabase.from('notification_settings').select('*').limit(1).maybeSingle(),
    supabase.from('privacy_consents').select('*').limit(1).maybeSingle(),
    supabase.from('madova_preferences').select('*').limit(1).maybeSingle(),
  ]);

  let profileRow: Record<string, unknown> | null =
    profileRes.status === 'fulfilled' && profileRes.value.data
      ? (profileRes.value.data as Record<string, unknown>)
      : null;

  const derivedFullName = readMetaString(meta, ['full_name', 'name']);
  const derivedFirstName =
    readMetaString(meta, ['first_name', 'given_name']) ||
    (derivedFullName ? derivedFullName.split(/\s+/)[0] : '') ||
    (authUser.email ? authUser.email.split('@')[0] : 'CYCLEA');
  const derivedLastName =
    readMetaString(meta, ['last_name', 'family_name']) ||
    (derivedFullName.includes(' ') ? derivedFullName.split(/\s+/).slice(1).join(' ') : '');
  const derivedAvatar = readMetaString(meta, ['avatar_url', 'picture']) || null;

  // Respect existing Supabase DB signup trigger: only fill missing profile fields if row exists,
  // and only create row if trigger did not create one.
  if (!profileRow) {
    profileRow = await resilientUpsertByUser(
      'profiles',
      authUser.id,
      {
        email: authUser.email || '',
        first_name: derivedFirstName,
        last_name: derivedLastName,
        full_name: derivedFullName || derivedFirstName,
      },
      ['id', 'user_id']
    );
  } else {
    const currentFirst = readMetaString(profileRow, [
      'first_name',
      'firstName',
      'display_name',
      'full_name',
    ]);
    if (!currentFirst && derivedFirstName) {
      await resilientUpdateByUser(
        'profiles',
        authUser.id,
        {
          first_name: derivedFirstName,
          ...(derivedLastName ? { last_name: derivedLastName } : {}),
        },
        ['id', 'user_id']
      );
      profileRow = { ...profileRow, first_name: derivedFirstName };
    }
  }

  const cycleRow =
    cycleRes.status === 'fulfilled' && cycleRes.value.data
      ? (cycleRes.value.data as Record<string, unknown>)
      : null;
  const notifRow =
    notifRes.status === 'fulfilled' && notifRes.value.data
      ? (notifRes.value.data as Record<string, unknown>)
      : null;
  const privacyRow =
    privacyRes.status === 'fulfilled' && privacyRes.value.data
      ? (privacyRes.value.data as Record<string, unknown>)
      : null;
  const madovaRow =
    madovaRes.status === 'fulfilled' && madovaRes.value.data
      ? (madovaRes.value.data as Record<string, unknown>)
      : null;

  const firstName =
    readMetaString(profileRow || undefined, [
      'first_name',
      'firstName',
      'display_name',
      'full_name',
    ]) || derivedFirstName;
  const lastName =
    readMetaString(profileRow || undefined, ['last_name', 'lastName']) || derivedLastName;
  const birthDate = readMetaString(profileRow || undefined, ['birth_date', 'birthDate']);
  const avatarDataUrl =
    (profileRow?.avatar_data_url as string | null | undefined) ||
    (profileRow?.avatar_url as string | null | undefined) ||
    derivedAvatar ||
    null;

  const langRaw =
    (profileRow?.language as string | undefined) ||
    (meta.language as string | undefined) ||
    'fr';
  const language: 'fr' | 'en' = langRaw === 'en' ? 'en' : 'fr';

  const cycleProfile = mapCycleRow(cycleRow);

  const rawFinalSetup =
    (profileRow?.final_setup as PublicUserProfile['finalSetup']) ||
    (meta.final_setup as PublicUserProfile['finalSetup']) ||
    null;

  const notificationSettings = {
    ...DEFAULT_NOTIFICATION_SETTINGS,
    ...(notifRow
      ? {
          notificationsEnabled: Boolean(
            notifRow.notifications_enabled ?? notifRow.enabled ?? DEFAULT_NOTIFICATION_SETTINGS.notificationsEnabled
          ),
          notificationPermission:
            (notifRow.notification_permission as typeof DEFAULT_NOTIFICATION_SETTINGS.notificationPermission) ||
            DEFAULT_NOTIFICATION_SETTINGS.notificationPermission,
          reminderTime: String(
            notifRow.reminder_time || DEFAULT_NOTIFICATION_SETTINGS.reminderTime
          ),
          periodReminder: Boolean(
            notifRow.period_reminder ?? DEFAULT_NOTIFICATION_SETTINGS.periodReminder
          ),
          periodReminderDaysBefore: Number(
            notifRow.period_reminder_days_before ??
              DEFAULT_NOTIFICATION_SETTINGS.periodReminderDaysBefore
          ),
          dailyTrackingReminder: Boolean(
            notifRow.daily_tracking_reminder ?? DEFAULT_NOTIFICATION_SETTINGS.dailyTrackingReminder
          ),
          madovaReminder: Boolean(
            notifRow.madova_reminder ?? DEFAULT_NOTIFICATION_SETTINGS.madovaReminder
          ),
          lessonReminder: Boolean(
            notifRow.lesson_reminder ?? DEFAULT_NOTIFICATION_SETTINGS.lessonReminder
          ),
        }
      : {}),
  };

  const privacyConsents = {
    ...DEFAULT_PRIVACY_CONSENTS,
    ...(privacyRow
      ? {
          localDraftSyncEnabled: Boolean(
            privacyRow.local_draft_sync_enabled ?? DEFAULT_PRIVACY_CONSENTS.localDraftSyncEnabled
          ),
          productImprovementOptIn: Boolean(
            privacyRow.product_improvement_opt_in ?? DEFAULT_PRIVACY_CONSENTS.productImprovementOptIn
          ),
        }
      : {}),
  };

  const madovaPreferences: MadovaPreferencesInput = {
    ...DEFAULT_MADOVA_PREFERENCES,
    ...(madovaRow
      ? {
          shareCycleProfile: Boolean(
            madovaRow.share_cycle_profile ?? DEFAULT_MADOVA_PREFERENCES.shareCycleProfile
          ),
          shareDailyLogs: Boolean(
            madovaRow.share_daily_logs ?? DEFAULT_MADOVA_PREFERENCES.shareDailyLogs
          ),
          sharePersonalNotes: Boolean(
            madovaRow.share_personal_notes ?? DEFAULT_MADOVA_PREFERENCES.sharePersonalNotes
          ),
          saveHistory: Boolean(
            madovaRow.save_history ?? DEFAULT_MADOVA_PREFERENCES.saveHistory
          ),
          memoryEnabled: Boolean(
            madovaRow.memory_enabled ?? DEFAULT_MADOVA_PREFERENCES.memoryEnabled
          ),
          responseStyle:
            (madovaRow.response_style as MadovaPreferencesInput['responseStyle']) ||
            DEFAULT_MADOVA_PREFERENCES.responseStyle,
          preferredTone:
            (madovaRow.preferred_tone as MadovaPreferencesInput['preferredTone']) ||
            DEFAULT_MADOVA_PREFERENCES.preferredTone,
          customFocus: String(madovaRow.custom_focus ?? ''),
        }
      : {}),
  };

  const onboardingCompleted = Boolean(
    profileRow?.onboarding_completed ??
      profileRow?.onboardingCompleted ??
      meta.onboarding_completed ??
      (cycleProfile !== null && rawFinalSetup !== null)
  );

  const appearanceSettings =
    (profileRow?.appearance_settings as PublicUserProfile['appearanceSettings']) ||
    (meta.appearance_settings as PublicUserProfile['appearanceSettings']) || {
      ...DEFAULT_APPEARANCE_SETTINGS,
      themeMode: rawFinalSetup?.themeMode || 'auto',
    };

  const localeSettings =
    (profileRow?.locale_settings as PublicUserProfile['localeSettings']) ||
    (meta.locale_settings as PublicUserProfile['localeSettings']) || {
      ...DEFAULT_LOCALE_SETTINGS,
      language,
    };

  return {
    id: authUser.id,
    firstName,
    lastName,
    birthDate,
    avatarDataUrl,
    email: String(profileRow?.email || authUser.email || ''),
    acceptedPrivacyAt: String(
      profileRow?.accepted_privacy_at ||
        meta.accepted_privacy_at ||
        authUser.created_at ||
        new Date().toISOString()
    ),
    createdAt: String(profileRow?.created_at || authUser.created_at || new Date().toISOString()),
    onboardingCompleted,
    language,
    cycleProfile,
    finalSetup: rawFinalSetup || {
      ...DEFAULT_FINAL_SETUP,
      themeMode: appearanceSettings.themeMode || 'auto',
      notificationsEnabled: notificationSettings.notificationsEnabled,
      notificationPermission: notificationSettings.notificationPermission,
      reminderTime: notificationSettings.reminderTime,
      localDraftSyncEnabled: privacyConsents.localDraftSyncEnabled,
    },
    madovaPreferences,
    notificationSettings,
    appearanceSettings,
    localeSettings,
    privacyConsents,
  };
}

export const supabaseAuthService = {
  async signUpWithEmail(input: RegisterInput): Promise<{
    requiresEmailConfirmation: boolean;
    email: string;
    token: string | null;
    user: PublicUserProfile | null;
  }> {
    const nowIso = new Date().toISOString();
    const { data, error } = await supabase.auth.signUp({
      email: input.email.trim().toLowerCase(),
      password: input.password,
      options: {
        emailRedirectTo: resolveWebAuthRedirectUrl(),
        data: {
          first_name: input.firstName.trim(),
          full_name: input.firstName.trim(),
          accepted_privacy_at: nowIso,
          onboarding_completed: false,
          language: 'fr',
        },
      },
    });

    if (error) {
      throw translateSupabaseError(error, 'Impossible de créer votre compte pour le moment.');
    }

    if (!data.user) {
      throw new SupabaseServiceError('Création du compte impossible.', 400);
    }

    // Supabase returns identities = [] for already-registered unconfirmed/existing emails in some settings
    if (Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      throw new SupabaseServiceError(
        'Un compte existe déjà avec cette adresse e-mail.',
        409,
        'user_already_exists'
      );
    }

    if (!data.session) {
      return {
        requiresEmailConfirmation: true,
        email: data.user.email || input.email,
        token: null,
        user: null,
      };
    }

    // Session active immediately (if email autoconfirm enabled): enrich trigger-created profile
    await resilientUpdateByUser(
      'profiles',
      data.user.id,
      {
        first_name: input.firstName.trim(),
        email: data.user.email || input.email,
        accepted_privacy_at: nowIso,
      },
      ['id', 'user_id']
    ).catch(() => null);

    const profile = await fetchSupabaseUserProfile(data.user);
    return {
      requiresEmailConfirmation: false,
      email: profile.email,
      token: data.session.access_token,
      user: profile,
    };
  },

  async resendConfirmationEmail(email: string): Promise<void> {
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: email.trim().toLowerCase(),
      options: {
        emailRedirectTo: resolveWebAuthRedirectUrl(),
      },
    });
    if (error) {
      throw translateSupabaseError(
        error,
        'Impossible de renvoyer l’e-mail de confirmation pour le moment.'
      );
    }
  },

  async loginWithEmail(input: LoginInput): Promise<{
    token: string;
    user: PublicUserProfile;
  }> {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: input.email.trim().toLowerCase(),
      password: input.password,
    });

    if (error || !data.session || !data.user) {
      throw translateSupabaseError(
        error || new Error('Invalid login credentials'),
        'Connexion impossible pour le moment.'
      );
    }

    const profile = await fetchSupabaseUserProfile(data.user);
    return {
      token: data.session.access_token,
      user: profile,
    };
  },

  async sendPasswordResetEmail(email: string): Promise<{ message: string }> {
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
      redirectTo: resolveWebAuthRedirectUrl(),
    });
    if (error) {
      throw translateSupabaseError(
        error,
        'Impossible d’envoyer l’e-mail de réinitialisation.'
      );
    }
    return {
      message:
        'Si un compte existe pour cette adresse e-mail, un lien et un code de réinitialisation viennent d’être envoyés.',
    };
  },

  async verifyRecoveryOtp(email: string, token: string): Promise<void> {
    const { error } = await supabase.auth.verifyOtp({
      email: email.trim().toLowerCase(),
      token: token.trim(),
      type: 'recovery',
    });
    if (error) {
      throw translateSupabaseError(error, 'Code de vérification invalide ou expiré.');
    }
  },

  async updateRecoveryPassword(newPassword: string): Promise<void> {
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });
    if (error) {
      throw translateSupabaseError(
        error,
        'Impossible de mettre à jour le mot de passe.'
      );
    }
  },

  async signOut(): Promise<void> {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw translateSupabaseError(error, 'Erreur lors de la déconnexion.');
    }
  },
};

export const supabaseDataService = {
  async saveCycleProfile(data: CycleProfileInput): Promise<PublicUserProfile> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);

    await resilientUpsertByUser(
      'cycle_profiles',
      authUser.id,
      {
        goal: data.goal,
        defer_last_period_date: data.deferLastPeriodDate,
        last_period_date: data.deferLastPeriodDate ? null : data.lastPeriodDate || null,
        defer_cycle_length: data.deferCycleLength,
        cycle_length_days: data.deferCycleLength ? null : data.cycleLengthDays,
        defer_period_length: data.deferPeriodLength,
        period_length_days: data.deferPeriodLength ? null : data.periodLengthDays,
        regularity: data.regularity,
        deferred_all: data.deferredAll,
        tracking_preferences: data.trackingPreferences || DEFAULT_CYCLE_TRACKING_PREFERENCES,
        updated_at: new Date().toISOString(),
      },
      ['user_id', 'id']
    );

    return fetchSupabaseUserProfile(authUser);
  },

  async completeOnboarding(data: FinalSetupInput): Promise<PublicUserProfile> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);

    await Promise.allSettled([
      resilientUpdateByUser(
        'profiles',
        authUser.id,
        {
          onboarding_completed: true,
          final_setup: data,
          updated_at: new Date().toISOString(),
        },
        ['id', 'user_id']
      ),
      resilientUpsertByUser(
        'notification_settings',
        authUser.id,
        {
          notifications_enabled: data.notificationsEnabled,
          notification_permission: data.notificationPermission,
          reminder_time: data.reminderTime,
          updated_at: new Date().toISOString(),
        },
        ['user_id', 'id']
      ),
      resilientUpsertByUser(
        'privacy_consents',
        authUser.id,
        {
          local_draft_sync_enabled: data.localDraftSyncEnabled,
          health_data_consent_confirmed: data.healthDataConsentConfirmed,
          updated_at: new Date().toISOString(),
        },
        ['user_id', 'id']
      ),
      supabase.auth.updateUser({
        data: {
          onboarding_completed: true,
          final_setup: data,
        },
      }),
    ]);

    return fetchSupabaseUserProfile(authUser);
  },

  async updateAccountProfile(data: AccountProfileUpdateInput): Promise<{ user: PublicUserProfile }> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);

    const nextEmail = data.email.trim().toLowerCase();
    const currentEmail = (authUser.email || '').toLowerCase();

    const authPatch: { email?: string; data: Record<string, unknown> } = {
      data: {
        first_name: data.firstName.trim(),
        last_name: data.lastName?.trim() || '',
        full_name: [data.firstName.trim(), data.lastName?.trim()].filter(Boolean).join(' '),
      },
    };
    if (nextEmail && nextEmail !== currentEmail) {
      authPatch.email = nextEmail;
    }

    const { error: authErr } = await supabase.auth.updateUser(authPatch);
    if (authErr) {
      throw translateSupabaseError(authErr, 'Impossible de mettre à jour votre profil.');
    }

    await resilientUpdateByUser(
      'profiles',
      authUser.id,
      {
        first_name: data.firstName.trim(),
        last_name: data.lastName?.trim() || '',
        full_name: [data.firstName.trim(), data.lastName?.trim()].filter(Boolean).join(' '),
        birth_date: data.birthDate || null,
        avatar_data_url: data.avatarDataUrl ?? null,
        avatar_url: data.avatarDataUrl ?? null,
        email: nextEmail,
        updated_at: new Date().toISOString(),
      },
      ['id', 'user_id']
    );

    const refreshedAuth = (await getAuthenticatedSupabaseUser()) || authUser;
    const profile = await fetchSupabaseUserProfile(refreshedAuth);
    return { user: profile };
  },

  async changePassword(data: ChangePasswordInput): Promise<{ message: string }> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser || !authUser.email) throw new SupabaseServiceError('Session expirée.', 401);

    const verify = await supabase.auth.signInWithPassword({
      email: authUser.email,
      password: data.currentPassword,
    });
    if (verify.error) {
      throw new SupabaseServiceError('Le mot de passe actuel est incorrect.', 401);
    }

    const { error } = await supabase.auth.updateUser({ password: data.newPassword });
    if (error) {
      throw translateSupabaseError(error, 'Impossible de modifier le mot de passe.');
    }
    return { message: 'Mot de passe mis à jour avec succès.' };
  },

  async getAccountSessions(): Promise<AccountSessionRecord[]> {
    const { data } = await supabase.auth.getSession();
    const session = data.session;
    if (!session) return [];
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent : 'Navigateur CYCLEA';
    const label = /android/i.test(ua)
      ? 'Android Web'
      : /iphone|ipad/i.test(ua)
      ? 'iOS Web'
      : 'Navigateur Web';
    return [
      {
        id: session.user.id,
        deviceLabel: `${label} · Session Supabase Auth`,
        createdAt: session.user.last_sign_in_at || session.user.created_at,
        lastActiveAt: new Date().toISOString(),
        isCurrent: true,
      },
    ];
  },

  async revokeOtherSessions(): Promise<{
    sessions: AccountSessionRecord[];
    message: string;
  }> {
    const { error } = await supabase.auth.signOut({ scope: 'others' });
    if (error) {
      throw translateSupabaseError(error, 'Impossible de déconnecter les autres appareils.');
    }
    const sessions = await this.getAccountSessions();
    return {
      sessions,
      message: 'Toutes les autres sessions ont été déconnectées.',
    };
  },

  async updateAppPreferences(data: AppPreferencesInput): Promise<PublicUserProfile> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);

    const finalSetupPatch: FinalSetupInput = {
      themeMode: data.appearanceSettings?.themeMode ?? data.themeMode,
      notificationsEnabled:
        data.notificationSettings?.notificationsEnabled ?? data.notificationsEnabled,
      notificationPermission:
        data.notificationSettings?.notificationPermission ?? data.notificationPermission,
      reminderTime: data.notificationSettings?.reminderTime ?? data.reminderTime,
      biometricLockEnabled: data.biometricLockEnabled,
      biometricAvailable: false,
      localDraftSyncEnabled:
        data.privacyConsents?.localDraftSyncEnabled ?? data.localDraftSyncEnabled,
      healthDataConsentConfirmed: true,
    };

    await Promise.allSettled([
      resilientUpdateByUser(
        'profiles',
        authUser.id,
        {
          language: data.localeSettings?.language ?? data.language,
          appearance_settings: data.appearanceSettings,
          locale_settings: data.localeSettings,
          final_setup: finalSetupPatch,
          updated_at: new Date().toISOString(),
        },
        ['id', 'user_id']
      ),
      data.notificationSettings
        ? resilientUpsertByUser(
            'notification_settings',
            authUser.id,
            {
              notifications_enabled: data.notificationSettings.notificationsEnabled,
              notification_permission: data.notificationSettings.notificationPermission,
              reminder_time: data.notificationSettings.reminderTime,
              period_reminder: data.notificationSettings.periodReminder,
              period_reminder_days_before: data.notificationSettings.periodReminderDaysBefore,
              daily_tracking_reminder: data.notificationSettings.dailyTrackingReminder,
              madova_reminder: data.notificationSettings.madovaReminder,
              lesson_reminder: data.notificationSettings.lessonReminder,
              updated_at: new Date().toISOString(),
            },
            ['user_id', 'id']
          )
        : Promise.resolve(null),
      data.privacyConsents
        ? resilientUpsertByUser(
            'privacy_consents',
            authUser.id,
            {
              local_draft_sync_enabled: data.privacyConsents.localDraftSyncEnabled,
              product_improvement_opt_in: data.privacyConsents.productImprovementOptIn,
              updated_at: new Date().toISOString(),
            },
            ['user_id', 'id']
          )
        : Promise.resolve(null),
      supabase.auth.updateUser({
        data: {
          language: data.localeSettings?.language ?? data.language,
          appearance_settings: data.appearanceSettings,
          locale_settings: data.localeSettings,
          final_setup: finalSetupPatch,
        },
      }),
    ]);

    const refreshed = (await getAuthenticatedSupabaseUser()) || authUser;
    return fetchSupabaseUserProfile(refreshed);
  },

  async getDailyLogs(): Promise<DailyLogEntry[]> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);

    const { data, error } = await supabase
      .from('daily_logs')
      .select('*')
      .eq('user_id', authUser.id)
      .order('log_date', { ascending: false });

    const rows = error
      ? (
          await supabase
            .from('daily_logs')
            .select('*')
            .eq('user_id', authUser.id)
        ).data
      : data;

    return ((rows || []) as Record<string, unknown>[]).map((r) => ({
      date: String(r.log_date || r.date || ''),
      flow: (r.flow as DailyLogInput['flow']) || 'none',
      symptoms: Array.isArray(r.symptoms) ? (r.symptoms as DailyLogInput['symptoms']) : [],
      mood: (r.mood as DailyLogInput['mood']) || 'calm',
      energy: Number(r.energy ?? 3),
      sleepQuality: Number(r.sleep_quality ?? r.sleepQuality ?? 3),
      sleepHours: Number(r.sleep_hours ?? r.sleepHours ?? 7.5),
      painLevel: Number(r.pain_level ?? r.painLevel ?? 0),
      notes: String(r.notes ?? ''),
      updatedAt: String(r.updated_at || r.created_at || new Date().toISOString()),
    }));
  },

  async upsertDailyLog(input: DailyLogInput): Promise<DailyLogEntry> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);
    const nowIso = new Date().toISOString();

    const { error } = await supabase.from('daily_logs').upsert(
      {
        user_id: authUser.id,
        log_date: input.date,
        flow: input.flow,
        symptoms: input.symptoms,
        mood: input.mood,
        energy: input.energy,
        sleep_quality: input.sleepQuality,
        sleep_hours: input.sleepHours,
        pain_level: input.painLevel,
        notes: input.notes,
        updated_at: nowIso,
      },
      { onConflict: 'user_id,log_date' }
    );

    if (error && extractMissingColumn(error) === 'log_date') {
      const alt = await supabase.from('daily_logs').upsert(
        {
          user_id: authUser.id,
          date: input.date,
          flow: input.flow,
          symptoms: input.symptoms,
          mood: input.mood,
          energy: input.energy,
          sleep_quality: input.sleepQuality,
          sleep_hours: input.sleepHours,
          pain_level: input.painLevel,
          notes: input.notes,
          updated_at: nowIso,
        },
        { onConflict: 'user_id,date' }
      );
      if (alt.error) throw translateSupabaseError(alt.error, 'Enregistrement impossible.');
    } else if (error) {
      throw translateSupabaseError(error, 'Impossible d’enregistrer cette journée.');
    }

    return { ...input, updatedAt: nowIso };
  },

  async deleteDailyLog(date: string): Promise<void> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);
    const { error } = await supabase
      .from('daily_logs')
      .delete()
      .eq('user_id', authUser.id)
      .eq('log_date', date);
    if (error && extractMissingColumn(error) === 'log_date') {
      await supabase.from('daily_logs').delete().eq('user_id', authUser.id).eq('date', date);
    } else if (error) {
      throw translateSupabaseError(error, 'Suppression impossible.');
    }
  },

  async clearAllDailyLogs(): Promise<void> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);
    const { error } = await supabase.from('daily_logs').delete().eq('user_id', authUser.id);
    if (error) throw translateSupabaseError(error, 'Suppression du journal impossible.');
  },

  async getLessonProgress(): Promise<Record<string, LessonProgressEntry>> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);

    const [progRes, favRes] = await Promise.allSettled([
      supabase.from('lesson_progress').select('*').eq('user_id', authUser.id),
      supabase.from('lesson_favorites').select('*').eq('user_id', authUser.id),
    ]);

    const favIds = new Set<string>();
    if (favRes.status === 'fulfilled' && Array.isArray(favRes.value.data)) {
      for (const row of favRes.value.data as Record<string, unknown>[]) {
        if (typeof row.lesson_id === 'string') favIds.add(row.lesson_id);
      }
    }

    const map: Record<string, LessonProgressEntry> = {};
    if (progRes.status === 'fulfilled' && Array.isArray(progRes.value.data)) {
      for (const row of progRes.value.data as Record<string, unknown>[]) {
        const lid = String(row.lesson_id || '');
        if (!lid) continue;
        map[lid] = {
          lessonId: lid,
          favorite: Boolean(row.favorite ?? favIds.has(lid)),
          completed: Boolean(row.completed),
          watchedSeconds: Number(row.watched_seconds ?? 0),
          lastOpenedAt: String(row.last_opened_at || new Date().toISOString()),
        };
      }
    }
    for (const fid of favIds) {
      if (!map[fid]) {
        map[fid] = {
          lessonId: fid,
          favorite: true,
          completed: false,
          watchedSeconds: 0,
          lastOpenedAt: new Date().toISOString(),
        };
      }
    }
    return map;
  },

  async updateLessonProgress(input: {
    lessonId: string;
    favorite?: boolean;
    completed?: boolean;
    watchedSeconds?: number;
  }): Promise<{ entry: LessonProgressEntry; progress: Record<string, LessonProgressEntry> }> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);

    const currentMap = await this.getLessonProgress();
    const existing = currentMap[input.lessonId] || {
      lessonId: input.lessonId,
      favorite: false,
      completed: false,
      watchedSeconds: 0,
      lastOpenedAt: new Date().toISOString(),
    };

    const nextEntry: LessonProgressEntry = {
      lessonId: input.lessonId,
      favorite: input.favorite ?? existing.favorite,
      completed: input.completed ?? existing.completed,
      watchedSeconds:
        typeof input.watchedSeconds === 'number'
          ? Math.max(existing.watchedSeconds, input.watchedSeconds)
          : existing.watchedSeconds,
      lastOpenedAt: new Date().toISOString(),
    };

    // Note: if lessonId is not a UUID FK in `lessons`, foreign key constraint 23503 might fail silently until catalog is seeded; keep graceful!
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      input.lessonId
    );
    if (isUuid) {
      await supabase
        .from('lesson_progress')
        .upsert(
          {
            user_id: authUser.id,
            lesson_id: input.lessonId,
            completed: nextEntry.completed,
            progress_percent: nextEntry.completed ? 100 : 25,
            last_opened_at: nextEntry.lastOpenedAt,
            completed_at: nextEntry.completed ? nextEntry.lastOpenedAt : null,
          },
          { onConflict: 'user_id,lesson_id' }
        )
        .then(() => undefined);

      if (input.favorite === true) {
        await supabase
          .from('lesson_favorites')
          .upsert(
            { user_id: authUser.id, lesson_id: input.lessonId },
            { onConflict: 'user_id,lesson_id' }
          )
          .then(() => undefined);
      } else if (input.favorite === false) {
        await supabase
          .from('lesson_favorites')
          .delete()
          .eq('user_id', authUser.id)
          .eq('lesson_id', input.lessonId)
          .then(() => undefined);
      }
    }

    currentMap[input.lessonId] = nextEntry;
    return { entry: nextEntry, progress: currentMap };
  },

  async clearLessonProgress(): Promise<void> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);
    await Promise.allSettled([
      supabase.from('lesson_progress').delete().eq('user_id', authUser.id),
      supabase.from('lesson_favorites').delete().eq('user_id', authUser.id),
    ]);
  },

  async saveMadovaPreferences(prefs: MadovaPreferencesInput): Promise<MadovaPreferencesInput> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);
    await resilientUpsertByUser(
      'madova_preferences',
      authUser.id,
      {
        share_cycle_profile: prefs.shareCycleProfile,
        share_daily_logs: prefs.shareDailyLogs,
        share_personal_notes: prefs.sharePersonalNotes,
        save_history: prefs.saveHistory,
        memory_enabled: prefs.memoryEnabled ?? true,
        response_style: prefs.responseStyle || 'balanced',
        preferred_tone: prefs.preferredTone || 'warm',
        custom_focus: prefs.customFocus || '',
        updated_at: new Date().toISOString(),
      },
      ['user_id', 'id']
    );
    return { ...DEFAULT_MADOVA_PREFERENCES, ...prefs };
  },

  async getSupportTickets(): Promise<SupportTicketRecord[]> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);
    const { data, error } = await supabase
      .from('support_tickets')
      .select('*')
      .eq('user_id', authUser.id)
      .order('created_at', { ascending: false });
    if (error || !Array.isArray(data)) return [];
    return (data as Record<string, unknown>[]).map((r) => ({
      id: String(r.id || ''),
      reference: String(r.reference || 'CYC-SUP'),
      category: (r.category as SupportTicketInput['category']) || 'cycle',
      subject: String(r.subject || ''),
      message: String(r.message || ''),
      createdAt: String(r.created_at || new Date().toISOString()),
      status: 'received',
    }));
  },

  async submitSupportTicket(input: SupportTicketInput): Promise<SupportTicketRecord> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);
    const refCode = `CYC-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowIso = new Date().toISOString();
    const { data, error } = await supabase
      .from('support_tickets')
      .insert({
        user_id: authUser.id,
        reference: refCode,
        category: input.category,
        subject: input.subject,
        message: input.message,
      })
      .select('*')
      .maybeSingle();

    if (error) {
      throw translateSupabaseError(error, 'Impossible d’enregistrer votre demande.');
    }

    const row = (data || {}) as Record<string, unknown>;
    return {
      id: String(row.id || refCode),
      reference: String(row.reference || refCode),
      category: input.category,
      subject: input.subject,
      message: input.message,
      createdAt: String(row.created_at || nowIso),
      status: 'received',
    };
  },

  async getMadovaMemories(): Promise<MadovaMemoryItem[]> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);
    const { data, error } = await supabase
      .from('madova_memories')
      .select('*')
      .eq('user_id', authUser.id)
      .order('updated_at', { ascending: false });
    if (error || !Array.isArray(data)) return [];
    return (data as Record<string, unknown>[]).map((r) => ({
      id: String(r.id || ''),
      userId: String(r.user_id || authUser.id),
      category: (r.category as MadovaMemoryItem['category']) || 'preference',
      label: String(r.label || ''),
      value: String(r.value || ''),
      source: (r.source as MadovaMemoryItem['source']) || 'user',
      createdAt: String(r.created_at || new Date().toISOString()),
      updatedAt: String(r.updated_at || r.created_at || new Date().toISOString()),
    }));
  },

  async createMadovaMemory(input: MadovaMemoryCreateInput): Promise<MadovaMemoryItem> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);
    const nowIso = new Date().toISOString();
    const { data, error } = await supabase
      .from('madova_memories')
      .insert({
        user_id: authUser.id,
        category: input.category,
        label: input.label,
        value: input.value,
        source: 'user',
      })
      .select('*')
      .maybeSingle();
    if (error) {
      throw translateSupabaseError(error, 'Impossible d’ajouter ce repère.');
    }
    const row = (data || {}) as Record<string, unknown>;
    return {
      id: String(row.id || ''),
      userId: authUser.id,
      category: input.category,
      label: input.label,
      value: input.value,
      source: 'user',
      createdAt: String(row.created_at || nowIso),
      updatedAt: String(row.updated_at || nowIso),
    };
  },

  async updateMadovaMemory(id: string, input: MadovaMemoryUpdateInput): Promise<MadovaMemoryItem> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);
    const nowIso = new Date().toISOString();
    const { data, error } = await supabase
      .from('madova_memories')
      .update({ ...input, updated_at: nowIso })
      .eq('id', id)
      .eq('user_id', authUser.id)
      .select('*')
      .maybeSingle();
    if (error || !data) {
      throw translateSupabaseError(error || new Error('Mémoire introuvable.'), 'Modification impossible.');
    }
    const row = data as Record<string, unknown>;
    return {
      id: String(row.id),
      userId: authUser.id,
      category: row.category as MadovaMemoryItem['category'],
      label: String(row.label),
      value: String(row.value),
      source: (row.source as MadovaMemoryItem['source']) || 'user',
      createdAt: String(row.created_at || nowIso),
      updatedAt: String(row.updated_at || nowIso),
    };
  },

  async deleteMadovaMemory(id: string): Promise<void> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);
    await supabase.from('madova_memories').delete().eq('id', id).eq('user_id', authUser.id);
  },

  async clearMadovaMemories(): Promise<void> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);
    await supabase.from('madova_memories').delete().eq('user_id', authUser.id);
  },

  async exportFullAccountData(madovaThreads: MadovaThread[]): Promise<{
    exportedAt: string;
    user: PublicUserProfile;
    dailyLogs: DailyLogEntry[];
    madovaPreferences: MadovaPreferencesInput;
    madovaThreads: MadovaThread[];
    lessonProgress: Record<string, LessonProgressEntry>;
    supportTickets: SupportTicketRecord[];
    summary: {
      dailyLogsCount: number;
      madovaThreadsCount: number;
      lessonsTrackedCount: number;
      supportTicketsCount: number;
    };
  }> {
    const authUser = await getAuthenticatedSupabaseUser();
    if (!authUser) throw new SupabaseServiceError('Session expirée.', 401);

    const [user, dailyLogs, lessonProgress, supportTickets] = await Promise.all([
      fetchSupabaseUserProfile(authUser),
      this.getDailyLogs(),
      this.getLessonProgress(),
      this.getSupportTickets(),
    ]);

    return {
      exportedAt: new Date().toISOString(),
      user,
      dailyLogs,
      madovaPreferences: user.madovaPreferences || DEFAULT_MADOVA_PREFERENCES,
      madovaThreads,
      lessonProgress,
      supportTickets,
      summary: {
        dailyLogsCount: dailyLogs.length,
        madovaThreadsCount: madovaThreads.length,
        lessonsTrackedCount: Object.keys(lessonProgress).length,
        supportTicketsCount: supportTickets.length,
      },
    };
  },
};
