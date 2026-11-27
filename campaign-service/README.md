# Campaign Service

Charity Donation Drive · Team 37 · Cloud Computing and Cloud Security. Suggested owner: Dahab.
This is one of **three backend repos** (the frontend is a fourth). It follows the Lab 4 structure
(routes → controllers → services → data) and the Lab 7 pattern (the same Express app runs on your PC
and on AWS Lambda through `serverless-http`).

## What this service does

Owns **campaigns** (what is needed, how much, until when) and **accounts and login** (donors and organizers), because every service needs one shared identity.

### Beyond CRUD (business logic)

- **Deadline auto-close:** a campaign whose deadline has passed becomes `closed` by itself.
- **Live progress:** campaign answers include `percent`, worked out by the Donation and Progress Service.
- **Urgency ranking:** `GET /api/campaigns?sort=urgency` lists open campaigns first, least funded first, then closest deadline.
- **Controlled status changes:** only the organizer who created a campaign can close it; only our own Donation service can mark it `completed` (when every target is met).
- **Accounts:** passwords are stored only as salted `scrypt` hashes; organizer sign-up needs a secret invite code.

### Calls to other services

- **→ Donation and Progress:** `GET /api/campaigns/:id/progress` to show `percent`. If that service is down the campaign is still shown (percent 0) and a warning is logged.
- **Called by:** Pledge (is the campaign open, which items) and Donation and Progress (owner, status, mark completed). These callers get the plain record without `percent`, so the two services never call each other in a loop.

## Routes

See [`docs/API_CONTRACT.md`](docs/API_CONTRACT.md) for every route, body, status code and error code. This service owns:

`POST /api/users` · `POST /api/tokens` · `GET /api/campaigns` · `POST /api/campaigns` · `GET /api/campaigns/:id` · `PATCH /api/campaigns/:id/status` · `GET /api/health/campaigns`

## Run it on your PC

```bash
npm install
cp .env.example .env          # Windows: copy .env.example .env
npm run dev                   # http://localhost:3001/api/health/campaigns
npm test
```

Without table names in `.env` the service keeps data in memory (it resets when you restart), which is fine for development and tests.
All three services must share the same `TOKEN_SECRET`. To run everything together use `dev-tools/run-all.js` from the bundle (see the root README).

## Folders

| Folder | Purpose (Lab 4 / Lab 7 name) |
|---|---|
| `app.js` | builds the Express app (no `listen`) |
| `server.js` | starts it on your PC (`npm run dev`) |
| `lambda.js` | the 3-line Lambda entry: `serverless(app)` |
| `routes/` `controllers/` | HTTP in and out |
| `services/` | the business logic described above |
| `lib/` | shared building blocks (token, auth, validation, stores, service client). Identical in all three repos |
| `tests/` | `lib.test.js` (building blocks), `api.test.js` (HTTP behaviour), `dynamo.test.js` (DynamoDB store). Logic tests across all three services are in the bundle's `dev-tools/` |
| `events/` | saved Lambda test events (Lab 7 style) |
| `infra/` | IAM policy, deploy script, Floci compose file, route list |

## Security built into this service

- **Brute-force protection:** register and login are limited to 10 requests per minute per IP (429).
- **No user enumeration:** an unknown email and a wrong password give the same `INVALID_CREDENTIALS` answer, and an unknown email still runs a password hash, so timing does not give it away.
- **Secrets:** the invite code and token secret come from environment variables and are compared in constant time; nothing secret is in the repo.
- **Broken object-level authorization:** closing a campaign checks `createdBy` against the token, not a value sent by the client.
- **Mass assignment:** a client cannot send `role` (other than donor/organizer with a valid code), `status`, `createdBy` or `id`.

Shared by all three services (in `lib/`): signed expiring tokens (HS256, `alg: none` refused), role checks on every route, strict input validation
(unknown fields refused, numbers and lengths checked, ids pattern-checked), JSON-only bodies (415), 20 KB body limit (413), exact-origin CORS,
security headers, per-IP rate limit (429), no stack traces or internals in responses, logs without bodies, passwords or tokens.

## Deploy to Floci (Lab 7 style)

```bash
docker compose -f infra/floci/docker-compose.yml up -d     # or use your Lab 7 compose file
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1                 # Git Bash
cp infra/deploy.env.example infra/deploy.env                # fill in TOKEN_SECRET (long random) etc.
bash infra/deploy.sh
```

`infra/deploy.sh` runs the same AWS CLI commands as Lab 7: create the table(s) → create the IAM role and policy → `npm run zip` →
create/update the Lambda → add this service's routes to the shared HTTP API → allow the API to call the function.
It is safe to run again. Test with the saved events:

```bash
aws lambda invoke --function-name charity-campaign-api --payload file://events/1-health.json \
  --cli-binary-format raw-in-base64-out out/result.json && cat out/result.json
aws logs tail /aws/lambda/charity-campaign-api --since 30m --format short
```

**IAM (least privilege):** `infra/iam/policy.json` lets this function use only the `CharityCampaigns` and `CharityUsers` tables (get, put, scan, update; no delete, no other table),
call only the Donation function (`charity-donation-api`), and write its own logs. Floci stores permissions but does not check them by default (Lab 7), so this is proven by
reading the policy and by the real-AWS behaviour, not by a denied call on the emulator.

**Published routes:** only the routes in `infra/routes.txt` reach the API Gateway. `GET /api/campaigns/:id` is published (public read) but the `completed` status change is only accepted from a `service` token.

## Monitoring

Every request and every security event is one JSON line in CloudWatch Logs (`/aws/lambda/charity-campaign-api`):
`{"event":"request",...}` and `{"event":"security_event","code":"FORBIDDEN"|"UNAUTHENTICATED"|"RATE_LIMITED",...}`.
A metric filter on `security_event` plus an alarm is the planned metric/alert (to be checked on Floci).

## Known limitations

- Rate limiting is per running process (per warm Lambda container), so it slows one attacker but is not a global limit.
- No transaction across services: if a step fails half-way the error is logged and returned; the data is not rolled back.
- Deadline closing and pledge expiry happen when data is read, not on a timer.
- `Scan` with a filter is used for lists (fine for a course project; a GSI would be used at scale).
- Secrets are Lambda environment variables (visible to anyone who can read the function configuration). A secrets service would be the next step.
