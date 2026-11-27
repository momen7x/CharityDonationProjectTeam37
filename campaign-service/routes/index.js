'use strict';
// Lab 3 naming: plural nouns, no verbs; the HTTP method is the action.
const express = require('express');
const { requireRole } = require('../lib/auth');
const { rateLimit, envInt } = require('../lib/rateLimit');

function createRouter({ campaignController, userController }) {
  const router = express.Router();

  // Accounts + login are the brute-force targets, so they get their own tight limit per IP.
  const authLimit = () => rateLimit({ name: 'auth', windowMs: 60000, max: envInt('RATE_LIMIT_AUTH_MAX', 10) });
  router.post('/api/users', authLimit(), userController.register);
  router.post('/api/tokens', authLimit(), userController.login);
  // Internal: only another one of our services may read a user's e-mail (not on the gateway allowlist).
  router.get('/api/users/:id', requireRole('service'), userController.get);

  router.get('/api/campaigns', campaignController.list);
  router.post('/api/campaigns', requireRole('organizer'), campaignController.create);
  router.get('/api/campaigns/:id', campaignController.get);
  router.patch('/api/campaigns/:id/status', requireRole('organizer', 'service'), campaignController.setStatus);

  return router;
}

module.exports = { createRouter };
