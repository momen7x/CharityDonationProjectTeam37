'use strict';
// Business logic of the Campaign Service. Beyond CRUD it:
//   1. closes a campaign by itself when its deadline has passed
//   2. attaches live progress (asks the Donation and Progress Service)
//   3. ranks campaigns by urgency (least funded and closest deadline first)
//   4. lets only the organizer who created a campaign close it, and only our own
//      Donation service mark it "completed" when every target is met
const crypto = require('crypto');
const { E } = require('../lib/errors');
const v = require('../lib/validate');

const STATUSES = ['open', 'completed', 'closed'];

// Runs fn over items with at most `limit` at the same time (results keep their order).
// Asking the Donation service about EVERY campaign at once made each list request start dozens of function
// containers; a small limit keeps one page load to a few.
async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next; next += 1;
      results[i] = await fn(items[i]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(Math.max(limit, 1), items.length) }, worker));
  return results;
}
const progressConcurrency = () => Number.parseInt(process.env.PROGRESS_CONCURRENCY || '3', 10) || 3;

function createCampaignService({ campaigns, progress, log, now }) {
  // Deadline passed -> closed. Done when a campaign is read, so no scheduler is needed.
  async function closeIfPastDeadline(c) {
    if (c.status === 'open' && Date.parse(c.deadline) < now()) {
      const updated = await campaigns.updateIf(c.id, { status: 'closed', closedReason: 'deadline' }, { status: 'open' });
      return updated || (await campaigns.get(c.id)) || c;
    }
    return c;
  }

  // Calls the Donation service. If it is down we still show the campaign (percent 0) and log a warning.
  async function percentOf(c) {
    try {
      const p = await progress.json('GET', `/api/campaigns/${c.id}/progress`, { what: 'Progress' });
      return p.percent;
    } catch (error) {
      log.warn('progress_unavailable', { campaignId: c.id, error: error.message });
      return 0;
    }
  }

  // Our own services get the plain record. Adding progress for them would make the
  // Campaign and Donation services call each other forever.
  const decorate = async (c, user) => (user && user.role === 'service' ? c : { ...c, percent: await percentOf(c) });

  async function list(user, query = {}) {
    if (query.status !== undefined) v.oneOf(query.status, 'status', STATUSES);
    if (query.sort !== undefined) v.oneOf(query.sort, 'sort', ['urgency', 'deadline']);
    let items = await Promise.all((await campaigns.list()).map(closeIfPastDeadline));
    if (query.status) items = items.filter((c) => c.status === query.status);
    const out = await mapLimit(items, progressConcurrency(), (c) => decorate(c, user));
    if (query.sort === 'urgency' && !(user && user.role === 'service')) {
      out.sort((a, b) => (Number(b.status === 'open') - Number(a.status === 'open'))
        || (a.percent - b.percent)
        || (Date.parse(a.deadline) - Date.parse(b.deadline)));
    } else {
      out.sort((a, b) => Date.parse(a.deadline) - Date.parse(b.deadline));
    }
    return out;
  }

  async function get(user, rawId) {
    const id = v.id(rawId, 'Campaign');
    const found = await campaigns.get(id);
    if (!found) throw E.notFound('Campaign');
    return decorate(await closeIfPastDeadline(found), user);
  }

  async function create(user, body) {
    v.onlyKeys(body, ['title', 'description', 'deadline', 'items']);
    const title = v.text(body.title, 'Title', { min: 3, max: 80 });
    const description = v.text(body.description, 'Description', { max: 500, optional: true });
    const day = /^\d{4}-\d{2}-\d{2}$/.test(body.deadline || '') ? Date.parse(`${body.deadline}T23:59:59.000Z`) : NaN;
    if (Number.isNaN(day) || day < now()) throw E.badRequest('Deadline must be a future date (YYYY-MM-DD).');
    if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 10) throw E.badRequest('Add between 1 and 10 items.');
    const seen = new Set();
    const items = body.items.map((raw) => {
      v.onlyKeys(raw, ['name', 'target']);
      const name = v.text(raw.name, 'Item name', { min: 2, max: 40 });
      if (seen.has(name.toLowerCase())) throw E.badRequest(`Item "${name}" is listed twice.`);
      seen.add(name.toLowerCase());
      return { name, target: v.posInt(raw.target, `Target for ${name}`) };
    });
    // The server owns id, status, createdBy and createdAt (Lab 3 trust boundary).
    const campaign = {
      id: `c_${crypto.randomUUID()}`,
      title, description, deadline: new Date(day).toISOString(), items,
      status: 'open', createdBy: user.sub, createdAt: new Date(now()).toISOString(),
    };
    await campaigns.create(campaign);
    log.info('campaign_created', { campaignId: campaign.id, userId: user.sub });
    return decorate(campaign, user);
  }

  async function setStatus(user, rawId, body) {
    const id = v.id(rawId, 'Campaign');
    v.onlyKeys(body, ['status']);
    const status = v.oneOf(body.status, 'status', ['closed', 'completed']);
    const found = await campaigns.get(id);
    if (!found) throw E.notFound('Campaign');
    if (user.role === 'organizer') {
      if (status !== 'closed') throw E.forbidden('Organizers can only close a campaign.');
      if (found.createdBy !== user.sub) throw E.forbidden('Only the organizer who created this campaign can close it.');
    } else if (status !== 'completed') {
      throw E.forbidden('Services can only mark a campaign completed.');
    }
    const updated = await campaigns.updateIf(id, { status, closedReason: status === 'closed' ? 'organizer' : 'targets_met' }, { status: 'open' });
    if (!updated) throw E.conflict('INVALID_STATE', 'This campaign is not open.');
    log.info('campaign_status_changed', { campaignId: id, status, by: user.sub });
    return decorate(updated, user);
  }

  return { list, get, create, setStatus };
}

module.exports = { createCampaignService };
