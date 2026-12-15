import type {
  RegisterInput,
  LoginInput,
  ForgotPasswordInput,
  ResetPasswordInput,
  CycleProfileInput,
  FinalSetupInput,
} from '../shared/validation';
import type { PublicUserProfile } from '../types/onboarding';

export class ApiError extends Error {
  status: number;
  fieldErrors?: Record<string, string[] | undefined>;

  constructor(
    message: string,
    status: number,
    fieldErrors?: Record<string, string[] | undefined>
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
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

export const cycleaApi = {
  checkHealth() {
    return requestJson<{ status: string; service: string }>('/api/health');
  },

  register(data: RegisterInput) {
    return requestJson<{ token: string; user: PublicUserProfile }>('/api/auth/register', {
      method: 'POST',
      body: data,
    });
  },

  login(data: LoginInput) {
    return requestJson<{ token: string; user: PublicUserProfile }>('/api/auth/login', {
      method: 'POST',
      body: data,
    });
  },

  forgotPassword(data: ForgotPasswordInput) {
    return requestJson<{ message: string }>('/api/auth/forgot-password', {
      method: 'POST',
      body: data,
    });
  },

  resetPassword(data: ResetPasswordInput) {
    return requestJson<{ message: string }>('/api/auth/reset-password', {
      method: 'POST',
      body: data,
    });
  },

  getSession(token: string) {
    return requestJson<{ user: PublicUserProfile }>('/api/auth/session', {
      token,
    });
  },

  logout(token: string) {
    return requestJson<{ ok: boolean }>('/api/auth/logout', {
      method: 'POST',
      token,
    });
  },

  saveCycleProfile(token: string, data: CycleProfileInput) {
    return requestJson<{ user: PublicUserProfile }>('/api/onboarding/profile', {
      method: 'PUT',
      body: data,
      token,
    });
  },

  completeOnboarding(token: string, data: FinalSetupInput) {
    return requestJson<{ user: PublicUserProfile }>('/api/onboarding/complete', {
      method: 'PUT',
      body: data,
      token,
    });
  },

  exportUserData(token: string) {
    return requestJson<{ exportedAt: string; user: PublicUserProfile }>(
      '/api/onboarding/export',
      { token }
    );
  },
};
