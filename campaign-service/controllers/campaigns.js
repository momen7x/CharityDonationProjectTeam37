'use strict';
// Controllers only translate HTTP <-> business logic (same role as in Lab 4).
const { asyncHandler } = require('../lib/http');

function createCampaignController(service) {
  return {
    list: asyncHandler(async (req, res) => res.status(200).json(await service.list(req.user, req.query))),
    get: asyncHandler(async (req, res) => res.status(200).json(await service.get(req.user, req.params.id))),
    create: asyncHandler(async (req, res) => res.status(201).json(await service.create(req.user, req.body))),
    setStatus: asyncHandler(async (req, res) => res.status(200).json(await service.setStatus(req.user, req.params.id, req.body))),
  };
}

function createUserController(service) {
  return {
    register: asyncHandler(async (req, res) => res.status(201).json(await service.register(req.body))),
    login: asyncHandler(async (req, res) => res.status(201).json(await service.login(req.body))),
    get: asyncHandler(async (req, res) => res.status(200).json(await service.getById(req.params.id))),
  };
}

module.exports = { createCampaignController, createUserController };
