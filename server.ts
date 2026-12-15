import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  cycleProfileSchema,
  finalSetupSchema,
  type CycleProfileInput,
  type FinalSetupInput,
} from './src/shared/validation.ts';

dotenv.config();

interface StoredUser {
  id: string;
  firstName: string;
  email: string;
  passwordHash: string;
  passwordSalt: string;
  tokenVersion: number;
  acceptedPrivacyAt: string;
  createdAt: string;
  updatedAt: string;
  onboardingCompleted: boolean;
  cycleProfile: CycleProfileInput | null;
  finalSetup: FinalSetupInput | null;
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
  iat: number;
  exp: number;
}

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

function signToken(user: StoredUser): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const payload: TokenPayload = {
    sub: user.id,
    email: user.email,
    ver: user.tokenVersion,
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
  return {
    id: user.id,
    firstName: user.firstName,
    email: user.email,
    acceptedPrivacyAt: user.acceptedPrivacyAt,
    createdAt: user.createdAt,
    onboardingCompleted: user.onboardingCompleted,
    cycleProfile: user.cycleProfile,
    finalSetup: user.finalSetup,
  };
}

export function createCycleaApp(options?: { dataDir?: string }) {
  const app = express();
  const store = new JsonStore(options?.dataDir);

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  // Simple in-memory rate limiter for auth endpoints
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

  async function requireAuth(
    req: express.Request,
    res: express.Response
  ): Promise<StoredUser | null> {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Authentification requise.' });
      return null;
    }
    const token = authHeader.slice(7).trim();
    const payload = verifyToken(token);
    if (!payload) {
      res.status(401).json({ error: 'Session expirée ou invalide. Veuillez vous reconnecter.' });
      return null;
    }
    const data = await store.read();
    const user = data.users.find((u) => u.id === payload.sub);
    if (!user || user.tokenVersion !== payload.ver) {
      res.status(401).json({ error: 'Session révoquée. Veuillez vous reconnecter.' });
      return null;
    }
    return user;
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
          email,
          passwordHash: hash,
          passwordSalt: salt,
          tokenVersion: 1,
          acceptedPrivacyAt: nowIso,
          createdAt: nowIso,
          updatedAt: nowIso,
          onboardingCompleted: false,
          cycleProfile: null,
          finalSetup: null,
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

      const token = signToken(outcome.user);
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
    try {
      const data = await store.read();
      const user = data.users.find((u) => u.email === email);
      if (!user || !verifyPassword(password, user.passwordSalt, user.passwordHash)) {
        res.status(401).json({
          error: 'Adresse e-mail ou mot de passe incorrect.',
        });
        return;
      }

      const token = signToken(user);
      res.json({
        token,
        user: toPublicUser(user),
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

      // Always return generic non-enumerating message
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
    const user = await requireAuth(req, res);
    if (!user) return;
    res.json({ user: toPublicUser(user) });
  });

  app.post('/api/auth/logout', async (req, res) => {
    const user = await requireAuth(req, res);
    if (!user) return;
    await store.mutate((data) => {
      const target = data.users.find((u) => u.id === user.id);
      if (target) {
        target.tokenVersion += 1;
        target.updatedAt = new Date().toISOString();
      }
    });
    res.json({ ok: true });
  });

  app.put('/api/onboarding/profile', async (req, res) => {
    const user = await requireAuth(req, res);
    if (!user) return;
    const parsed = cycleProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Informations de cycle invalides.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const updated = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === user.id);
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
    const user = await requireAuth(req, res);
    if (!user) return;
    const parsed = finalSetupSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Préférences finales invalides.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const updated = await store.mutate((data) => {
      const target = data.users.find((u) => u.id === user.id);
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
    const user = await requireAuth(req, res);
    if (!user) return;
    res.json({
      exportedAt: new Date().toISOString(),
      user: toPublicUser(user),
    });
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
