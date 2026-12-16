import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import type { AccountSessionRecord } from './src/types/onboarding.ts';
import { stripMadovaFormatting } from './src/shared/madovaRichText.ts';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from './src/shared/supabaseConfig.ts';
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  cycleProfileSchema,
  finalSetupSchema,
  dailyLogSchema,
  isoDateRegex,
  madovaPreferencesSchema,
  madovaChatSchema,
  madovaThreadUpdateSchema,
  madovaFeedbackSchema,
  madovaMemoryCreateSchema,
  madovaMemoryUpdateSchema,
  lessonProgressSchema,
  accountProfileUpdateSchema,
  changePasswordSchema,
  appPreferencesSchema,
  supportTicketSchema,
  deleteAccountSchema,
  type AppearanceSettingsInput,
  type AppLanguage,
  type CycleProfileInput,
  type FinalSetupInput,
  type LocaleSettingsInput,
  type MadovaMemoryCategory,
  type MadovaPreferencesInput,
  type NotificationsSettingsInput,
  type PrivacyConsentsInput,
} from './src/shared/validation.ts';
import type {
  DailyLogEntry,
  LessonProgressEntry,
  MadovaMemoryItem,
  MadovaMessage,
  MadovaThread,
  SupportTicketRecord,
} from './src/types/app.ts';

dotenv.config();

interface StoredUser {
  id: string;
  firstName: string;
  lastName?: string;
  birthDate?: string;
  avatarDataUrl?: string | null;
  email: string;
  passwordHash: string;
  passwordSalt: string;
  tokenVersion: number;
  acceptedPrivacyAt: string;
  createdAt: string;
  updatedAt: string;
  onboardingCompleted: boolean;
  language?: AppLanguage;
  cycleProfile: CycleProfileInput | null;
  finalSetup: FinalSetupInput | null;
  dailyLogs?: Record<string, DailyLogEntry>;
  madovaPreferences?: MadovaPreferencesInput;
  madovaThreads?: MadovaThread[];
  madovaMemories?: MadovaMemoryItem[];
  lessonProgress?: Record<string, LessonProgressEntry>;
  supportTickets?: SupportTicketRecord[];
  notificationSettings?: NotificationsSettingsInput;
  appearanceSettings?: AppearanceSettingsInput;
  localeSettings?: LocaleSettingsInput;
  privacyConsents?: PrivacyConsentsInput;
  sessions?: AccountSessionRecord[];
  resetCodeHash: string | null;
  resetCodeExpiresAt: number | null;
  resetAttempts: number;
}

interface StoreData {
  users: StoredUser[];
}

interface TokenPayload {
  sub: string;
  email: string;
  ver: number;
  sid?: string;
  iat: number;
  exp: number;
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
  language: AppLanguage;
  cycleProfile: CycleProfileInput | null;
  finalSetup: FinalSetupInput | null;
  madovaPreferences: MadovaPreferencesInput;
  notificationSettings: NotificationsSettingsInput;
  appearanceSettings: AppearanceSettingsInput;
  localeSettings: LocaleSettingsInput;
  privacyConsents: PrivacyConsentsInput;
}

const DEFAULT_MADOVA_PREFS: MadovaPreferencesInput = {
  shareCycleProfile: true,
  shareDailyLogs: true,
  sharePersonalNotes: false,
  saveHistory: true,
  memoryEnabled: true,
  responseStyle: 'balanced',
  preferredTone: 'warm',
  customFocus: '',
};

const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const RESET_TTL_MS = 15 * 60 * 1000; // 15 minutes
const MAX_RESET_ATTEMPTS = 5;

function getSessionSecret(): string {
  const configured = process.env.SESSION_SECRET;
  if (configured && configured.trim().length >= 32) {
    return configured.trim();
  }
  return runtimeFallbackSecret;
}

const runtimeFallbackSecret = crypto.randomBytes(32).toString('hex');

function resolveStorePath(customDataDir?: string): { dataDir: string; storeFile: string } {
  const baseDir = path.resolve(customDataDir || path.join(process.cwd(), '.data'));
  const target = path.resolve(baseDir, 'cyclea-store.json');
  if (!target.startsWith(baseDir + path.sep)) {
    throw new Error('Invalid store path');
  }
  return { dataDir: baseDir, storeFile: target };
}

class JsonStore {
  private readonly dataDir: string;
  private readonly storeFile: string;
  private writeQueue: Promise<void> = Promise.resolve();

  constructor(customDataDir?: string) {
    const resolved = resolveStorePath(customDataDir);
    this.dataDir = resolved.dataDir;
    this.storeFile = resolved.storeFile;
  }

  async read(): Promise<StoreData> {
    try {
      const raw = await fs.readFile(this.storeFile, 'utf8');
      const parsed = JSON.parse(raw) as StoreData;
      if (!parsed || !Array.isArray(parsed.users)) {
        return { users: [] };
      }
      return parsed;
    } catch (error: unknown) {
      const code = (error as NodeJS.ErrnoException)?.code;
      if (code === 'ENOENT') {
        return { users: [] };
      }
      throw error;
    }
  }

  async mutate<T>(fn: (data: StoreData) => T | Promise<T>): Promise<T> {
    const task = this.writeQueue.then(async () => {
      await fs.mkdir(this.dataDir, { recursive: true, mode: 0o700 });
      const data = await this.read();
      const result = await fn(data);
      const tempFile = path.resolve(this.dataDir, `cyclea-store.${crypto.randomUUID()}.tmp`);
      if (!tempFile.startsWith(this.dataDir + path.sep)) {
        throw new Error('Invalid temp store path');
      }
      await fs.writeFile(tempFile, JSON.stringify(data, null, 2), { encoding: 'utf8', mode: 0o600 });
      await fs.rename(tempFile, this.storeFile);
      return result;
    });
    this.writeQueue = task.then(
      () => undefined,
      () => undefined
    );
    return task;
  }
}

function hashPassword(password: string, salt?: string): { salt: string; hash: string } {
  const usedSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, usedSalt, 64).toString('hex');
  return { salt: usedSalt, hash: derived };
}

function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  const { hash } = hashPassword(password, salt);
  const actualBuf = Buffer.from(hash, 'hex');
  const expectedBuf = Buffer.from(expectedHash, 'hex');
  if (actualBuf.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(actualBuf, expectedBuf);
}

function signToken(user: StoredUser, sessionId?: string): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const payload: TokenPayload = {
    sub: user.id,
    email: user.email,
    ver: user.tokenVersion,
    sid: sessionId,
    iat: nowSec,
    exp: nowSec + TOKEN_TTL_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

function summarizeDeviceLabel(userAgent?: string): string {
  if (!userAgent) return 'Session Web CYCLEA';
  const ua = userAgent.toLowerCase();
  const osLabel = ua.includes('android')
    ? 'Android'
    : ua.includes('iphone') || ua.includes('ipad')
    ? 'iOS'
    : ua.includes('mac')
    ? 'macOS'
    : ua.includes('windows')
    ? 'Windows'
    : 'Navigateur';
  const browserLabel = ua.includes('edg')
    ? 'Edge'
    : ua.includes('chrome')
    ? 'Chrome'
    : ua.includes('firefox')
    ? 'Firefox'
    : ua.includes('safari')
    ? 'Safari'
    : 'Client HTTP';
  return `${browserLabel} · ${osLabel}`;
}

function verifyToken(token: string): TokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature) return null;
  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
  const sigBuf = Buffer.from(signature, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8')) as TokenPayload;
    if (!parsed || typeof parsed.sub !== 'string' || typeof parsed.exp !== 'number') {
      return null;
    }
    if (Math.floor(Date.now() / 1000) >= parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function hashResetCode(code: string): string {
  return crypto.createHash('sha256').update(code.trim().toUpperCase()).digest('hex');
}

function toPublicUser(user: StoredUser): PublicUserProfile {
  const fs = user.finalSetup;
  const lang: AppLanguage = user.language || 'fr';
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName || '',
    birthDate: user.birthDate || '',
    avatarDataUrl: user.avatarDataUrl ?? null,
    email: user.email,
    acceptedPrivacyAt: user.acceptedPrivacyAt,
    createdAt: user.createdAt,
    onboardingCompleted: user.onboardingCompleted,
    language: lang,
    cycleProfile: user.cycleProfile,
    finalSetup: fs,
    madovaPreferences: { ...DEFAULT_MADOVA_PREFS, ...(user.madovaPreferences || {}) },
    notificationSettings: user.notificationSettings || {
      notificationsEnabled: fs?.notificationsEnabled ?? false,
      notificationPermission: fs?.notificationPermission ?? 'default',
      reminderTime: fs?.reminderTime ?? '09:00',
      periodReminder: true,
      periodReminderDaysBefore: 2,
      dailyTrackingReminder: true,
      madovaReminder: false,
      lessonReminder: false,
    },
    appearanceSettings: user.appearanceSettings || {
      themeMode: fs?.themeMode ?? 'auto',
      textScale: 'normal',
      reducedMotion: false,
      highContrast: false,
    },
    localeSettings: user.localeSettings || {
      language: lang,
      dateFormat: 'dd/mm/yyyy',
      timeFormat: '24h',
    },
    privacyConsents: user.privacyConsents || {
      localDraftSyncEnabled: fs?.localDraftSyncEnabled ?? true,
      productImprovementOptIn: false,
    },
  };
}

function buildMadovaSystemContext(user: StoredUser, prefs: MadovaPreferencesInput): {
  contextBlock: string;
  contextUsed: string[];
} {
  const contextUsed: string[] = [];
  const lines: string[] = [];

  if (prefs.shareCycleProfile && user.cycleProfile) {
    contextUsed.push('Repères de cycle');
    const cp = user.cycleProfile;
    lines.push(
      `Profil de cycle de ${user.firstName}: objectif="${cp.goal}", régularité="${cp.regularity}", ` +
        `dernières règles="${!cp.deferLastPeriodDate && cp.lastPeriodDate ? cp.lastPeriodDate : 'non renseigné'}", ` +
        `durée cycle="${!cp.deferCycleLength && cp.cycleLengthDays ? `${cp.cycleLengthDays} j` : 'non renseignée'}", ` +
        `durée règles="${!cp.deferPeriodLength && cp.periodLengthDays ? `${cp.periodLengthDays} j` : 'non renseignée'}".`
    );
  }

  if (prefs.shareDailyLogs && user.dailyLogs) {
    const recentLogs = Object.values(user.dailyLogs)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 14);
    if (recentLogs.length > 0) {
      contextUsed.push(`Journal (${recentLogs.length} jour${recentLogs.length > 1 ? 's' : ''})`);
      lines.push('Dernières saisies quotidiennes réelles :');
      for (const entry of recentLogs) {
        const notePart =
          prefs.sharePersonalNotes && entry.notes
            ? `, note="${entry.notes.replaceAll('"', "'")}"`
            : '';
        const energyText =
          typeof entry.energy === 'number' ? `${entry.energy}/5` : 'non renseignée';
        lines.push(
          `- ${entry.date}: flux=${entry.flow}, humeur=${entry.mood}, énergie=${energyText}, ` +
            `sommeil=${entry.sleepQuality}/5 (${entry.sleepHours}h), douleur=${entry.painLevel}/5, ` +
            `symptômes=[${entry.symptoms.join(', ') || 'aucun'}]${notePart}`
        );
      }
      if (prefs.sharePersonalNotes && recentLogs.some((l) => Boolean(l.notes))) {
        contextUsed.push('Notes personnelles');
      }
    }
  }

  if (prefs.customFocus?.trim()) {
    contextUsed.push('Préférence de suivi');
    lines.push(`Priorité exprimée par l'utilisatrice : ${prefs.customFocus.trim()}`);
  }

  if (prefs.memoryEnabled !== false) {
    const ownedMemories = (user.madovaMemories || []).filter((m) => m.userId === user.id);
    if (ownedMemories.length > 0) {
      contextUsed.push(`Mémoire individuelle (${ownedMemories.length})`);
      lines.push('Mémoire individuelle autorisée de cette utilisatrice (strictement privée) :');
      for (const mem of ownedMemories.slice(0, 20)) {
        lines.push(`- [${mem.category}] ${mem.label} : ${mem.value}`);
      }
    }
  }

  if (contextUsed.length === 0) {
    contextUsed.push('Mode discret sans contexte partagé');
  }

  return {
    contextBlock: lines.length > 0 ? lines.join('\n') : 'Aucune donnée personnelle partagée pour cette session.',
    contextUsed,
  };
}

function buildMadovaPromptPayload(params: {
  user: StoredUser;
  prefs: MadovaPreferencesInput;
  existingThread?: MadovaThread;
  message: string;
  regenerate?: boolean;
}) {
  const { user, prefs, existingThread, message, regenerate } = params;
  const { contextBlock, contextUsed } = buildMadovaSystemContext(user, prefs);
  const langInstruction =
    user.language === 'en'
      ? 'Respond warmly and clearly in English.'
      : 'Réponds chaleureusement, sobrement et clairement en français.';

  const styleInstruction =
    prefs.responseStyle === 'concise'
      ? '- Format court et synthétique : 2 à 3 phrases directes.'
      : prefs.responseStyle === 'detailed'
      ? '- Format structuré et approfondi : explique avec nuance en 5 à 7 phrases ou points clairs.'
      : '- Garde des réponses structurées, apaisantes, concises (3 à 6 phrases ou quelques repères clairs).';

  const toneInstruction =
    prefs.preferredTone === 'gentle'
      ? '- Ton très doux, rassurant et enveloppant, sans brusquer.'
      : prefs.preferredTone === 'direct'
      ? '- Ton clair, pragmatique et structuré, allant droit à l’essentiel.'
      : '- Ton bienveillant, naturel et humain, proche d’une écoute attentive.';

  const systemInstruction = [
    'Tu es Madova, l’espace d’écoute et d’éclairage personnel intégré à CYCLEA, dédié à la santé féminine et au bien-être.',
    langInstruction,
    'Règles impératives :',
    '- Ne pose jamais de diagnostic médical et n’invente aucune prédiction médicale certaine.',
    '- Distingue clairement les faits réellement enregistrés par l’utilisatrice des hypothèses générales.',
    '- Appuie-toi uniquement sur les données réellement transmises ci-dessous. Si une donnée manque, dis-le avec douceur sans inventer.',
    '- Évite de reposer plusieurs fois des questions dont la réponse figure déjà dans le contexte ou dans la mémoire individuelle.',
    '- Propose des explications pédagogiques, des repères d’observation et indique quand consulter un professionnel de santé (médecin, gynécologue, sage-femme) en cas de douleur intense ou de symptôme inhabituel.',
    '- Mise en scène typographique intelligente (à doser avec sobriété) : alterne texte courant clair et 1 à 3 mises en relief précises grâce aux balises suivantes, sans jamais surcharger ni baliser un paragraphe entier :',
    '  • [[editorial:COULEUR]]phrase clé ou idée phare[[/editorial]] pour agrandir une courte phrase avec élégance (ex. 1 fois max par réponse).',
    '  • [[big:COULEUR]]passage important[[/big]] pour créer une hiérarchie visuelle douce sur une phrase repère.',
    '  • [[hl:COULEUR]]mots importants[[/hl]] pour souligner 2 à 5 mots essentiels avec une couleur Cyclea.',
    '  • COULEUR doit être STRICTEMENT choisie parmi : glacier, sky, lavender, rose, bright_rose, pearl. N’utilise jamais de HTML ni de Markdown gras (**).',
    styleInstruction,
    toneInstruction,
    '',
    'Contexte autorisé par l’utilisatrice :',
    contextBlock,
  ].join('\n');

  let baseMessages = existingThread?.messages || [];
  let effectiveMessage = message;
  if (regenerate && baseMessages.length > 0) {
    const trimmed = [...baseMessages];
    while (trimmed.length > 0 && trimmed[trimmed.length - 1].role === 'madova') {
      trimmed.pop();
    }
    const lastUser = trimmed[trimmed.length - 1];
    if (lastUser && lastUser.role === 'user') {
      effectiveMessage = lastUser.content;
      baseMessages = trimmed.slice(0, -1);
    } else {
      baseMessages = trimmed;
    }
  }

  const historyLines = baseMessages
    .slice(-10)
    .map(
      (m) =>
        `${m.role === 'user' ? 'Utilisatrice' : 'Madova'}: ${stripMadovaFormatting(m.content)}`
    );

  const promptInput = [
    ...(historyLines.length > 0 ? ['Historique récent de cet échange :', ...historyLines, ''] : []),
    `Question actuelle : ${effectiveMessage}`,
  ].join('\n');

  return {
    systemInstruction,
    promptInput,
    contextUsed,
    effectiveMessage,
    trimmedBaseMessages: baseMessages,
  };
}

export type MadovaGenerator = (params: {
  systemInstruction: string;
  input: string;
}) => Promise<string>;

export type MadovaStreamGenerator = (params: {
  systemInstruction: string;
  input: string;
  signal?: AbortSignal;
  onDelta: (chunk: string) => void;
}) => Promise<string>;

export type MadovaMemoryCandidate = {
  category: MadovaMemoryCategory;
  label: string;
  value: string;
};

export type MadovaMemoryExtractor = (params: {
  userMessage: string;
  assistantReply: string;
  existingMemories: MadovaMemoryItem[];
}) => Promise<MadovaMemoryCandidate[]>;

async function defaultGeminiMadovaGenerator(params: {
  systemInstruction: string;
  input: string;
}): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const error = new Error(
      'Clé GEMINI_API_KEY absente sur le serveur. Configurez la clé dans les secrets pour activer Madova.'
    ) as Error & { statusCode?: number };
    error.statusCode = 503;
    throw error;
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const interaction = await ai.interactions.create({
    model: 'gemini-4-hydrogen',
    input: params.input,
    system_instruction: params.systemInstruction,
    store: false,
  });

  const text = interaction.output_text?.trim();
  if (!text) {
    const error = new Error('Madova n’a pas retourné de réponse exploitable.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 502;
    throw error;
  }
  return text;
}

async function defaultGeminiMadovaStreamGenerator(params: {
  systemInstruction: string;
  input: string;
  signal?: AbortSignal;
  onDelta: (chunk: string) => void;
}): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const error = new Error(
      'Clé GEMINI_API_KEY absente sur le serveur. Configurez la clé dans les secrets pour activer Madova.'
    ) as Error & { statusCode?: number };
    error.statusCode = 503;
    throw error;
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const stream = await ai.interactions.create({
    model: 'gemini-4-hydrogen',
    input: params.input,
    system_instruction: params.systemInstruction,
    stream: true,
    store: false,
  });

  let fullText = '';
  for await (const event of stream) {
    if (params.signal?.aborted) {
      break;
    }
    if (
      event.event_type === 'step.delta' &&
      event.delta &&
      event.delta.type === 'text' &&
      event.delta.text
    ) {
      fullText += event.delta.text;
      params.onDelta(event.delta.text);
    }
  }

  return fullText.trim();
}

function extractExplicitSafePreferences(userMessage: string): MadovaMemoryCandidate[] {
  const results: MadovaMemoryCandidate[] = [];
  const lower = userMessage.toLowerCase();

  if (/\b(tutoie-moi|tu peux me tutoyer)\b/i.test(lower)) {
    results.push({
      category: 'communication',
      label: 'Formule de proximité',
      value: 'Préfère le tutoiement dans les échanges',
    });
  } else if (/\b(vouvoie-moi|préfère le vouvoiement)\b/i.test(lower)) {
    results.push({
      category: 'communication',
      label: 'Formule de proximité',
      value: 'Préfère le vouvoiement dans les échanges',
    });
  }

  if (/\b(réponds-moi court|réponses courtes|sois brève|sois bref|en bref)\b/i.test(lower)) {
    results.push({
      category: 'preference',
      label: 'Format souhaité',
      value: 'Préfère des réponses courtes et directes',
    });
  } else if (/\b(réponse détaillée|explique en détail|approfondis)\b/i.test(lower)) {
    results.push({
      category: 'preference',
      label: 'Format souhaité',
      value: 'Apprécie les explications détaillées et structurées',
    });
  }

  if (/\b(parle-moi en anglais|in english please)\b/i.test(lower)) {
    results.push({
      category: 'communication',
      label: 'Langue d’échange',
      value: 'Souhaite communiquer en anglais',
    });
  }

  return results;
}

async function defaultGeminiMemoryExtractor(params: {
  userMessage: string;
  assistantReply: string;
  existingMemories: MadovaMemoryItem[];
}): Promise<MadovaMemoryCandidate[]> {
  const deterministic = extractExplicitSafePreferences(params.userMessage);
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return deterministic;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      system_instruction:
        'Tu extrais uniquement des préférences durables de communication ou objectifs généraux de bien-être explicitement formulés par l’utilisatrice. ' +
        'N’enregistre JAMAIS de données médicales sensibles, de diagnostics, ni de suppositions. Si rien de pertinent n’est formulé, retourne [].',
      input: [
        `Mémoires existantes: ${params.existingMemories.map((m) => `${m.label}: ${m.value}`).join(' | ') || 'aucune'}`,
        `Message utilisatrice: ${params.userMessage}`,
      ].join('\n'),
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              category: {
                type: 'string',
                enum: ['preference', 'communication', 'personal_context', 'wellbeing_goal'],
              },
              label: { type: 'string' },
              value: { type: 'string' },
            },
            required: ['category', 'label', 'value'],
          },
        },
      },
    });
    const raw = interaction.output_text?.trim() || '[]';
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      const validated: MadovaMemoryCandidate[] = [];
      for (const item of parsed.slice(0, 3)) {
        const res = madovaMemoryCreateSchema.safeParse(item);
        if (res.success) {
          validated.push(res.data);
        }
      }
      return [...deterministic, ...validated].slice(0, 3);
    }
  } catch {
    // Non-fatal fallback to deterministic safe preference extraction
  }
  return deterministic;
}

export function createCycleaApp(options?: {
  dataDir?: string;
  madovaGenerator?: MadovaGenerator;
  madovaStreamGenerator?: MadovaStreamGenerator;
  madovaMemoryExtractor?: MadovaMemoryExtractor;
}) {
  const app = express();
  const store = new JsonStore(options?.dataDir);
  const runMadova = options?.madovaGenerator || defaultGeminiMadovaGenerator;
  const runMadovaStream: MadovaStreamGenerator =
    options?.madovaStreamGenerator ||
    (options?.madovaGenerator
      ? async ({ systemInstruction, input, signal, onDelta }) => {
          const text = await options.madovaGenerator!({ systemInstruction, input });
          if (signal?.aborted) return '';
          const parts = text.match(/\S+\s*/g) || [text];
          for (const part of parts) {
            if (signal?.aborted) break;
            onDelta(part);
          }
          return text;
        }
      : defaultGeminiMadovaStreamGenerator);
  const extractMemories: MadovaMemoryExtractor =
    options?.madovaMemoryExtractor ||
    (options?.madovaGenerator || options?.madovaStreamGenerator
      ? async ({ userMessage }) => extractExplicitSafePreferences(userMessage)
      : defaultGeminiMemoryExtractor);

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '450kb' }));

  const authAttempts = new Map<string, { count: number; resetAt: number }>();
  function checkRateLimit(req: express.Request, res: express.Response, next: express.NextFunction) {
    const key = req.ip || 'unknown';
    const now = Date.now();
    const record = authAttempts.get(key);
    if (!record || now > record.resetAt) {
      authAttempts.set(key, { count: 1, resetAt: now + 5 * 60 * 1000 });
      next();
      return;
    }
    if (record.count >= 30) {
      res.status(429).json({
        error: 'Trop de tentatives. Veuillez patienter quelques minutes avant de réessayer.',
      });
      return;
    }
    record.count += 1;
    next();
  }

  async function verifySupabaseJwtUser(token: string): Promise<StoredUser | null> {
    if (!token || token.split('.').length !== 3) return null;
    try {
      const authRes = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${token}`,
        },
      });
      if (!authRes.ok) return null;
      const sbUser = (await authRes.json()) as {
        id?: string;
        email?: string;
        created_at?: string;
        user_metadata?: Record<string, unknown>;
      };
      if (!sbUser?.id) return null;

      const userId = sbUser.id;
      const meta = sbUser.user_metadata || {};
      const firstName =
        (typeof meta.first_name === 'string' && meta.first_name.trim()) ||
        (typeof meta.given_name === 'string' && meta.given_name.trim()) ||
        (typeof meta.full_name === 'string' && meta.full_name.trim().split(/\s+/)[0]) ||
        (sbUser.email ? sbUser.email.split('@')[0] : 'CYCLEA');

      // Read RLS-scoped user cycle_profiles & daily_logs using the user's own Bearer JWT
      const rlsHeaders = {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${token}`,
      };
      const [cpRes, logsRes, prefsRes] = await Promise.allSettled([
        fetch(`${SUPABASE_URL}/rest/v1/cycle_profiles?select=*&limit=1`, { headers: rlsHeaders }),
        fetch(`${SUPABASE_URL}/rest/v1/daily_logs?select=*&limit=30`, { headers: rlsHeaders }),
        fetch(`${SUPABASE_URL}/rest/v1/madova_preferences?select=*&limit=1`, { headers: rlsHeaders }),
      ]);

      let sbCycleProfile: CycleProfileInput | null = null;
      if (cpRes.status === 'fulfilled' && cpRes.value.ok) {
        const rows = (await cpRes.value.json()) as Record<string, unknown>[];
        const row = rows[0];
        if (row) {
          sbCycleProfile = {
            goal: (row.goal as CycleProfileInput['goal']) || 'track_periods',
            deferLastPeriodDate: Boolean(row.defer_last_period_date ?? !row.last_period_date),
            lastPeriodDate: String(row.last_period_date ?? ''),
            deferCycleLength: Boolean(row.defer_cycle_length ?? row.cycle_length_days === null),
            cycleLengthDays:
              typeof row.cycle_length_days === 'number' ? row.cycle_length_days : null,
            deferPeriodLength: Boolean(row.defer_period_length ?? row.period_length_days === null),
            periodLengthDays:
              typeof row.period_length_days === 'number' ? row.period_length_days : null,
            regularity: (row.regularity as CycleProfileInput['regularity']) || 'unknown',
            deferredAll: Boolean(row.deferred_all ?? false),
          };
        }
      }

      let sbDailyLogs: Record<string, DailyLogEntry> | null = null;
      if (logsRes.status === 'fulfilled' && logsRes.value.ok) {
        const rows = (await logsRes.value.json()) as Record<string, unknown>[];
        const moodMap: Record<string, DailyLogEntry['mood']> = {
          very_good: 'happy',
          good: 'calm',
          neutral: 'sensitive',
          low: 'tired',
          very_low: 'stressed',
          happy: 'happy',
          calm: 'calm',
          sensitive: 'sensitive',
          tired: 'tired',
          stressed: 'stressed',
        };
        sbDailyLogs = {};
        for (const r of rows) {
          const d = String(r.log_date || '');
          if (!d) continue;
          const rawFlow = String(r.flow_intensity || 'none');
          const flow: DailyLogEntry['flow'] =
            rawFlow === 'light' || rawFlow === 'medium' || rawFlow === 'heavy'
              ? rawFlow
              : rawFlow === 'spotting'
              ? 'light'
              : 'none';
          const rawEnergy = r.energy_level;
          const energy =
            typeof rawEnergy === 'number' && Number.isInteger(rawEnergy) && rawEnergy >= 1 && rawEnergy <= 5
              ? rawEnergy
              : null;
          sbDailyLogs[d] = {
            date: d,
            flow,
            symptoms: Array.isArray(r.symptoms) ? (r.symptoms as DailyLogEntry['symptoms']) : [],
            mood: moodMap[String(r.mood || '')] || 'calm',
            energy,
            sleepQuality: 3,
            sleepHours: 7.5,
            painLevel: typeof r.pain_level === 'number' ? r.pain_level : 0,
            notes: String(r.notes ?? ''),
            updatedAt: String(r.updated_at || r.created_at || new Date().toISOString()),
          };
        }
      }

      let sbPrefs: MadovaPreferencesInput | null = null;
      if (prefsRes.status === 'fulfilled' && prefsRes.value.ok) {
        const rows = (await prefsRes.value.json()) as Record<string, unknown>[];
        const r = rows[0];
        if (r) {
          sbPrefs = {
            shareCycleProfile: Boolean(r.share_cycle_profile ?? true),
            shareDailyLogs: Boolean(r.share_daily_logs ?? true),
            sharePersonalNotes: Boolean(r.share_personal_notes ?? false),
            saveHistory: Boolean(r.save_history ?? true),
            memoryEnabled: Boolean(r.memory_enabled ?? true),
            responseStyle:
              (r.response_style as MadovaPreferencesInput['responseStyle']) || 'balanced',
            preferredTone: (r.preferred_tone as MadovaPreferencesInput['preferredTone']) || 'warm',
            customFocus: String(r.custom_focus ?? ''),
          };
        }
      }

      const nowIso = new Date().toISOString();
      const user = await store.mutate((data) => {
        let target = data.users.find((u) => u.id === userId);
        if (!target) {
          target = {
            id: userId,
            firstName,
            lastName: '',
            birthDate: '',
            avatarDataUrl: null,
            email: (sbUser.email || '').toLowerCase(),
            passwordHash: '',
            passwordSalt: '',
            tokenVersion: 1,
            acceptedPrivacyAt: nowIso,
            createdAt: sbUser.created_at || nowIso,
            updatedAt: nowIso,
            onboardingCompleted: Boolean(meta.onboarding_completed),
            language: (['fr', 'ln', 'en', 'sw', 'kg', 'lua'] as const).includes(meta.language as 'fr')
              ? (meta.language as 'fr' | 'ln' | 'en' | 'sw' | 'kg' | 'lua')
              : 'fr',
            cycleProfile: sbCycleProfile,
            finalSetup: null,
            dailyLogs: sbDailyLogs || {},
            madovaPreferences: sbPrefs || DEFAULT_MADOVA_PREFS,
            madovaThreads: [],
            madovaMemories: [],
            lessonProgress: {},
            supportTickets: [],
            sessions: [],
            resetCodeHash: null,
            resetCodeExpiresAt: null,
            resetAttempts: 0,
          };
          data.users.push(target);
        } else {
          target.firstName = firstName;
          if (sbUser.email) target.email = sbUser.email.toLowerCase();
          if (sbCycleProfile) target.cycleProfile = sbCycleProfile;
          if (sbDailyLogs) target.dailyLogs = sbDailyLogs;
          if (sbPrefs) target.madovaPreferences = sbPrefs;
          if (
            typeof meta.language === 'string' &&
            (['fr', 'ln', 'en', 'sw', 'kg', 'lua'] as const).includes(meta.language as 'fr')
          ) {
            target.language = meta.language as 'fr' | 'ln' | 'en' | 'sw' | 'kg' | 'lua';
          }
          target.updatedAt = nowIso;
        }
        return target;
      });
      return user;
    } catch {
      return null;
    }
  }

  async function requireAuth(
    req: express.Request,
    res: express.Response
  ): Promise<{ user: StoredUser; sessionId?: string } | null> {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Authentification requise.' });
      return null;
    }
    const token = authHeader.slice(7).trim();
    const payload = verifyToken(token);
    if (payload) {
      const data = await store.read();
      const user = data.users.find((u) => u.id === payload.sub);
      if (!user || user.tokenVersion !== payload.ver) {
        res.status(401).json({ error: 'Session révoquée. Veuillez vous reconnecter.' });
        return null;
      }
      return { user, sessionId: payload.sid };
    }

    // Fallback: verify genuine Supabase Auth JWT
    const sbUser = await verifySupabaseJwtUser(token);
    if (!sbUser) {
      res.status(401).json({ error: 'Session expirée ou invalide. Veuillez vous reconnecter.' });
      return null;
    }
    return { user: sbUser };
  }

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'cyclea-onboarding-api' });
  });

  app.post('/api/auth/register', checkRateLimit, async (req, res) => {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Données d’inscription invalides.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const { firstName, email, password } = parsed.data;
    const sessionId = crypto.randomUUID();
    const deviceLabel = summarizeDeviceLabel(req.headers['user-agent']);
    try {
      const outcome = await store.mutate((data) => {
        const existing = data.users.find((u) => u.email === email);
        if (existing) {
          return { conflict: true as const };
        }
        const { salt, hash } = hashPassword(password);
        const nowIso = new Date().toISOString();
        const newUser: StoredUser = {
          id: crypto.randomUUID(),
          firstName,
          lastName: '',
          birthDate: '',
          avatarDataUrl: null,
          email,
          passwordHash: hash,
          passwordSalt: salt,
          tokenVersion: 1,
          acceptedPrivacyAt: nowIso,
          createdAt: nowIso,
          updatedAt: nowIso,
          onboardingCompleted: false,
          language: 'fr',
          cycleProfile: null,
          finalSetup: null,
          dailyLogs: {},
          madovaPreferences: DEFAULT_MADOVA_PREFS,
          madovaThreads: [],
          lessonProgress: {},
          supportTickets: [],
          sessions: [
            {
              id: sessionId,
              deviceLabel,
              createdAt: nowIso,
              lastActiveAt: nowIso,
            },
          ],
          resetCodeHash: null,
          resetCodeExpiresAt: null,
          resetAttempts: 0,
        };
        data.users.push(newUser);
        return { conflict: false as const, user: newUser };
      });

      if (outcome.conflict) {
        res.status(409).json({
          error: 'Un compte existe déjà avec cette adresse e-mail.',
        });
        return;
      }

      const token = signToken(outcome.user, sessionId);
      res.status(201).json({
        token,
        user: toPublicUser(outcome.user),
      });
    } catch (err) {
      console.error('Register error:', err);
      res.status(500).json({ error: 'Erreur interne lors de la création du compte.' });
    }
  });

  app.post('/api/auth/login', checkRateLimit, async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Identifiants invalides.',
      });
      return;
    }

    const { email, password } = parsed.data;
    const sessionId = crypto.randomUUID();
    const deviceLabel = summarizeDeviceLabel(req.headers['user-agent']);
    try {
      const outcome = await store.mutate((data) => {
        const user = data.users.find((u) => u.email === email);
        if (!user || !verifyPassword(password, user.passwordSalt, user.passwordHash)) {
          return null;
        }
        const nowIso = new Date().toISOString();
        if (!user.sessions) user.sessions = [];
        user.sessions.unshift({
          id: sessionId,
          deviceLabel,
          createdAt: nowIso,
          lastActiveAt: nowIso,
        });
        user.sessions = user.sessions.slice(0, 8);
        return user;
      });

      if (!outcome) {
        res.status(401).json({
          error: 'Adresse e-mail ou mot de passe incorrect.',
        });
        return;
      }

      const token = signToken(outcome, sessionId);
      res.json({
        token,
        user: toPublicUser(outcome),
      });
    } catch (err) {
      console.error('Login error:', err);
      res.status(500).json({ error: 'Impossible de vérifier vos identifiants pour le moment.' });
    }
  });

  app.post('/api/auth/forgot-password', checkRateLimit, async (req, res) => {
    const parsed = forgotPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Adresse e-mail invalide.',
      });
      return;
    }

    const { email } = parsed.data;
    try {
      const code = crypto.randomInt(100000, 999999).toString();
      const matched = await store.mutate((data) => {
        const user = data.users.find((u) => u.email === email);
        if (!user) return false;
        user.resetCodeHash = hashResetCode(code);
        user.resetCodeExpiresAt = Date.now() + RESET_TTL_MS;
        user.resetAttempts = 0;
        user.updatedAt = new Date().toISOString();
        return true;
      });

      if (matched && process.env.NODE_ENV !== 'production') {
        console.info(`[CYCLEA DEV RESET] Code de réinitialisation pour ${email}: ${code}`);
      }

      res.json({
        message:
          'Si un compte correspond à cette adresse e-mail, un code de vérification à usage unique valable 15 minutes a été préparé.',
      });
    } catch (err) {
      console.error('Forgot password error:', err);
      res.status(500).json({ error: 'Erreur lors de la préparation de la réinitialisation.' });
    }
  });

  app.post('/api/auth/reset-password', checkRateLimit, async (req, res) => {
    const parsed = resetPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Données de réinitialisation invalides.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const { email, code, newPassword } = parsed.data;
    try {
      const outcome = await store.mutate((data) => {
        const user = data.users.find((u) => u.email === email);
        if (!user || !user.resetCodeHash || !user.resetCodeExpiresAt) {
          return { status: 'invalid' as const };
        }
        if (Date.now() > user.resetCodeExpiresAt) {
          user.resetCodeHash = null;
          user.resetCodeExpiresAt = null;
          return { status: 'expired' as const };
        }
        if (user.resetAttempts >= MAX_RESET_ATTEMPTS) {
          return { status: 'locked' as const };
        }
        const providedHash = hashResetCode(code);
        const a = Buffer.from(providedHash, 'hex');
        const b = Buffer.from(user.resetCodeHash, 'hex');
        if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
          user.resetAttempts += 1;
          return { status: 'invalid' as const };
        }
        const { salt, hash } = hashPassword(newPassword);
        user.passwordSalt = salt;
        user.passwordHash = hash;
        user.tokenVersion += 1;
        user.resetCodeHash = null;
        user.resetCodeExpiresAt = null;
        user.resetAttempts = 0;
        user.updatedAt = new Date().toISOString();
        return { status: 'ok' as const };
      });

      if (outcome.status === 'locked') {
        res.status(429).json({
          error: 'Nombre maximal de tentatives atteint. Demandez un nouveau code.',
        });
        return;
      }
      if (outcome.status === 'expired') {
        res.status(400).json({
          error: 'Ce code de vérification a expiré. Veuillez en demander un nouveau.',
        });
        return;
      }
      if (outcome.status !== 'ok') {
        res.status(400).json({
          error: 'Code de vérification invalide ou expiré.',
        });
        return;
      }

      res.json({
        message: 'Mot de passe mis à jour. Vous pouvez maintenant vous connecter.',
      });
    } catch (err) {
      console.error('Reset password error:', err);
      res.status(500).json({ error: 'Impossible de réinitialiser le mot de passe.' });
    }
  });

  app.get('/api/auth/session', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    res.json({ user: toPublicUser(auth.user) });
  });

  app.post('/api/auth/logout', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (target) {
        target.tokenVersion += 1;
        target.sessions = [];
        target.updatedAt = new Date().toISOString();
      }
    });
    res.json({ ok: true });
  });

  app.put('/api/onboarding/profile', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const parsed = cycleProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Informations de cycle invalides.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const updated = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target) return null;
      target.cycleProfile = parsed.data;
      target.updatedAt = new Date().toISOString();
      return toPublicUser(target);
    });

    if (!updated) {
      res.status(404).json({ error: 'Compte introuvable.' });
      return;
    }
    res.json({ user: updated });
  });

  app.put('/api/onboarding/complete', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const parsed = finalSetupSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Préférences finales invalides.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const updated = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target) return null;
      target.finalSetup = parsed.data;
      target.onboardingCompleted = true;
      target.updatedAt = new Date().toISOString();
      return toPublicUser(target);
    });

    if (!updated) {
      res.status(404).json({ error: 'Compte introuvable.' });
      return;
    }
    res.json({ user: updated });
  });

  app.get('/api/onboarding/export', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const { user } = auth;
    res.json({
      exportedAt: new Date().toISOString(),
      user: toPublicUser(user),
      dailyLogs: Object.values(user.dailyLogs || {}).sort((a, b) => b.date.localeCompare(a.date)),
      madovaThreads: user.madovaThreads || [],
      lessonProgress: user.lessonProgress || {},
    });
  });

  // =========================================================
  // PHASE 2 : CE MOIS — SUIVI QUOTIDIEN RÉEL
  // =========================================================

  app.get('/api/cycle/logs', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const logs = Object.values(auth.user.dailyLogs || {}).sort((a, b) => b.date.localeCompare(a.date));
    res.json({ logs });
  });

  app.put('/api/cycle/logs/:date', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const dateParam = req.params.date;
    if (!isoDateRegex.test(dateParam)) {
      res.status(400).json({ error: 'Format de date invalide (attendu AAAA-MM-JJ).' });
      return;
    }

    const parsed = dailyLogSchema.safeParse({ ...req.body, date: dateParam });
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Données quotidiennes invalides.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const entry: DailyLogEntry = {
      ...parsed.data,
      updatedAt: new Date().toISOString(),
    };

    const saved = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target) return null;
      if (!target.dailyLogs) target.dailyLogs = {};
      target.dailyLogs[dateParam] = entry;
      target.updatedAt = entry.updatedAt;
      return entry;
    });

    if (!saved) {
      res.status(404).json({ error: 'Compte introuvable.' });
      return;
    }
    res.json({ log: saved });
  });

  app.delete('/api/cycle/logs', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target) return;
      target.dailyLogs = {};
      target.updatedAt = new Date().toISOString();
    });
    res.json({ ok: true });
  });

  app.delete('/api/cycle/logs/:date', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const dateParam = req.params.date;
    if (!isoDateRegex.test(dateParam)) {
      res.status(400).json({ error: 'Format de date invalide.' });
      return;
    }

    await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target || !target.dailyLogs) return;
      delete target.dailyLogs[dateParam];
      target.updatedAt = new Date().toISOString();
    });

    res.json({ ok: true, date: dateParam });
  });

  // =========================================================
  // PHASE 2 & V2 : MADOVA — COMPAGNE, STREAMING, MÉMOIRE & ISOLATION
  // =========================================================

  async function applyLearnedMemories(
    userId: string,
    candidates: MadovaMemoryCandidate[]
  ): Promise<MadovaMemoryItem[]> {
    if (candidates.length === 0) return [];
    const nowIso = new Date().toISOString();
    return store.mutate((data) => {
      const target = data.users.find((u) => u.id === userId);
      if (!target) return [];
      const prefs = { ...DEFAULT_MADOVA_PREFS, ...(target.madovaPreferences || {}) };
      if (prefs.memoryEnabled === false) return [];
      if (!target.madovaMemories) target.madovaMemories = [];

      const createdOrUpdated: MadovaMemoryItem[] = [];
      for (const cand of candidates) {
        const normLabel = cand.label.trim().toLowerCase();
        const existingIdx = target.madovaMemories.findIndex(
          (m) => m.userId === userId && m.category === cand.category && m.label.trim().toLowerCase() === normLabel
        );
        if (existingIdx >= 0) {
          const updated: MadovaMemoryItem = {
            ...target.madovaMemories[existingIdx],
            value: cand.value.trim(),
            updatedAt: nowIso,
          };
          target.madovaMemories[existingIdx] = updated;
          createdOrUpdated.push(updated);
        } else {
          const item: MadovaMemoryItem = {
            id: crypto.randomUUID(),
            userId,
            category: cand.category,
            label: cand.label.trim(),
            value: cand.value.trim(),
            source: 'madova_learned',
            createdAt: nowIso,
            updatedAt: nowIso,
          };
          target.madovaMemories.unshift(item);
          createdOrUpdated.push(item);
        }
      }
      if (target.madovaMemories.length > 30) {
        target.madovaMemories = target.madovaMemories.slice(0, 30);
      }
      target.updatedAt = nowIso;
      return createdOrUpdated;
    });
  }

  app.get('/api/madova/state', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const ownedThreads = (auth.user.madovaThreads || [])
      .filter((t) => !t.userId || t.userId === auth.user.id)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    const ownedMemories = (auth.user.madovaMemories || [])
      .filter((m) => m.userId === auth.user.id)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

    res.json({
      preferences: { ...DEFAULT_MADOVA_PREFS, ...(auth.user.madovaPreferences || {}) },
      threads: ownedThreads,
      memories: ownedMemories,
    });
  });

  app.put('/api/madova/preferences', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const parsed = madovaPreferencesSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Préférences Madova invalides.',
      });
      return;
    }

    const prefs = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target) return null;
      target.madovaPreferences = {
        ...DEFAULT_MADOVA_PREFS,
        ...(target.madovaPreferences || {}),
        ...parsed.data,
      };
      target.updatedAt = new Date().toISOString();
      return target.madovaPreferences;
    });

    if (!prefs) {
      res.status(404).json({ error: 'Compte introuvable.' });
      return;
    }
    res.json({ preferences: prefs });
  });

  app.post('/api/madova/chat', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const { user } = auth;
    const parsed = madovaChatSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Message invalide.',
      });
      return;
    }

    const prefs: MadovaPreferencesInput = { ...DEFAULT_MADOVA_PREFS, ...(user.madovaPreferences || {}) };
    const existingThread = parsed.data.threadId
      ? (user.madovaThreads || []).find(
          (t) => t.id === parsed.data.threadId && (!t.userId || t.userId === user.id)
        )
      : undefined;

    if (parsed.data.threadId && !existingThread) {
      res.status(404).json({ error: 'Conversation introuvable pour ce compte.' });
      return;
    }

    const { systemInstruction, promptInput, contextUsed, effectiveMessage, trimmedBaseMessages } =
      buildMadovaPromptPayload({
        user,
        prefs,
        existingThread,
        message: parsed.data.message,
        regenerate: parsed.data.regenerate,
      });

    try {
      const replyText = await runMadova({
        systemInstruction,
        input: promptInput,
      });

      const nowIso = new Date().toISOString();
      const madovaMessage: MadovaMessage = {
        id: crypto.randomUUID(),
        role: 'madova',
        content: replyText,
        createdAt: new Date().toISOString(),
        contextUsed,
        feedback: null,
      };

      const nextMessages: MadovaMessage[] =
        parsed.data.regenerate && existingThread
          ? [
              ...trimmedBaseMessages,
              {
                id: crypto.randomUUID(),
                role: 'user',
                content: effectiveMessage,
                createdAt: nowIso,
              },
              madovaMessage,
            ]
          : [
              ...(existingThread?.messages || []),
              {
                id: crypto.randomUUID(),
                role: 'user',
                content: effectiveMessage,
                createdAt: nowIso,
              },
              madovaMessage,
            ];

      let savedThread: MadovaThread = existingThread
        ? {
            ...existingThread,
            userId: user.id,
            updatedAt: madovaMessage.createdAt,
            messages: nextMessages,
          }
        : {
            id: crypto.randomUUID(),
            userId: user.id,
            title:
              effectiveMessage.length > 52
                ? `${effectiveMessage.slice(0, 52)}…`
                : effectiveMessage,
            archived: false,
            createdAt: nowIso,
            updatedAt: madovaMessage.createdAt,
            messages: nextMessages,
          };

      if (prefs.saveHistory) {
        const persisted = await store.mutate((data) => {
          const target = data.users.find((u) => u.id === user.id);
          if (!target) return null;
          if (!target.madovaThreads) target.madovaThreads = [];
          const idx = target.madovaThreads.findIndex((t) => t.id === savedThread.id);
          if (idx >= 0) {
            target.madovaThreads[idx] = savedThread;
          } else {
            target.madovaThreads.unshift(savedThread);
            if (target.madovaThreads.length > 40) {
              target.madovaThreads = target.madovaThreads.slice(0, 40);
            }
          }
          target.updatedAt = madovaMessage.createdAt;
          return savedThread;
        });
        if (persisted) savedThread = persisted;
      }

      let learnedMemories: MadovaMemoryItem[] = [];
      if (prefs.memoryEnabled !== false && !parsed.data.regenerate) {
        const candidates = await extractMemories({
          userMessage: effectiveMessage,
          assistantReply: stripMadovaFormatting(replyText),
          existingMemories: (user.madovaMemories || []).filter((m) => m.userId === user.id),
        });
        learnedMemories = await applyLearnedMemories(user.id, candidates);
      }

      res.json({
        thread: savedThread,
        reply: madovaMessage,
        historySaved: prefs.saveHistory,
        learnedMemories,
      });
    } catch (err: unknown) {
      const e = err as Error & { statusCode?: number; status?: number };
      const status = e.statusCode || (typeof e.status === 'number' ? e.status : 502);
      res.status(status).json({
        error:
          e.message ||
          'Madova ne parvient pas à répondre pour le moment. Vérifiez la connexion ou réessayez.',
      });
    }
  });

  app.post('/api/madova/chat/stream', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const { user } = auth;
    const parsed = madovaChatSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Message invalide.',
      });
      return;
    }

    const prefs: MadovaPreferencesInput = { ...DEFAULT_MADOVA_PREFS, ...(user.madovaPreferences || {}) };
    const existingThread = parsed.data.threadId
      ? (user.madovaThreads || []).find(
          (t) => t.id === parsed.data.threadId && (!t.userId || t.userId === user.id)
        )
      : undefined;

    if (parsed.data.threadId && !existingThread) {
      res.status(404).json({ error: 'Conversation introuvable pour ce compte.' });
      return;
    }

    const { systemInstruction, promptInput, contextUsed, effectiveMessage, trimmedBaseMessages } =
      buildMadovaPromptPayload({
        user,
        prefs,
        existingThread,
        message: parsed.data.message,
        regenerate: parsed.data.regenerate,
      });

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const writeEvent = (event: string, data: unknown) => {
      if (res.writableEnded) return;
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    };

    const abortController = new AbortController();
    let clientClosed = false;
    req.on('close', () => {
      clientClosed = true;
      abortController.abort();
    });

    const nowIso = new Date().toISOString();
    const threadId = existingThread?.id || crypto.randomUUID();
    const userMessage: MadovaMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: effectiveMessage,
      createdAt: nowIso,
    };

    writeEvent('start', { threadId, userMessage });

    let accumulated = '';
    try {
      const fullText = await runMadovaStream({
        systemInstruction,
        input: promptInput,
        signal: abortController.signal,
        onDelta: (chunk) => {
          accumulated += chunk;
          writeEvent('delta', { text: chunk });
        },
      });

      const finalText = (fullText || accumulated).trim();
      const wasAborted = abortController.signal.aborted || clientClosed;

      if (!finalText && !wasAborted) {
        writeEvent('error', {
          error: 'Madova n’a pas retourné de réponse exploitable.',
          status: 502,
        });
        res.end();
        return;
      }

      const madovaMessage: MadovaMessage = {
        id: crypto.randomUUID(),
        role: 'madova',
        content: finalText || 'Génération interrompue avant le premier mot.',
        createdAt: new Date().toISOString(),
        contextUsed,
        feedback: null,
        aborted: wasAborted || undefined,
      };

      const nextMessages: MadovaMessage[] =
        parsed.data.regenerate && existingThread
          ? [...trimmedBaseMessages, userMessage, madovaMessage]
          : [...(existingThread?.messages || []), userMessage, madovaMessage];

      let savedThread: MadovaThread = existingThread
        ? {
            ...existingThread,
            userId: user.id,
            updatedAt: madovaMessage.createdAt,
            messages: nextMessages,
          }
        : {
            id: threadId,
            userId: user.id,
            title:
              effectiveMessage.length > 52
                ? `${effectiveMessage.slice(0, 52)}…`
                : effectiveMessage,
            archived: false,
            createdAt: nowIso,
            updatedAt: madovaMessage.createdAt,
            messages: nextMessages,
          };

      if (prefs.saveHistory && (!wasAborted || Boolean(finalText))) {
        const persisted = await store.mutate((data) => {
          const target = data.users.find((u) => u.id === user.id);
          if (!target) return null;
          if (!target.madovaThreads) target.madovaThreads = [];
          const idx = target.madovaThreads.findIndex((t) => t.id === savedThread.id);
          if (idx >= 0) {
            target.madovaThreads[idx] = savedThread;
          } else {
            target.madovaThreads.unshift(savedThread);
            if (target.madovaThreads.length > 40) {
              target.madovaThreads = target.madovaThreads.slice(0, 40);
            }
          }
          target.updatedAt = madovaMessage.createdAt;
          return savedThread;
        });
        if (persisted) savedThread = persisted;
      }

      let learnedMemories: MadovaMemoryItem[] = [];
      if (!wasAborted && prefs.memoryEnabled !== false && !parsed.data.regenerate) {
        const candidates = await extractMemories({
          userMessage: effectiveMessage,
          assistantReply: stripMadovaFormatting(finalText),
          existingMemories: (user.madovaMemories || []).filter((m) => m.userId === user.id),
        });
        learnedMemories = await applyLearnedMemories(user.id, candidates);
      }

      if (!clientClosed) {
        writeEvent('done', {
          thread: savedThread,
          reply: madovaMessage,
          historySaved: prefs.saveHistory,
          learnedMemories,
        });
      }
      res.end();
    } catch (err: unknown) {
      if (!clientClosed) {
        const e = err as Error & { statusCode?: number; status?: number };
        const status = e.statusCode || (typeof e.status === 'number' ? e.status : 502);
        writeEvent('error', {
          error:
            e.message ||
            'Madova ne parvient pas à répondre pour le moment. Vérifiez la connexion ou réessayez.',
          status,
        });
      }
      res.end();
    }
  });

  app.patch('/api/madova/threads/:id', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const parsed = madovaThreadUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Modification invalide.',
      });
      return;
    }

    const threadId = req.params.id;
    const updatedThread = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target || !target.madovaThreads) return null;
      const idx = target.madovaThreads.findIndex(
        (t) => t.id === threadId && (!t.userId || t.userId === auth.user.id)
      );
      if (idx < 0) return null;
      const current = target.madovaThreads[idx];
      const next: MadovaThread = {
        ...current,
        userId: auth.user.id,
        title: parsed.data.title ?? current.title,
        archived: parsed.data.archived ?? current.archived ?? false,
        updatedAt: new Date().toISOString(),
      };
      target.madovaThreads[idx] = next;
      target.updatedAt = next.updatedAt;
      return next;
    });

    if (!updatedThread) {
      res.status(404).json({ error: 'Conversation introuvable.' });
      return;
    }
    res.json({ thread: updatedThread });
  });

  app.post('/api/madova/threads/:threadId/messages/:messageId/feedback', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const parsed = madovaFeedbackSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Évaluation invalide.' });
      return;
    }

    const { threadId, messageId } = req.params;
    const updated = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target || !target.madovaThreads) return null;
      const tIdx = target.madovaThreads.findIndex(
        (t) => t.id === threadId && (!t.userId || t.userId === auth.user.id)
      );
      if (tIdx < 0) return null;
      const mIdx = target.madovaThreads[tIdx].messages.findIndex(
        (m) => m.id === messageId && m.role === 'madova'
      );
      if (mIdx < 0) return null;
      const nextMsg: MadovaMessage = {
        ...target.madovaThreads[tIdx].messages[mIdx],
        feedback: parsed.data.feedback,
      };
      target.madovaThreads[tIdx].messages[mIdx] = nextMsg;
      target.updatedAt = new Date().toISOString();
      return target.madovaThreads[tIdx];
    });

    if (!updated) {
      res.status(404).json({ error: 'Message introuvable.' });
      return;
    }
    res.json({ thread: updated });
  });

  app.delete('/api/madova/threads', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target) return;
      target.madovaThreads = [];
      target.updatedAt = new Date().toISOString();
    });
    res.json({ ok: true });
  });

  app.delete('/api/madova/threads/:id', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const threadId = req.params.id;
    const deleted = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target || !target.madovaThreads) return false;
      const exists = target.madovaThreads.some(
        (t) => t.id === threadId && (!t.userId || t.userId === auth.user.id)
      );
      if (!exists) return false;
      target.madovaThreads = target.madovaThreads.filter((t) => t.id !== threadId);
      target.updatedAt = new Date().toISOString();
      return true;
    });

    if (!deleted) {
      res.status(404).json({ error: 'Conversation introuvable.' });
      return;
    }
    res.json({ ok: true });
  });

  // =========================================================
  // MADOVA MÉMOIRE INDIVIDUELLE (ISOLATION PAR USER_ID)
  // =========================================================

  app.get('/api/madova/memories', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const memories = (auth.user.madovaMemories || [])
      .filter((m) => m.userId === auth.user.id)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    res.json({ memories });
  });

  app.post('/api/madova/memories', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const parsed = madovaMemoryCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Information de mémoire invalide.',
      });
      return;
    }

    const nowIso = new Date().toISOString();
    const item: MadovaMemoryItem = {
      id: crypto.randomUUID(),
      userId: auth.user.id,
      category: parsed.data.category,
      label: parsed.data.label,
      value: parsed.data.value,
      source: 'user',
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target) return;
      if (!target.madovaMemories) target.madovaMemories = [];
      target.madovaMemories.unshift(item);
      if (target.madovaMemories.length > 30) {
        target.madovaMemories = target.madovaMemories.slice(0, 30);
      }
      target.updatedAt = nowIso;
    });

    res.status(201).json({ memory: item });
  });

  app.patch('/api/madova/memories/:id', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const parsed = madovaMemoryUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Modification invalide.',
      });
      return;
    }

    const memoryId = req.params.id;
    const updated = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target || !target.madovaMemories) return null;
      const idx = target.madovaMemories.findIndex(
        (m) => m.id === memoryId && m.userId === auth.user.id
      );
      if (idx < 0) return null;
      const cur = target.madovaMemories[idx];
      const next: MadovaMemoryItem = {
        ...cur,
        category: parsed.data.category ?? cur.category,
        label: parsed.data.label ?? cur.label,
        value: parsed.data.value ?? cur.value,
        updatedAt: new Date().toISOString(),
      };
      target.madovaMemories[idx] = next;
      target.updatedAt = next.updatedAt;
      return next;
    });

    if (!updated) {
      res.status(404).json({ error: 'Mémoire introuvable.' });
      return;
    }
    res.json({ memory: updated });
  });

  app.delete('/api/madova/memories/:id', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const memoryId = req.params.id;
    const deleted = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target || !target.madovaMemories) return false;
      const exists = target.madovaMemories.some(
        (m) => m.id === memoryId && m.userId === auth.user.id
      );
      if (!exists) return false;
      target.madovaMemories = target.madovaMemories.filter((m) => m.id !== memoryId);
      target.updatedAt = new Date().toISOString();
      return true;
    });

    if (!deleted) {
      res.status(404).json({ error: 'Mémoire introuvable.' });
      return;
    }
    res.json({ ok: true });
  });

  app.delete('/api/madova/memories', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target) return;
      target.madovaMemories = [];
      target.updatedAt = new Date().toISOString();
    });
    res.json({ ok: true });
  });

  // =========================================================
  // PHASE 2 : LEÇON — PROGRESSION & FAVORIS PERSISTANTS
  // =========================================================

  app.get('/api/lessons/progress', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    res.json({ progress: auth.user.lessonProgress || {} });
  });

  app.put('/api/lessons/progress', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const parsed = lessonProgressSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Progression de leçon invalide.',
      });
      return;
    }

    const result = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target) return null;
      if (!target.lessonProgress) target.lessonProgress = {};
      const existing: LessonProgressEntry = target.lessonProgress[parsed.data.lessonId] || {
        lessonId: parsed.data.lessonId,
        favorite: false,
        completed: false,
        watchedSeconds: 0,
        lastOpenedAt: new Date().toISOString(),
      };
      const updated: LessonProgressEntry = {
        lessonId: parsed.data.lessonId,
        favorite: parsed.data.favorite ?? existing.favorite,
        completed: parsed.data.completed ?? existing.completed,
        watchedSeconds:
          typeof parsed.data.watchedSeconds === 'number'
            ? Math.max(existing.watchedSeconds, parsed.data.watchedSeconds)
            : existing.watchedSeconds,
        lastOpenedAt: new Date().toISOString(),
      };
      target.lessonProgress[parsed.data.lessonId] = updated;
      target.updatedAt = updated.lastOpenedAt;
      return { entry: updated, progress: target.lessonProgress };
    });

    if (!result) {
      res.status(404).json({ error: 'Compte introuvable.' });
      return;
    }
    res.json(result);
  });

  app.delete('/api/lessons/progress', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target) return;
      target.lessonProgress = {};
      target.updatedAt = new Date().toISOString();
    });
    res.json({ ok: true });
  });

  // =========================================================
  // PHASE 2 : PARAMÈTRES — PROFIL, SÉCURITÉ, SESSIONS, SUPPORT, SUPPRESSION
  // =========================================================

  app.put('/api/account/profile', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const parsed = accountProfileUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Profil invalide.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const outcome = await store.mutate((data) => {
      const conflict = data.users.find(
        (u) => u.email === parsed.data.email && u.id !== auth.user.id
      );
      if (conflict) {
        return { conflict: true as const };
      }
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target) {
        return { notFound: true as const };
      }
      target.firstName = parsed.data.firstName;
      if (parsed.data.lastName !== undefined) target.lastName = parsed.data.lastName;
      if (parsed.data.birthDate !== undefined) target.birthDate = parsed.data.birthDate;
      if (parsed.data.avatarDataUrl !== undefined) target.avatarDataUrl = parsed.data.avatarDataUrl;
      target.email = parsed.data.email;
      target.updatedAt = new Date().toISOString();
      return { conflict: false as const, notFound: false as const, target };
    });

    if ('conflict' in outcome && outcome.conflict) {
      res.status(409).json({ error: 'Cette adresse e-mail est déjà utilisée.' });
      return;
    }
    if ('notFound' in outcome && outcome.notFound) {
      res.status(404).json({ error: 'Compte introuvable.' });
      return;
    }

    const updatedUser = (outcome as { target: StoredUser }).target;
    const token = signToken(updatedUser, auth.sessionId);
    res.json({ user: toPublicUser(updatedUser), token });
  });

  app.post('/api/account/password', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const parsed = changePasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Mot de passe invalide.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const outcome = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target) return { status: 'not_found' as const };
      if (!verifyPassword(parsed.data.currentPassword, target.passwordSalt, target.passwordHash)) {
        return { status: 'wrong_password' as const };
      }
      const { salt, hash } = hashPassword(parsed.data.newPassword);
      target.passwordSalt = salt;
      target.passwordHash = hash;
      target.tokenVersion += 1;
      target.updatedAt = new Date().toISOString();
      return { status: 'ok' as const, target };
    });

    if (outcome.status === 'wrong_password') {
      res.status(401).json({ error: 'Le mot de passe actuel est incorrect.' });
      return;
    }
    if (outcome.status !== 'ok') {
      res.status(404).json({ error: 'Compte introuvable.' });
      return;
    }

    const token = signToken(outcome.target, auth.sessionId);
    res.json({
      token,
      message: 'Mot de passe mis à jour avec succès.',
    });
  });

  app.get('/api/account/sessions', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const list = (auth.user.sessions || []).map((s, idx) => ({
      ...s,
      isCurrent: auth.sessionId ? s.id === auth.sessionId : idx === 0,
    }));
    res.json({ sessions: list });
  });

  app.post('/api/account/sessions/revoke-others', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const nextSessionId = auth.sessionId || crypto.randomUUID();
    const deviceLabel = summarizeDeviceLabel(req.headers['user-agent']);

    const outcome = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target) return null;
      const nowIso = new Date().toISOString();
      target.tokenVersion += 1;
      const existingCurrent = (target.sessions || []).find((s) => s.id === nextSessionId);
      const retained: AccountSessionRecord = existingCurrent
        ? { ...existingCurrent, lastActiveAt: nowIso }
        : {
            id: nextSessionId,
            deviceLabel,
            createdAt: nowIso,
            lastActiveAt: nowIso,
          };
      target.sessions = [retained];
      target.updatedAt = nowIso;
      return { target, sessions: [{ ...retained, isCurrent: true }] };
    });

    if (!outcome) {
      res.status(404).json({ error: 'Compte introuvable.' });
      return;
    }

    const token = signToken(outcome.target, nextSessionId);
    res.json({
      token,
      sessions: outcome.sessions,
      message: 'Toutes les autres sessions ont été déconnectées.',
    });
  });

  app.put('/api/account/preferences', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const parsed = appPreferencesSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Préférences invalides.',
      });
      return;
    }

    const updated = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target) return null;
      const notif = parsed.data.notificationSettings;
      const appearance = parsed.data.appearanceSettings;
      const locale = parsed.data.localeSettings;
      const consents = parsed.data.privacyConsents;

      target.language = locale?.language ?? parsed.data.language;
      if (notif) target.notificationSettings = notif;
      if (appearance) target.appearanceSettings = appearance;
      if (locale) target.localeSettings = locale;
      if (consents) target.privacyConsents = consents;

      target.finalSetup = {
        themeMode: appearance?.themeMode ?? parsed.data.themeMode,
        notificationsEnabled: notif?.notificationsEnabled ?? parsed.data.notificationsEnabled,
        notificationPermission: notif?.notificationPermission ?? parsed.data.notificationPermission,
        reminderTime: notif?.reminderTime ?? parsed.data.reminderTime,
        biometricLockEnabled: parsed.data.biometricLockEnabled,
        biometricAvailable: target.finalSetup?.biometricAvailable ?? false,
        localDraftSyncEnabled: consents?.localDraftSyncEnabled ?? parsed.data.localDraftSyncEnabled,
        healthDataConsentConfirmed: target.finalSetup?.healthDataConsentConfirmed ?? true,
      };
      target.updatedAt = new Date().toISOString();
      return toPublicUser(target);
    });

    if (!updated) {
      res.status(404).json({ error: 'Compte introuvable.' });
      return;
    }
    res.json({ user: updated });
  });

  app.get('/api/account/export', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const { user } = auth;
    const dailyLogs = Object.values(user.dailyLogs || {}).sort((a, b) => b.date.localeCompare(a.date));
    const madovaThreads = (user.madovaThreads || []).filter((t) => !t.userId || t.userId === user.id);
    const madovaMemories = (user.madovaMemories || []).filter((m) => m.userId === user.id);
    const lessonProgress = user.lessonProgress || {};
    const supportTickets = user.supportTickets || [];
    res.json({
      exportedAt: new Date().toISOString(),
      user: toPublicUser(user),
      dailyLogs,
      madovaPreferences: { ...DEFAULT_MADOVA_PREFS, ...(user.madovaPreferences || {}) },
      madovaThreads,
      madovaMemories,
      lessonProgress,
      supportTickets,
      summary: {
        dailyLogsCount: dailyLogs.length,
        madovaThreadsCount: madovaThreads.length,
        madovaMemoriesCount: madovaMemories.length,
        lessonsTrackedCount: Object.keys(lessonProgress).length,
        supportTicketsCount: supportTickets.length,
      },
    });
  });

  app.get('/api/support/tickets', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    res.json({
      tickets: (auth.user.supportTickets || []).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    });
  });

  app.post('/api/support/ticket', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const parsed = supportTicketSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Demande d’assistance invalide.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const ticket: SupportTicketRecord = {
      id: crypto.randomUUID(),
      reference: `CYC-${crypto.randomInt(1000, 9999)}`,
      category: parsed.data.category,
      subject: parsed.data.subject,
      message: parsed.data.message,
      createdAt: new Date().toISOString(),
      status: 'received',
    };

    const saved = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === auth.user.id);
      if (!target) return null;
      if (!target.supportTickets) target.supportTickets = [];
      target.supportTickets.unshift(ticket);
      target.updatedAt = ticket.createdAt;
      return ticket;
    });

    if (!saved) {
      res.status(404).json({ error: 'Compte introuvable.' });
      return;
    }
    res.status(201).json({ ticket: saved });
  });

  app.delete('/api/account', async (req, res) => {
    const auth = await requireAuth(req, res);
    if (!auth) return;
    const parsed = deleteAccountSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Confirmation invalide.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const outcome = await store.mutate((data) => {
      const idx = data.users.findIndex((u) => u.id === auth.user.id);
      if (idx < 0) return 'not_found' as const;
      const target = data.users[idx];
      if (!verifyPassword(parsed.data.password, target.passwordSalt, target.passwordHash)) {
        return 'wrong_password' as const;
      }
      data.users.splice(idx, 1);
      return 'deleted' as const;
    });

    if (outcome === 'wrong_password') {
      res.status(401).json({ error: 'Mot de passe incorrect. Suppression annulée.' });
      return;
    }
    if (outcome !== 'deleted') {
      res.status(404).json({ error: 'Compte introuvable.' });
      return;
    }
    res.json({ deleted: true });
  });

  return app;
}

async function startServer() {
  const app = createCycleaApp();
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`CYCLEA server listening on http://0.0.0.0:${port}`);
  });
}

const currentFile = fileURLToPath(import.meta.url);
const isEntrypoint = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(currentFile);
if (isEntrypoint) {
  startServer().catch((err) => {
    console.error('Failed to start CYCLEA server:', err);
    process.exit(1);
  });
}
