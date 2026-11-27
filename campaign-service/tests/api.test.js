'use strict';
// Skip (instead of crashing) until `npm install` has installed express.
try { require('express'); } catch { console.log('Skipping API tests: run npm install first.'); return; }
// HTTP-level tests: a real Express app on a random port, called with fetch.
// Needs `npm install` first (express, cors). Run: npm test
process.env.LOG_SILENT = '1';
process.env.TOKEN_SECRET = 'test-secret-test-secret-test-secret-123';
process.env.INVITE_CODE = 'ORG-TEST';
process.env.CORS_ORIGINS = 'http://localhost:8080';
process.env.RATE_LIMIT_AUTH_MAX = '4';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { MemoryStore } = require('../lib/stores');
const { sign } = require('../lib/token');
const { createApp } = require('../app');

let server;
let base;
let usersStore;
before(async () => {
  const progress = { json: async () => ({ percent: 0 }) }; // fake Donation service
  usersStore = new MemoryStore('email');
  const app = createApp({ campaigns: new MemoryStore(), users: usersStore, progress });
  await new Promise((resolve) => { server = app.listen(0, '127.0.0.1', resolve); });
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => new Promise((resolve) => server.close(resolve)));

async function call(method, path, { token, body, raw, headers = {} } = {}) {
  const h = { ...headers };
  if (token) h.Authorization = `Bearer ${token}`;
  if (body !== undefined && !raw) h['Content-Type'] = 'application/json';
  const res = await fetch(base + path, { method, headers: h, body: raw !== undefined ? raw : body === undefined ? undefined : JSON.stringify(body) });
  let json = null;
  try { json = await res.json(); } catch { /* no body */ }
  return { status: res.status, json, headers: res.headers };
}
const tokenFor = (role, sub = `u_${role}`) => sign({ sub, name: role, role });
const campaignBody = { title: 'Winter Drive', description: 'Warm things', deadline: '2030-12-31', items: [{ name: 'Blankets', target: 10 }] };

test('health answers 200 and names the storage in use', async () => {
  const r = await call('GET', '/api/health');
  assert.equal(r.status, 200);
  assert.equal(r.json.storage, 'memory');
});

test('every response carries the security headers and no X-Powered-By', async () => {
  const r = await call('GET', '/api/health');
  assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(r.headers.get('x-frame-options'), 'DENY');
  assert.equal(r.headers.get('x-powered-by'), null);
});

test('errors always use { error: { code, message } }, and unknown routes are 404', async () => {
  const r = await call('GET', '/api/nope');
  assert.equal(r.status, 404);
  assert.deepEqual(Object.keys(r.json), ['error']);
  assert.equal(r.json.error.code, 'NOT_FOUND');
});

test('creating a campaign: anonymous 401, donor 403, organizer 201', async () => {
  assert.equal((await call('POST', '/api/campaigns', { body: campaignBody })).status, 401);
  assert.equal((await call('POST', '/api/campaigns', { token: tokenFor('donor'), body: campaignBody })).status, 403);
  const ok = await call('POST', '/api/campaigns', { token: tokenFor('organizer'), body: campaignBody });
  assert.equal(ok.status, 201);
  assert.equal(ok.json.status, 'open');
  assert.equal(ok.json.createdBy, 'u_organizer');
  assert.match(ok.json.id, /^c_/);
  assert.equal((await call('GET', '/api/campaigns')).status, 200);
  assert.equal((await call('GET', `/api/campaigns/${ok.json.id}`)).json.title, 'Winter Drive');
});

test('bad tokens are refused: garbage, wrong secret, expired', async () => {
  assert.equal((await call('GET', '/api/campaigns', { token: 'abc.def.ghi' })).status, 401);
  assert.equal((await call('GET', '/api/campaigns', { token: sign({ sub: 'x', role: 'donor' }, -5) })).status, 401);
  const forged = `${tokenFor('donor').slice(0, -4)}AAAA`;
  assert.equal((await call('GET', '/api/campaigns', { token: forged })).status, 401);
});

test('a write without a JSON content type is 415; broken JSON is 400; huge body is 413', async () => {
  const t = tokenFor('organizer');
  assert.equal((await call('POST', '/api/campaigns', { token: t, raw: 'title=x', headers: { 'Content-Type': 'text/plain' } })).status, 415);
  const broken = await call('POST', '/api/campaigns', { token: t, raw: '{"title":', headers: { 'Content-Type': 'application/json' } });
  assert.equal(broken.status, 400);
  assert.equal(broken.json.error.code, 'VALIDATION_ERROR');
  const big = await call('POST', '/api/campaigns', { token: t, raw: JSON.stringify({ title: 'x'.repeat(40000) }), headers: { 'Content-Type': 'application/json' } });
  assert.equal(big.status, 413);
});

test('CORS: only the exact allowed origin gets an Access-Control-Allow-Origin header', async () => {
  const good = await call('OPTIONS', '/api/campaigns', { headers: { Origin: 'http://localhost:8080', 'Access-Control-Request-Method': 'POST' } });
  assert.equal(good.headers.get('access-control-allow-origin'), 'http://localhost:8080');
  const evil = await call('OPTIONS', '/api/campaigns', { headers: { Origin: 'http://evil.example', 'Access-Control-Request-Method': 'POST' } });
  assert.equal(evil.headers.get('access-control-allow-origin'), null);
});

test('register and login work end to end; the password never comes back', async () => {
  const reg = await call('POST', '/api/users', { body: { name: 'Dina', email: 'dina@x.org', password: 'Password123', role: 'donor' } });
  assert.equal(reg.status, 201);
  assert.equal(JSON.stringify(reg.json).includes('assword'), false);
  const bad = await call('POST', '/api/tokens', { body: { email: 'dina@x.org', password: 'wrong-password' } });
  assert.equal(bad.status, 401);
  assert.equal(bad.json.error.code, 'INVALID_CREDENTIALS');
  const ok = await call('POST', '/api/tokens', { body: { email: 'dina@x.org', password: 'Password123' } });
  assert.equal(ok.status, 201);
  assert.equal(typeof ok.json.token, 'string');
  assert.equal((await call('GET', '/api/campaigns', { token: ok.json.token })).status, 200);
});

test('internal user lookup: only the service role, and the password hash never leaves', async () => {
  await usersStore.create({ id: 'u_lookup1', email: 'omar@x.org', name: 'Omar', role: 'donor', passwordHash: 'scrypt$salt$hash' });
  assert.equal((await call('GET', '/api/users/u_lookup1')).status, 401, 'anonymous');
  assert.equal((await call('GET', '/api/users/u_lookup1', { token: tokenFor('donor') })).status, 403, 'donor');
  assert.equal((await call('GET', '/api/users/u_lookup1', { token: tokenFor('organizer') })).status, 403, 'organizer');
  const ok = await call('GET', '/api/users/u_lookup1', { token: tokenFor('service') });
  assert.equal(ok.status, 200);
  assert.deepEqual(ok.json, { id: 'u_lookup1', name: 'Omar', email: 'omar@x.org' });
  assert.equal(JSON.stringify(ok.json).includes('scrypt'), false);
  assert.equal((await call('GET', '/api/users/u_nobody', { token: tokenFor('service') })).status, 404);
});

test('brute force: login and register are rate limited per IP (429 with Retry-After)', async () => {
  let last;
  for (let i = 0; i < 6; i += 1) last = await call('POST', '/api/tokens', { body: { email: 'x@x.org', password: 'whatever-1' } });
  assert.equal(last.status, 429);
  assert.equal(last.json.error.code, 'RATE_LIMITED');
  assert.ok(last.headers.get('retry-after'));
});
