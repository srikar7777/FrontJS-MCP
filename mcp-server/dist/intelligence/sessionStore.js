// ─────────────────────────────────────────────────────────────────────────────
// SESSION STORE — in-memory bridge between analyze_context and generate_component
//
// analyze_context stores its computed DesignContext here, keyed by fingerprint.
// generate_component retrieves it via fingerprint — proving analyze_context ran.
// Without a stored session, generate_component hard-blocks.
// ─────────────────────────────────────────────────────────────────────────────
const store = new Map();
const LATEST_KEY = "__latest__";
export function storeSession(fingerprint, context, answers) {
    const session = { context, answers, createdAt: Date.now() };
    store.set(fingerprint, session);
    store.set(LATEST_KEY, session);
}
export function getSession(fingerprint) {
    if (fingerprint) {
        return store.get(fingerprint) ?? store.get(LATEST_KEY);
    }
    return store.get(LATEST_KEY);
}
export function hasActiveSession() {
    return store.has(LATEST_KEY);
}
export function getLatestFingerprint() {
    return store.get(LATEST_KEY)?.context.remixFingerprint;
}
//# sourceMappingURL=sessionStore.js.map