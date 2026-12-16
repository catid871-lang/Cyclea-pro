import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import { createCycleaApp } from '../server.ts';
import {
  madovaFeedbackSchema,
  madovaMemoryCreateSchema,
  madovaMemoryUpdateSchema,
  madovaThreadUpdateSchema,
} from '../src/shared/validation.ts';
import {
  CYCLEA_RICH_COLORS,
  parseMadovaRichSegments,
  stripMadovaFormatting,
} from '../src/shared/madovaRichText.ts';
import type { MadovaMemoryItem, MadovaStateResponse, MadovaThread } from '../src/types/app.ts';

interface CapturedPrompt {
  systemInstruction: string;
  input: string;
}

async function parseSseEvents(response: Response) {
  const text = await response.text();
  const blocks = text.split('\n\n').filter((b) => b.trim().length > 0);
  return blocks.map((block) => {
    let event = 'message';
    const dataLines: string[] = [];
    for (const line of block.split('\n')) {
      if (line.startsWith('event:')) event = line.slice(6).trim();
      else if (line.startsWith('data:')) dataLines.push(line.slice(5).trim());
    }
    return {
      event,
      data: JSON.parse(dataLines.join('\n')) as Record<string, unknown>,
    };
  });
}

describe('CYCLEA — Madova Chat V2 Schemas', () => {
  it('validates thread updates, feedback values, and memory CRUD payloads', () => {
    assert.equal(
      madovaThreadUpdateSchema.safeParse({ title: 'Mon suivi du cycle', archived: true }).success,
      true
    );
    assert.equal(madovaThreadUpdateSchema.safeParse({}).success, false);

    assert.equal(madovaFeedbackSchema.safeParse({ feedback: 'up' }).success, true);
    assert.equal(madovaFeedbackSchema.safeParse({ feedback: 'down' }).success, true);
    assert.equal(madovaFeedbackSchema.safeParse({ feedback: null }).success, true);

    assert.equal(
      madovaMemoryCreateSchema.safeParse({
        category: 'communication',
        label: 'Tutoiement',
        value: 'Préfère être tutoyée avec douceur.',
      }).success,
      true
    );
    assert.equal(
      madovaMemoryUpdateSchema.safeParse({ value: 'Réponses courtes le soir.' }).success,
      true
    );
  });

  it('parses structured Madova typography tags, sanitizes unauthorized colors, and handles streaming partial tags', () => {
    const sample =
      '[[editorial:lavender]]Ton cycle suit un rythme vivant.[[/editorial]]\n' +
      'Il traverse [[hl:rose]]plusieurs phases[[/hl]] et [[big:red]]un repère sécurisé[[/big]].';

    const segments = parseMadovaRichSegments(sample, false);
    assert.equal(segments[0]?.kind, 'editorial');
    assert.equal(segments[0]?.color, 'lavender');

    const hl = segments.find((s) => s.text === 'plusieurs phases');
    assert.equal(hl?.kind, 'highlight');
    assert.equal(hl?.color, 'rose');

    // Unauthorized color "red" must fall back to allowed Cyclea palette ("sky" for big)
    const sanitizedBig = segments.find((s) => s.text === 'un repère sécurisé');
    assert.equal(sanitizedBig?.kind, 'big');
    assert.ok(CYCLEA_RICH_COLORS.includes(sanitizedBig!.color));
    assert.notEqual(sanitizedBig?.color as string, 'red');

    // Partial incomplete tag prefix during streaming is hidden cleanly
    const partialStream = parseMadovaRichSegments('Ton cycle [[hl:lave', true);
    assert.equal(partialStream.length, 1);
    assert.equal(partialStream[0].text, 'Ton cycle ');

    // Plain-text stripping preserves clean copyable prose
    assert.equal(
      stripMadovaFormatting(sample),
      'Ton cycle suit un rythme vivant.\nIl traverse plusieurs phases et un repère sécurisé.'
    );
  });
});

describe('CYCLEA — Madova Chat V2: Dual-Account Isolation, Streaming SSE & Individual Memory', () => {
  let tempDir: string;
  let server: Server;
  let baseUrl: string;
  let tokenA: string;
  let tokenB: string;
  let threadAId: string;
  let madovaMsgAId: string;
  let memoryAId: string;
  const capturedPrompts: CapturedPrompt[] = [];

  before(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cyclea-madova-v2-'));
    const app = createCycleaApp({
      dataDir: tempDir,
      madovaStreamGenerator: async ({ systemInstruction, input, signal, onDelta }) => {
        capturedPrompts.push({ systemInstruction, input });
        const chunks = [
          'Bonjour, ',
          'je prends bien en compte ',
          'vos repères personnels ',
          'avec beaucoup de douceur.',
        ];
        let full = '';
        for (const chunk of chunks) {
          if (signal?.aborted) break;
          full += chunk;
          onDelta(chunk);
          await new Promise((r) => setTimeout(r, 15));
        }
        return full;
      },
    });

    await new Promise<void>((resolve) => {
      server = app.listen(0, '127.0.0.1', () => resolve());
    });
    const addr = server.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${addr.port}`;

    // Register Account A (Alice)
    const regA = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Alice',
        email: 'alice.madova@cyclea.fr',
        password: 'Password2026',
        confirmPassword: 'Password2026',
        acceptedPrivacy: true,
      }),
    });
    assert.equal(regA.status, 201);
    tokenA = ((await regA.json()) as { token: string }).token;

    // Register Account B (Brune)
    const regB = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Brune',
        email: 'brune.madova@cyclea.fr',
        password: 'Password2026',
        confirmPassword: 'Password2026',
        acceptedPrivacy: true,
      }),
    });
    assert.equal(regB.status, 201);
    tokenB = ((await regB.json()) as { token: string }).token;
  });

  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  it('isolates preferences, personal memory, and AI prompt context between Account A and Account B', async () => {
    // Account A saves custom preferences & manual memory
    const prefARes = await fetch(`${baseUrl}/api/madova/preferences`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenA}`,
      },
      body: JSON.stringify({
        shareCycleProfile: true,
        shareDailyLogs: true,
        sharePersonalNotes: false,
        saveHistory: true,
        memoryEnabled: true,
        responseStyle: 'detailed',
        preferredTone: 'gentle',
        customFocus: 'SecretFocusAliceSommeil',
      }),
    });
    assert.equal(prefARes.status, 200);

    const memARes = await fetch(`${baseUrl}/api/madova/memories`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenA}`,
      },
      body: JSON.stringify({
        category: 'wellbeing_goal',
        label: 'Rituel Alice',
        value: 'Tisane apaisante et coucher à 22h30',
      }),
    });
    assert.equal(memARes.status, 201);
    const memAJson = (await memARes.json()) as { memory: MadovaMemoryItem };
    memoryAId = memAJson.memory.id;

    // Account B saves distinct preferences & manual memory
    const prefBRes = await fetch(`${baseUrl}/api/madova/preferences`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenB}`,
      },
      body: JSON.stringify({
        shareCycleProfile: true,
        shareDailyLogs: false,
        sharePersonalNotes: false,
        saveHistory: true,
        memoryEnabled: true,
        responseStyle: 'concise',
        preferredTone: 'direct',
        customFocus: 'SecretFocusBruneSport',
      }),
    });
    assert.equal(prefBRes.status, 200);

    const memBRes = await fetch(`${baseUrl}/api/madova/memories`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenB}`,
      },
      body: JSON.stringify({
        category: 'preference',
        label: 'Format Brune',
        value: 'Points essentiels en trois lignes maximum',
      }),
    });
    assert.equal(memBRes.status, 201);

    // Account A streams a message that triggers safe communication auto-learning ("tutoie-moi")
    const streamARes = await fetch(`${baseUrl}/api/madova/chat/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenA}`,
      },
      body: JSON.stringify({
        message: 'Bonjour Madova, tutoie-moi s’il te plaît pour parler de mon cycle.',
      }),
    });
    assert.equal(streamARes.status, 200);
    const eventsA = await parseSseEvents(streamARes);
    assert.equal(eventsA[0].event, 'start');
    const deltasA = eventsA.filter((e) => e.event === 'delta');
    assert.ok(deltasA.length >= 2);
    const doneA = eventsA.find((e) => e.event === 'done');
    assert.ok(doneA);

    const threadA = doneA.data.thread as MadovaThread;
    threadAId = threadA.id;
    madovaMsgAId = (doneA.data.reply as { id: string }).id;

    // Verify Account A prompt only has Alice's data, never Brune's, and carries Cyclea typography format instructions
    const promptA = capturedPrompts[capturedPrompts.length - 1];
    assert.match(promptA.systemInstruction, /\[\[editorial:COULEUR\]\]/);
    assert.match(promptA.systemInstruction, /SecretFocusAliceSommeil/);
    assert.match(promptA.systemInstruction, /Tisane apaisante/);
    assert.doesNotMatch(promptA.systemInstruction, /SecretFocusBruneSport/);
    assert.doesNotMatch(promptA.systemInstruction, /Points essentiels/);

    // Account B streams a message
    const streamBRes = await fetch(`${baseUrl}/api/madova/chat/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenB}`,
      },
      body: JSON.stringify({ message: "J'ai besoin de parler." }),
    });
    assert.equal(streamBRes.status, 200);
    await parseSseEvents(streamBRes);

    // Verify Account B prompt only has Brune's data, never Alice's
    const promptB = capturedPrompts[capturedPrompts.length - 1];
    assert.match(promptB.systemInstruction, /SecretFocusBruneSport/);
    assert.match(promptB.systemInstruction, /Points essentiels/);
    assert.doesNotMatch(promptB.systemInstruction, /SecretFocusAliceSommeil/);
    assert.doesNotMatch(promptB.systemInstruction, /Tisane apaisante/);
    assert.doesNotMatch(promptB.systemInstruction, /Tutoiement/);

    // Verify GET /api/madova/state isolation
    const stateARes = await fetch(`${baseUrl}/api/madova/state`, {
      headers: { Authorization: `Bearer ${tokenA}` },
    });
    const stateA = (await stateARes.json()) as MadovaStateResponse;
    assert.equal(stateA.threads.length, 1);
    assert.ok(stateA.memories.some((m) => m.label === 'Rituel Alice'));
    assert.ok(stateA.memories.some((m) => m.source === 'madova_learned'));
    assert.equal(
      stateA.memories.some((m) => m.label === 'Format Brune'),
      false
    );

    const stateBRes = await fetch(`${baseUrl}/api/madova/state`, {
      headers: { Authorization: `Bearer ${tokenB}` },
    });
    const stateB = (await stateBRes.json()) as MadovaStateResponse;
    assert.equal(stateB.threads.length, 1);
    assert.equal(
      stateB.threads.some((t) => t.id === threadAId),
      false
    );
    assert.equal(
      stateB.memories.some((m) => m.label === 'Rituel Alice'),
      false
    );
  });

  it('rejects every cross-account access attempt from Account B to Account A resources with 404', async () => {
    const crossStream = await fetch(`${baseUrl}/api/madova/chat/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenB}`,
      },
      body: JSON.stringify({ threadId: threadAId, message: 'Tentative intrusion' }),
    });
    assert.equal(crossStream.status, 404);

    const crossRename = await fetch(`${baseUrl}/api/madova/threads/${threadAId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenB}`,
      },
      body: JSON.stringify({ title: 'Piraté' }),
    });
    assert.equal(crossRename.status, 404);

    const crossFeedback = await fetch(
      `${baseUrl}/api/madova/threads/${threadAId}/messages/${madovaMsgAId}/feedback`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${tokenB}`,
        },
        body: JSON.stringify({ feedback: 'down' }),
      }
    );
    assert.equal(crossFeedback.status, 404);

    const crossDeleteThread = await fetch(`${baseUrl}/api/madova/threads/${threadAId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${tokenB}` },
    });
    assert.equal(crossDeleteThread.status, 404);

    const crossUpdateMem = await fetch(`${baseUrl}/api/madova/memories/${memoryAId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenB}`,
      },
      body: JSON.stringify({ value: 'Modifié par B' }),
    });
    assert.equal(crossUpdateMem.status, 404);

    const crossDeleteMem = await fetch(`${baseUrl}/api/madova/memories/${memoryAId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${tokenB}` },
    });
    assert.equal(crossDeleteMem.status, 404);
  });

  it('supports rename, archive, feedback, regenerate, mid-stream abort, and memory/history separation across re-login', async () => {
    // 1. Feedback & Rename & Archive on Account A
    const fbRes = await fetch(
      `${baseUrl}/api/madova/threads/${threadAId}/messages/${madovaMsgAId}/feedback`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${tokenA}`,
        },
        body: JSON.stringify({ feedback: 'up' }),
      }
    );
    assert.equal(fbRes.status, 200);
    const fbJson = (await fbRes.json()) as { thread: MadovaThread };
    assert.equal(
      fbJson.thread.messages.find((m) => m.id === madovaMsgAId)?.feedback,
      'up'
    );

    const renameRes = await fetch(`${baseUrl}/api/madova/threads/${threadAId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenA}`,
      },
      body: JSON.stringify({ title: 'Suivi cycle Alice', archived: true }),
    });
    assert.equal(renameRes.status, 200);
    const renameJson = (await renameRes.json()) as { thread: MadovaThread };
    assert.equal(renameJson.thread.title, 'Suivi cycle Alice');
    assert.equal(renameJson.thread.archived, true);

    // 2. Regenerate latest Madova reply
    const regenRes = await fetch(`${baseUrl}/api/madova/chat/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenA}`,
      },
      body: JSON.stringify({
        threadId: threadAId,
        message: 'Bonjour Madova, tutoie-moi s’il te plaît pour parler de mon cycle.',
        regenerate: true,
      }),
    });
    assert.equal(regenRes.status, 200);
    const regenEvents = await parseSseEvents(regenRes);
    const regenDone = regenEvents.find((e) => e.event === 'done');
    assert.ok(regenDone);
    const regeneratedThread = regenDone.data.thread as MadovaThread;
    assert.equal(regeneratedThread.messages.length, 2);

    // 3. Mid-stream abort using AbortController
    const abortCtrl = new AbortController();
    let sawFirstChunk = false;
    try {
      const abortRes = await fetch(`${baseUrl}/api/madova/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${tokenA}`,
        },
        body: JSON.stringify({ message: 'Parler de mes symptômes.' }),
        signal: abortCtrl.signal,
      });
      const reader = abortRes.body!.getReader();
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const txt = new TextDecoder().decode(value);
        if (txt.includes('event: delta')) {
          sawFirstChunk = true;
          abortCtrl.abort();
          break;
        }
      }
    } catch {
      // Expected AbortError
    }
    assert.equal(sawFirstChunk, true);
    await new Promise((r) => setTimeout(r, 40));

    // 4. Re-login Account A and verify persisted threads & memories survived
    const loginARes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'alice.madova@cyclea.fr',
        password: 'Password2026',
      }),
    });
    assert.equal(loginARes.status, 200);
    const freshTokenA = ((await loginARes.json()) as { token: string }).token;

    const stateAfterLogin = (await (
      await fetch(`${baseUrl}/api/madova/state`, {
        headers: { Authorization: `Bearer ${freshTokenA}` },
      })
    ).json()) as MadovaStateResponse;
    assert.ok(stateAfterLogin.threads.length >= 1);
    assert.ok(stateAfterLogin.memories.length >= 1);

    // 5. Clearing conversation history preserves individual memory
    const clearHistRes = await fetch(`${baseUrl}/api/madova/threads`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${freshTokenA}` },
    });
    assert.equal(clearHistRes.status, 200);

    const stateAfterClearHist = (await (
      await fetch(`${baseUrl}/api/madova/state`, {
        headers: { Authorization: `Bearer ${freshTokenA}` },
      })
    ).json()) as MadovaStateResponse;
    assert.equal(stateAfterClearHist.threads.length, 0);
    assert.ok(stateAfterClearHist.memories.length >= 1);

    // 6. Edit and clear individual memory
    const patchMemRes = await fetch(`${baseUrl}/api/madova/memories/${memoryAId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${freshTokenA}`,
      },
      body: JSON.stringify({ value: 'Coucher avant 22h' }),
    });
    assert.equal(patchMemRes.status, 200);

    const clearMemRes = await fetch(`${baseUrl}/api/madova/memories`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${freshTokenA}` },
    });
    assert.equal(clearMemRes.status, 200);

    const memsFinal = (await (
      await fetch(`${baseUrl}/api/madova/memories`, {
        headers: { Authorization: `Bearer ${freshTokenA}` },
      })
    ).json()) as { memories: MadovaMemoryItem[] };
    assert.equal(memsFinal.memories.length, 0);
  });
});
