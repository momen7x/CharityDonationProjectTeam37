'use strict';
// Tests for the Cloudflare Turnstile human check. The verifier tests need no network and no Express:
// Cloudflare and the secret store are faked. The last two tests run the real app (skipped until `npm install`).
process.env.LOG_SILENT = '1';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createTurnstileVerifier } = require('../services/turnstile');
const { HttpError } = require('../lib/errors');

const SECRET = 'cf-secret-SUPER_SECRET-456';
const TOKEN = 'cf-token-from-the-browser-123';
const recorder = () => { const lines = []; const add = (e, f) => lines.push({ e, ...f }); return { lines, info: add, warn: add, error: add }; };
const cloudflare = (answer) => { const seen = []; const fn = async (url, init) => { seen.push({ url, init }); return { ok: true, json: async () => answer }; }; fn.seen = seen; return fn; };
const rejects = async (promise, status, code) => {
  await assert.rejects(promise, (e) => e instanceof HttpError && e.status === status && e.code === code);
};

test('turnstile off (the default): nothing is checked and Cloudflare is never called', async () => {
  const fetchImpl = cloudflare({ success: true });
  const t = createTurnstileVerifier({ log: recorder(), env: {}, fetchImpl, getKey: async () => SECRET });
  assert.equal(t.enforced, false);
  await t.check(undefined);
  assert.equal(fetchImpl.seen.length, 0);
});

test('turnstile enforce: a missing, short or non-text token is refused with 403 before Cloudflare is asked', async () => {
  const fetchImpl = cloudflare({ success: true });
  const t = createTurnstileVerifier({ log: recorder(), env: { TURNSTILE_MODE: 'enforce' }, fetchImpl, getKey: async () => SECRET });
  for (const bad of [undefined, null, '', 'short', 12345, {}, 'x'.repeat(3000)]) await rejects(t.check(bad), 403, 'HUMAN_CHECK_FAILED');
  assert.equal(fetchImpl.seen.length, 0);
});

test('turnstile enforce: a valid token is confirmed with Cloudflare using the secret key', async () => {
  const fetchImpl = cloudflare({ success: true });
  const t = createTurnstileVerifier({ log: recorder(), env: { TURNSTILE_MODE: 'enforce' }, fetchImpl, getKey: async () => SECRET });
  await t.check(TOKEN);
  assert.equal(fetchImpl.seen.length, 1);
  assert.equal(fetchImpl.seen[0].url, 'https://challenges.cloudflare.com/turnstile/v0/siteverify');
  assert.equal(fetchImpl.seen[0].init.method, 'POST');
  const sent = new URLSearchParams(fetchImpl.seen[0].init.body);
  assert.equal(sent.get('secret'), SECRET);
  assert.equal(sent.get('response'), TOKEN);
});

test('turnstile enforce: a token Cloudflare rejects is a 403, and neither the token nor the secret is logged', async () => {
  const log = recorder();
  const t = createTurnstileVerifier({ log, env: { TURNSTILE_MODE: 'enforce' }, fetchImpl: cloudflare({ success: false, 'error-codes': ['invalid-input-response'] }), getKey: async () => SECRET });
  await rejects(t.check(TOKEN), 403, 'HUMAN_CHECK_FAILED');
  const written = JSON.stringify(log.lines);
  assert.ok(written.includes('invalid-input-response'));
  assert.equal(written.includes(SECRET), false);
  assert.equal(written.includes(TOKEN), false);
});

test('turnstile enforce fails closed: Cloudflare down, secret missing or secret store down all give 503', async () => {
  const env = { TURNSTILE_MODE: 'enforce' };
  const down = async () => { throw new Error('network down'); };
  await rejects(createTurnstileVerifier({ log: recorder(), env, fetchImpl: down, getKey: async () => SECRET }).check(TOKEN), 503, 'HUMAN_CHECK_UNAVAILABLE');
  await rejects(createTurnstileVerifier({ log: recorder(), env, fetchImpl: cloudflare({ success: true }), getKey: async () => null }).check(TOKEN), 503, 'HUMAN_CHECK_UNAVAILABLE');
  await rejects(createTurnstileVerifier({ log: recorder(), env, fetchImpl: cloudflare({ success: true }), getKey: async () => { throw new Error('denied'); } }).check(TOKEN), 503, 'HUMAN_CHECK_UNAVAILABLE');
});

// ---- through the real app ------------------------------------------------------------------------------------------
let haveExpress = true;
try { require('express'); } catch { haveExpress = false; console.log('Skipping the app-level Turnstile tests: run npm install first.'); }

if (haveExpress) {
  process.env.TOKEN_SECRET = 'test-secret-test-secret-test-secret-123';
  process.env.CORS_ORIGINS = 'http://localhost:8080';
  const { MemoryStore } = require('../lib/stores');
  const { createApp } = require('../app');

  test('with the human check enforced, register and login need a valid token (the body field is accepted, a missing one is 403)', async () => {
    const turnstile = createTurnstileVerifier({ log: recorder(), env: { TURNSTILE_MODE: 'enforce' }, fetchImpl: cloudflare({ success: true }), getKey: async () => SECRET });
    const app = createApp({ campaigns: new MemoryStore(), users: new MemoryStore('email'), progress: { json: async () => ({ percent: 0 }) }, turnstile });
    const server = await new Promise((resolve) => { const s = app.listen(0, '127.0.0.1', () => resolve(s)); });
    const base = `http://127.0.0.1:${server.address().port}`;
    const post = async (path, body) => { const r = await fetch(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); return { status: r.status, json: await r.json().catch(() => null) }; };
    try {
      const user = { name: 'Dina', email: 'dina@x.org', password: 'Password123', role: 'donor' };
      const noToken = await post('/api/users', user);
      assert.equal(noToken.status, 403);
      assert.equal(noToken.json.error.code, 'HUMAN_CHECK_FAILED');
      assert.equal((await post('/api/users', { ...user, turnstileToken: TOKEN })).status, 201);
      assert.equal((await post('/api/tokens', { email: 'dina@x.org', password: 'Password123' })).status, 403);
      assert.equal((await post('/api/tokens', { email: 'dina@x.org', password: 'Password123', turnstileToken: TOKEN })).status, 201);
    } finally { await new Promise((resolve) => server.close(resolve)); }
  });
}
