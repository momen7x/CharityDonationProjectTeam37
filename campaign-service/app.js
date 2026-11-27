'use strict';
// The Express app, without app.listen() (Lab 7): server.js runs it on your PC, lambda.js runs it on Lambda.
const express = require('express');
const { createLogger, requestLogger } = require('./lib/logger');
const { securityHeaders, corsPolicy, requireJson } = require('./lib/http');
const { authenticate } = require('./lib/auth');
const { rateLimit, envInt } = require('./lib/rateLimit');
const { notFoundHandler, errorHandler } = require('./lib/errors');
const { createStore } = require('./lib/stores');
const { createServiceClient } = require('./lib/serviceClient');
const { createCampaignService } = require('./services/campaignService');
const { createUserService } = require('./services/userService');
const { createTurnstileVerifier } = require('./services/turnstile');
const { createCampaignController, createUserController } = require('./controllers/campaigns');
const { createRouter } = require('./routes');

const SERVICE = 'campaign-service';

// `overrides` lets the tests plug in fake stores and fake neighbours.
function createApp(overrides = {}) {
  const log = createLogger(SERVICE);
  const now = overrides.now || (() => Date.now());
  const campaigns = overrides.campaigns || createStore('CAMPAIGNS_TABLE');
  const users = overrides.users || createStore('USERS_TABLE', 'email');
  const progress = overrides.progress || createServiceClient({ target: 'donation', caller: SERVICE });

  const turnstile = overrides.turnstile || createTurnstileVerifier({ log });

  const campaignController = createCampaignController(createCampaignService({ campaigns, progress, log, now }));
  const userController = createUserController(createUserService({ users, log, now, turnstile }));

  const app = express();
  app.disable('x-powered-by');
  app.use(securityHeaders);
  app.use(corsPolicy());
  app.use(requestLogger(log));
  app.use(authenticate);
  app.use(rateLimit({ name: 'general', windowMs: 60000, max: envInt('RATE_LIMIT_MAX', 120) }));
  app.use(requireJson);
  app.use(express.json({ limit: '20kb' }));

  app.get(['/api/health', '/api/health/campaigns'], (req, res) => {
    res.status(200).json({ status: 'ok', service: SERVICE, storage: campaigns.kind });
  });
  app.use(createRouter({ campaignController, userController }));

  app.use(notFoundHandler);
  app.use(errorHandler(log));
  log.info('storage', { campaigns: campaigns.kind, users: users.kind });
  return app;
}

const app = createApp();
app.createApp = createApp;
module.exports = app;
