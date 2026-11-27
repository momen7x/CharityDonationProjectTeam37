'use strict';
// Accounts and login. Passwords are never stored: only a salted scrypt hash.
const crypto = require('crypto');
const { promisify } = require('util');
const { E, HttpError } = require('../lib/errors');
const v = require('../lib/validate');
const { sign } = require('../lib/token');

const scrypt = promisify(crypto.scrypt);
const sha256 = (s) => crypto.createHash('sha256').update(String(s)).digest();

async function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = await scrypt(password, salt, 64);
  return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`;
}

async function verifyPassword(password, stored) {
  const [alg, saltHex, hashHex] = String(stored).split('$');
  if (alg !== 'scrypt') return false;
  const expected = Buffer.from(hashHex, 'hex');
  const actual = await scrypt(password, Buffer.from(saltHex, 'hex'), expected.length);
  return crypto.timingSafeEqual(actual, expected);
}

let dummyHash; // used so a login for an unknown email takes as long as a real one

const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role });

function createUserService({ users, log, now, turnstile = { check: async () => {} } }) {
  async function register(body) {
    v.onlyKeys(body, ['name', 'email', 'password', 'role', 'inviteCode', 'turnstileToken']);
    await turnstile.check(body.turnstileToken); // human check first: bots are turned away before any other work
    const name = v.text(body.name, 'Name', { min: 2, max: 60 });
    const email = v.email(body.email);
    if (typeof body.password !== 'string' || body.password.length < 8 || body.password.length > 128) {
      throw E.badRequest('Password must be 8-128 characters.');
    }
    const role = v.oneOf(body.role, 'Role', ['donor', 'organizer']);
    if (role === 'organizer') {
      // The invite code is a secret kept in an environment variable, never in the repository.
      const secret = process.env.INVITE_CODE;
      const ok = secret && typeof body.inviteCode === 'string' && crypto.timingSafeEqual(sha256(body.inviteCode), sha256(secret));
      if (!ok) throw E.forbidden('Invite code is not valid.'); // the error handler logs it as a security event
    }
    const user = {
      id: `u_${crypto.randomUUID()}`, email, name, role,
      passwordHash: await hashPassword(body.password), createdAt: new Date(now()).toISOString(),
    };
    if (!(await users.create(user))) throw E.conflict('EMAIL_TAKEN', 'An account with this email already exists.');
    log.info('user_registered', { userId: user.id, role });
    return publicUser(user);
  }

  async function login(body) {
    v.onlyKeys(body, ['email', 'password', 'turnstileToken']);
    await turnstile.check(body.turnstileToken);
    const email = v.email(body.email);
    if (typeof body.password !== 'string' || body.password.length < 1 || body.password.length > 128) throw E.badRequest('Password is required.');
    const user = await users.get(email);
    if (!dummyHash) dummyHash = await hashPassword('not-a-real-password');
    const ok = await verifyPassword(body.password, user ? user.passwordHash : dummyHash);
    if (!user || !ok) throw new HttpError(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect.');
    const ttl = Number(process.env.TOKEN_TTL_SECONDS) || 3600;
    const token = sign({ sub: user.id, name: user.name, role: user.role }, ttl);
    log.info('login', { userId: user.id });
    return { token, user: publicUser(user) };
  }

  // Internal use only (the route requires the "service" role): the Donation service asks who to e-mail.
  // It is not published on the API Gateway and never returns the password hash.
  async function getById(rawId) {
    const id = v.id(rawId, 'User');
    const [user] = await users.list({ id });
    if (!user) throw E.notFound('User');
    return { id: user.id, name: user.name, email: user.email };
  }

  return { register, login, getById };
}

module.exports = { createUserService };
