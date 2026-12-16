import { supabase } from '../lib/supabase';
import {
  supabaseAuthService,
  supabaseDataService,
  SupabaseServiceError,
} from './supabaseData';
import type {
  RegisterInput,
  LoginInput,
  ForgotPasswordInput,
  ResetPasswordInput,
  CycleProfileInput,
  CycleHistoryEntryInput,
  FinalSetupInput,
  DailyLogInput,
  MadovaPreferencesInput,
  MadovaChatInput,
  MadovaThreadUpdateInput,
  MadovaFeedbackInput,
  MadovaMemoryCreateInput,
  MadovaMemoryUpdateInput,
  LessonProgressInput,
  AccountProfileUpdateInput,
  ChangePasswordInput,
  AppPreferencesInput,
  SupportTicketInput,
  DeleteAccountInput,
} from '../shared/validation';
import type { AccountSessionRecord, PublicUserProfile } from '../types/onboarding';
import type {
  DailyLogEntry,
  LessonProgressEntry,
  MadovaMemoryItem,
  MadovaMessage,
  MadovaStateResponse,
  MadovaThread,
  SupportTicketRecord,
} from '../types/app';

export class ApiError extends Error {
  status: number;
  fieldErrors?: Record<string, string[] | undefined>;
  code?: string;

  constructor(
    message: string,
    status: number,
    fieldErrors?: Record<string, string[] | undefined>,
    code?: string
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
    this.code = code;
  }
}

function wrapSupabaseCall<T>(fn: () => Promise<T>): Promise<T> {
  return fn().catch((err) => {
    if (err instanceof ApiError) throw err;
    if (err instanceof SupabaseServiceError) {
      throw new ApiError(err.message, err.status, undefined, err.code);
    }
    const msg = err instanceof Error ? err.message : 'Une erreur inattendue est survenue.';
    throw new ApiError(msg, 400);
  });
}

async function requestJson<T>(
  url: string,
  options: {
    method?: string;
    body?: unknown;
    token?: string | null;
  } = {}
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
  };
  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (options.token) {
    headers['Authorization'] = `Bearer ${options.token}`;
  }

  const response = await fetch(url, {
    method: options.method || 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  let payload: Record<string, unknown> = {};
  try {
    payload = (await response.json()) as Record<string, unknown>;
  } catch {
    payload = {};
  }

  if (!response.ok) {
    const message =
      typeof payload.error === 'string'
        ? payload.error
        : 'Une erreur inattendue est survenue.';
    const fieldErrors = payload.fieldErrors as
      | Record<string, string[] | undefined>
      | undefined;
    throw new ApiError(message, response.status, fieldErrors);
  }

  return payload as T;
}

async function getFreshSupabaseAccessToken(fallbackToken: string): Promise<string> {
  try {
    const { data } = await supabase.auth.getSession();
    return data.session?.access_token || fallbackToken;
  } catch {
    return fallbackToken;
  }
}

export const cycleaApi = {
  checkHealth() {
    return requestJson<{ status: string; service: string }>('/api/health');
  },

  register(data: RegisterInput) {
    return wrapSupabaseCall(() => supabaseAuthService.signUpWithEmail(data));
  },

  login(data: LoginInput) {
    return wrapSupabaseCall(() => supabaseAuthService.loginWithEmail(data));
  },

  forgotPassword(data: ForgotPasswordInput) {
    return wrapSupabaseCall(() => supabaseAuthService.sendPasswordResetEmail(data.email));
  },

  async resetPassword(data: ResetPasswordInput) {
    return wrapSupabaseCall(async () => {
      await supabaseAuthService.verifyRecoveryOtp(data.email, data.code);
      await supabaseAuthService.updateRecoveryPassword(data.newPassword);
      return {
        message: 'Mot de passe mis à jour. Vous pouvez maintenant vous connecter.',
      };
    });
  },

  async updateRecoveryPassword(newPassword: string) {
    return wrapSupabaseCall(async () => {
      await supabaseAuthService.updateRecoveryPassword(newPassword);
      return {
        message: 'Votre nouveau mot de passe a été enregistré.',
      };
    });
  },

  async logout(_token: string) {
    return wrapSupabaseCall(async () => {
      await supabaseAuthService.signOut();
      return { ok: true };
    });
  },

  async saveCycleProfile(_token: string, data: CycleProfileInput) {
    return wrapSupabaseCall(async () => {
      const user = await supabaseDataService.saveCycleProfile(data);
      return { user };
    });
  },

  async completeOnboarding(_token: string, data: FinalSetupInput) {
    return wrapSupabaseCall(async () => {
      const user = await supabaseDataService.completeOnboarding(data);
      return { user };
    });
  },

  async exportUserData(token: string) {
    return wrapSupabaseCall(async () => {
      const full = await this.exportFullAccountData(token);
      return {
        exportedAt: full.exportedAt,
        user: full.user,
      };
    });
  },

  // Phase 2: Ce Mois (Supabase RLS `daily_logs`)
  async getCycleLogs(_token: string) {
    return wrapSupabaseCall(async () => {
      const logs = await supabaseDataService.getDailyLogs();
      return { logs };
    });
  },

  async upsertDailyLog(_token: string, data: DailyLogInput) {
    return wrapSupabaseCall(async () => {
      const log = await supabaseDataService.upsertDailyLog(data);
      return { log };
    });
  },

  async deleteDailyLog(_token: string, date: string) {
    return wrapSupabaseCall(async () => {
      await supabaseDataService.deleteDailyLog(date);
      return { ok: true, date };
    });
  },

  async clearAllDailyLogs(_token: string) {
    return wrapSupabaseCall(async () => {
      await supabaseDataService.clearAllDailyLogs();
      return { ok: true };
    });
  },

  async getCycleHistory(_token: string) {
    return wrapSupabaseCall(async () => {
      const history = await supabaseDataService.getCycleHistory();
      return { history };
    });
  },

  async addCycleHistoryEntry(_token: string, data: CycleHistoryEntryInput) {
    return wrapSupabaseCall(async () => {
      const entry = await supabaseDataService.addCycleHistoryEntry(data);
      return { entry };
    });
  },

  async deleteCycleHistoryEntry(_token: string, id: string) {
    return wrapSupabaseCall(async () => {
      await supabaseDataService.deleteCycleHistoryEntry(id);
      return { ok: true, id };
    });
  },

  // Phase 2 & V2: Madova (verified Supabase JWT -> /api/madova/* + Supabase RLS prefs/memories)
  async getMadovaState(token: string) {
    const jwt = await getFreshSupabaseAccessToken(token);
    return requestJson<MadovaStateResponse>('/api/madova/state', { token: jwt });
  },

  async saveMadovaPreferences(token: string, prefs: MadovaPreferencesInput) {
    const jwt = await getFreshSupabaseAccessToken(token);
    await supabaseDataService.saveMadovaPreferences(prefs).catch(() => undefined);
    return requestJson<{ preferences: MadovaPreferencesInput }>('/api/madova/preferences', {
      method: 'PUT',
      body: prefs,
      token: jwt,
    });
  },

  async sendMadovaMessage(token: string, data: MadovaChatInput) {
    const jwt = await getFreshSupabaseAccessToken(token);
    return requestJson<{
      thread: MadovaThread;
      reply: MadovaMessage;
      historySaved: boolean;
      learnedMemories?: MadovaMemoryItem[];
    }>('/api/madova/chat', {
      method: 'POST',
      body: data,
      token: jwt,
    });
  },

  async streamMadovaMessage(
    token: string,
    data: MadovaChatInput,
    callbacks: {
      signal?: AbortSignal;
      onStart?: (payload: { threadId: string; userMessage: MadovaMessage }) => void;
      onDelta?: (chunk: string) => void;
      onDone?: (payload: {
        thread: MadovaThread;
        reply: MadovaMessage;
        historySaved: boolean;
        learnedMemories?: MadovaMemoryItem[];
      }) => void;
    }
  ): Promise<void> {
    const jwt = await getFreshSupabaseAccessToken(token);
    const response = await fetch('/api/madova/chat/stream', {
      method: 'POST',
      headers: {
        Accept: 'text/event-stream',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${jwt}`,
      },
      body: JSON.stringify(data),
      signal: callbacks.signal,
    });

    if (!response.ok) {
      let errMsg = 'Madova ne peut pas répondre pour le moment.';
      try {
        const json = (await response.json()) as { error?: string };
        if (json.error) errMsg = json.error;
      } catch {
        // Ignore parse error
      }
      throw new ApiError(errMsg, response.status);
    }

    const reader = response.body?.getReader();
    if (!reader) {
      throw new ApiError('Flux de réponse indisponible.', 502);
    }

    const decoder = new TextDecoder();
    let buffer = '';

    const dispatchBlock = (block: string) => {
      const lines = block.split('\n');
      let eventType = 'message';
      const dataLines: string[] = [];
      for (const line of lines) {
        if (line.startsWith('event:')) {
          eventType = line.slice(6).trim();
        } else if (line.startsWith('data:')) {
          dataLines.push(line.slice(5).trim());
        }
      }
      if (dataLines.length === 0) return;
      const raw = dataLines.join('\n');
      let parsed: Record<string, unknown> = {};
      try {
        parsed = JSON.parse(raw) as Record<string, unknown>;
      } catch {
        return;
      }

      if (eventType === 'start') {
        callbacks.onStart?.(
          parsed as unknown as { threadId: string; userMessage: MadovaMessage }
        );
      } else if (eventType === 'delta') {
        if (typeof parsed.text === 'string') {
          callbacks.onDelta?.(parsed.text);
        }
      } else if (eventType === 'done') {
        callbacks.onDone?.(
          parsed as unknown as {
            thread: MadovaThread;
            reply: MadovaMessage;
            historySaved: boolean;
            learnedMemories?: MadovaMemoryItem[];
          }
        );
      } else if (eventType === 'error') {
        throw new ApiError(
          typeof parsed.error === 'string'
            ? parsed.error
            : 'Madova ne parvient pas à répondre pour le moment.',
          typeof parsed.status === 'number' ? parsed.status : 502
        );
      }
    };

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const chunks = buffer.split('\n\n');
      buffer = chunks.pop() || '';
      for (const block of chunks) {
        if (block.trim()) {
          dispatchBlock(block);
        }
      }
    }
    if (buffer.trim()) {
      dispatchBlock(buffer);
    }
  },

  async updateMadovaThread(token: string, threadId: string, data: MadovaThreadUpdateInput) {
    const jwt = await getFreshSupabaseAccessToken(token);
    return requestJson<{ thread: MadovaThread }>(`/api/madova/threads/${threadId}`, {
      method: 'PATCH',
      body: data,
      token: jwt,
    });
  },

  async submitMadovaFeedback(
    token: string,
    threadId: string,
    messageId: string,
    data: MadovaFeedbackInput
  ) {
    const jwt = await getFreshSupabaseAccessToken(token);
    return requestJson<{ thread: MadovaThread }>(
      `/api/madova/threads/${threadId}/messages/${messageId}/feedback`,
      {
        method: 'POST',
        body: data,
        token: jwt,
      }
    );
  },

  async clearMadovaHistory(token: string) {
    const jwt = await getFreshSupabaseAccessToken(token);
    return requestJson<{ ok: boolean }>('/api/madova/threads', {
      method: 'DELETE',
      token: jwt,
    });
  },

  async deleteMadovaThread(token: string, threadId: string) {
    const jwt = await getFreshSupabaseAccessToken(token);
    return requestJson<{ ok: boolean }>(`/api/madova/threads/${threadId}`, {
      method: 'DELETE',
      token: jwt,
    });
  },

  // Madova Individual Memory
  async getMadovaMemories(token: string) {
    const jwt = await getFreshSupabaseAccessToken(token);
    return requestJson<{ memories: MadovaMemoryItem[] }>('/api/madova/memories', {
      token: jwt,
    });
  },

  async createMadovaMemory(token: string, data: MadovaMemoryCreateInput) {
    const jwt = await getFreshSupabaseAccessToken(token);
    return requestJson<{ memory: MadovaMemoryItem }>('/api/madova/memories', {
      method: 'POST',
      body: data,
      token: jwt,
    });
  },

  async updateMadovaMemory(token: string, memoryId: string, data: MadovaMemoryUpdateInput) {
    const jwt = await getFreshSupabaseAccessToken(token);
    return requestJson<{ memory: MadovaMemoryItem }>(`/api/madova/memories/${memoryId}`, {
      method: 'PATCH',
      body: data,
      token: jwt,
    });
  },

  async deleteMadovaMemory(token: string, memoryId: string) {
    const jwt = await getFreshSupabaseAccessToken(token);
    return requestJson<{ ok: boolean }>(`/api/madova/memories/${memoryId}`, {
      method: 'DELETE',
      token: jwt,
    });
  },

  async clearMadovaMemories(token: string) {
    const jwt = await getFreshSupabaseAccessToken(token);
    return requestJson<{ ok: boolean }>('/api/madova/memories', {
      method: 'DELETE',
      token: jwt,
    });
  },

  // Phase 2: Leçon (Supabase RLS)
  async getLessonProgress(_token: string) {
    return wrapSupabaseCall(async () => {
      const progress = await supabaseDataService.getLessonProgress();
      return { progress };
    });
  },

  async updateLessonProgress(_token: string, data: LessonProgressInput) {
    return wrapSupabaseCall(() => supabaseDataService.updateLessonProgress(data));
  },

  async clearLessonProgress(_token: string) {
    return wrapSupabaseCall(async () => {
      await supabaseDataService.clearLessonProgress();
      return { ok: true };
    });
  },

  // Phase 2: Paramètres (Supabase Auth + RLS)
  async updateAccountProfile(token: string, data: AccountProfileUpdateInput) {
    return wrapSupabaseCall(async () => {
      const { user } = await supabaseDataService.updateAccountProfile(data);
      const freshToken = await getFreshSupabaseAccessToken(token);
      return { user, token: freshToken };
    });
  },

  async changePassword(token: string, data: ChangePasswordInput) {
    return wrapSupabaseCall(async () => {
      const res = await supabaseDataService.changePassword(data);
      const freshToken = await getFreshSupabaseAccessToken(token);
      return { token: freshToken, message: res.message };
    });
  },

  async getAccountSessions(_token: string): Promise<{ sessions: AccountSessionRecord[] }> {
    return wrapSupabaseCall(async () => {
      const sessions = await supabaseDataService.getAccountSessions();
      return { sessions };
    });
  },

  async revokeOtherSessions(token: string) {
    return wrapSupabaseCall(async () => {
      const res = await supabaseDataService.revokeOtherSessions();
      const freshToken = await getFreshSupabaseAccessToken(token);
      return {
        token: freshToken,
        sessions: res.sessions,
        message: res.message,
      };
    });
  },

  async updateAppPreferences(_token: string, data: AppPreferencesInput) {
    return wrapSupabaseCall(async () => {
      const user = await supabaseDataService.updateAppPreferences(data);
      return { user };
    });
  },

  async exportFullAccountData(token: string) {
    return wrapSupabaseCall(async () => {
      let threads: MadovaThread[] = [];
      try {
        const state = await this.getMadovaState(token);
        threads = state.threads;
      } catch {
        threads = [];
      }
      return supabaseDataService.exportFullAccountData(threads);
    });
  },

  async getSupportTickets(_token: string) {
    return wrapSupabaseCall(async () => {
      const tickets = await supabaseDataService.getSupportTickets();
      return { tickets };
    });
  },

  async submitSupportTicket(_token: string, data: SupportTicketInput) {
    return wrapSupabaseCall(async () => {
      const ticket = await supabaseDataService.submitSupportTicket(data);
      return { ticket };
    });
  },

  async deleteAccount(token: string, data: DeleteAccountInput) {
    return wrapSupabaseCall(async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user || !user.email) {
        throw new SupabaseServiceError('Session expirée.', 401);
      }

      // Re-verify password before clearing user-owned data
      const verify = await supabase.auth.signInWithPassword({
        email: user.email,
        password: data.password,
      });
      if (verify.error) {
        throw new SupabaseServiceError('Mot de passe incorrect. Suppression annulée.', 401);
      }

      await Promise.allSettled([
        supabaseDataService.clearAllDailyLogs(),
        supabaseDataService.clearLessonProgress(),
        supabaseDataService.clearMadovaMemories(),
        this.clearMadovaHistory(token),
        supabase.from('cycle_profiles').delete().eq('user_id', user.id),
        supabase.from('notification_settings').delete().eq('user_id', user.id),
        supabase.from('privacy_consents').delete().eq('user_id', user.id),
        supabase.from('madova_preferences').delete().eq('user_id', user.id),
        supabase.from('support_tickets').delete().eq('user_id', user.id),
      ]);

      await supabase.auth.signOut();
      return { deleted: true };
    });
  },
};
