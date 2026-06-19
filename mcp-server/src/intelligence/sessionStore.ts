// ─────────────────────────────────────────────────────────────────────────────
// SESSION STORE — in-memory bridge between analyze_context and generate_component
//
// analyze_context stores its computed DesignContext here, keyed by fingerprint.
// generate_component retrieves it via fingerprint — proving analyze_context ran.
// Without a stored session, generate_component hard-blocks.
// ─────────────────────────────────────────────────────────────────────────────

import type { DesignContext, UserAnswers } from "../types.js";

interface StoredSession {
  context: DesignContext;
  answers: UserAnswers;
  createdAt: number;
}

const store = new Map<string, StoredSession>();
const LATEST_KEY = "__latest__";

export function storeSession(fingerprint: string, context: DesignContext, answers: UserAnswers): void {
  const session: StoredSession = { context, answers, createdAt: Date.now() };
  store.set(fingerprint, session);
  store.set(LATEST_KEY, session);
}

export function getSession(fingerprint?: string): StoredSession | undefined {
  if (fingerprint) {
    return store.get(fingerprint) ?? store.get(LATEST_KEY);
  }
  return store.get(LATEST_KEY);
}

export function hasActiveSession(): boolean {
  return store.has(LATEST_KEY);
}

export function getLatestFingerprint(): string | undefined {
  return store.get(LATEST_KEY)?.context.remixFingerprint;
}
