'use strict';
// Cloudflare Turnstile: a "are you human" check on sign-up and login (brute force and bot sign-ups).
// The browser shows the widget and sends the token it earns in the request body (turnstileToken);
// we confirm that token with Cloudflare using a secret key that lives in Secrets Manager.
//
//   TURNSTILE_MODE=off      (default) no check: local development, tests
//   TURNSTILE_MODE=enforce  every register and login must carry a valid token, otherwise 403 HUMAN_CHECK_FAILED
//
// Fails closed: if the secret or Cloudflare cannot be reached we answer 503 and let nobody in.
// The token and the secret key are never written to the logs.
const { HttpError } = require('../lib/errors');
const { getSecret } = require('./secrets');

const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

function createTurnstileVerifier({ log, env = process.env, fetchImpl = (...a) => fetch(...a), getKey, timeoutMs = 4000 }) {
  const enforced = String(env.TURNSTILE_MODE || 'off').toLowerCase() === 'enforce';
  const readKey = getKey || (() => getSecret({ env, plainName: 'TURNSTILE_SECRET', idName: 'TURNSTILE_SECRET_ID' }));
  const failed = () => new HttpError(403, 'HUMAN_CHECK_FAILED', 'Please complete the human check and try again.');
  const unavailable = () => new HttpError(503, 'HUMAN_CHECK_UNAVAILABLE', 'The human check is not available right now. Please try again later.');

  async function check(token) {
    if (!enforced) return;
    if (typeof token !== 'string' || token.length < 10 || token.length > 2048) {
      log.warn('turnstile_failed', { reason: 'missing_token' });
      throw failed(); // the error handler logs a 403 as a security event
    }
    let secret;
    try { secret = await readKey(); } catch (error) { log.error('turnstile_secret_unavailable', { error: error.name }); throw unavailable(); }
    if (!secret) { log.error('turnstile_secret_unavailable', { error: 'not_set' }); throw unavailable(); }

    let result;
    try {
      const res = await fetchImpl(VERIFY_URL, {
        method: 'POST',
        body: new URLSearchParams({ secret, response: token }),
        signal: AbortSignal.timeout(timeoutMs),
      });
      result = await res.json();
    } catch (error) {
      log.warn('turnstile_unreachable', { error: error.name });
      throw unavailable();
    }
    if (!result || result.success !== true) {
      const codes = Array.isArray(result && result['error-codes']) ? result['error-codes'].slice(0, 5) : [];
      log.warn('turnstile_failed', { reason: 'rejected', codes });
      throw failed();
    }
  }

  return { check, enforced };
}

module.exports = { createTurnstileVerifier };
