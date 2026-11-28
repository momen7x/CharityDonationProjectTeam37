[README.md](https://github.com/user-attachments/files/35552282/README.md)
# Charity Donation Drive

A donation platform built from three cooperating cloud services and a static website. Organizers create campaigns that list the
items they need (clothes, food, books) with a target for each item. Donors pledge items, organizers confirm what actually arrived,
and everyone sees progress toward every target.

The whole system runs locally on [Floci](https://github.com/floci-io/floci), an AWS emulator, so no real AWS account is needed.

![Architecture](docs/diagrams/architecture.svg)

## Features

- Accounts and login with signed, expiring tokens; roles `donor`, `organizer` (invite code) and internal `service`
- Campaigns with per-item targets, deadlines, auto-close and an urgency ranking
- Pledges that cannot exceed the remaining need, with expiry and cancellation by the owner
- Delivery confirmation by the campaign's organizer, partial receipts, live progress, and an e-mail to the donor (Resend)
- Bot protection on sign-up and login (Cloudflare Turnstile)
- Structured JSON logging, CloudWatch metric filter and alarm on security events
- Encryption at rest (KMS), on-demand backup and restore of DynamoDB tables

## Architecture

| Component | Folder | AWS services used |
|---|---|---|
| Campaign service (accounts, login, campaigns) | `campaign-service/` | Lambda, API Gateway, DynamoDB (`CharityCampaigns`, `CharityUsers`), IAM, Secrets Manager |
| Pledge service | `pledge-service/` | Lambda, API Gateway, DynamoDB (`CharityPledges`), IAM |
| Donation and Progress service | `donation-progress-service/` | Lambda, API Gateway, DynamoDB (`CharityDonations`), IAM, Secrets Manager |
| Website (static HTML, CSS, JS) | `frontend/` | S3 static hosting |
| Operations: monitoring, encryption, backup, tests | `ops/` | CloudWatch, KMS, DynamoDB backup |

The three Lambda functions sit behind one API Gateway HTTP API. Internal routes are not published on the gateway.
Services call each other by Lambda invoke with 60-second service tokens, and each service has its own IAM policy
(`infra/iam/policy.json`) listing only its own tables and the functions it may call.

```
Pledge   -> Campaign   is the campaign open? what items?
Pledge   -> Donation   how much is still needed?
Donation -> Pledge     open pledges; record a delivery
Donation -> Campaign   owner check; mark the campaign completed
Campaign -> Donation   percent complete and urgency ranking
```

Data model: [`docs/diagrams/data-model.svg`](docs/diagrams/data-model.svg)

## Roles and access

| Action | Public | Donor | Organizer | Service |
|---|---|---|---|---|
| Register, log in, list and read campaigns, view progress | yes | yes | yes | yes |
| Create a pledge, list and cancel own pledges | | yes | | |
| Create a campaign | | | yes | |
| Close a campaign | | | own campaigns only | |
| Confirm a receipt, list donations | | | owner of the campaign | read |
| Mark a campaign completed, read internal routes | | | | yes |

Permissions are enforced in the backend, not only in the website.

## Security

- Signed tokens, password hashing, invite code for organizers, ownership checks on every write
- Cloudflare Turnstile (`TURNSTILE_MODE=off|enforce`, fails closed)
- Rate limits returning HTTP 429 (login 10/min, general 120/min, pledge creation 20/min, confirmations 30/min)
- Input validation, security headers, CORS allow-list, no `innerHTML` in the website
- Secrets in Secrets Manager (Turnstile secret, Resend API key); no secrets in the repository
- 28 live security tests with saved results in [`generated-files/evidence/`](generated-files/evidence/)

## Requirements

Docker Desktop (running), Node.js 20 or newer, AWS CLI v2, and Git Bash on Windows (or Linux/WSL).

## Quick start

```bash
bash generated-files/run-all.sh
```

This starts Floci, deploys the three services, encrypts the tables, uploads the website, creates the alarm and prints the
addresses (about 5 minutes the first time). Two optional keys are requested with hidden input: the Resend API key and the
Cloudflare Turnstile secret. Press Enter on both to run without e-mails and without the human check.

Open `http://localhost:4566/charity-frontend/index.html` (use `localhost`, not `127.0.0.1`).

## Manual setup

```bash
# 1. AWS profile for Floci
aws configure set aws_access_key_id test --profile floci
aws configure set aws_secret_access_key test --profile floci
aws configure set region us-east-1 --profile floci
aws configure set endpoint_url http://localhost:4566 --profile floci

# 2. Start Floci
cd generated-files/floci && docker compose up -d && cd ../..
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1

# 3. Deploy the three services (prints the API address and the organizer invite code)
bash deploy-all.sh

# 4. Put the API id in frontend/js/config.js, then start the website
cd frontend && npm install && npm start      # http://localhost:8080
```

Health checks:

```bash
curl http://<API-ID>.execute-api.localhost.floci.io:4566/api/health/campaigns
curl http://<API-ID>.execute-api.localhost.floci.io:4566/api/health/pledges
curl http://<API-ID>.execute-api.localhost.floci.io:4566/api/health/donations
```

## Tests

```bash
# unit and API tests (no Floci needed), in each service folder
npm install && npm test

# live security tests against a running deployment
bash ops/security-tests.sh <API-ID>
bash ops/security-tests.sh <API-ID> human     # Turnstile tests (TURNSTILE_MODE=enforce)

# load test with k6 (see ops/load-test/README.md)
k6 run -e API_URL=http://<API-ID>.execute-api.localhost.floci.io:4566 ops/load-test/api-load-test.js
```

## Operations

| Script | Purpose |
|---|---|
| `deploy-all.sh` | Deploys the three services in order with one shared token secret and warms them up |
| `ops/monitor.sh` | `setup` creates the metric filters and the alarm; without arguments shows logs, metric and alarm state |
| `ops/data-protection.sh` | `encrypt`, `status`, `backup`, `restore <Table>` for KMS encryption and DynamoDB backups |
| `ops/warmup.sh` | Wakes the Lambda functions before a demo |
| `ops/scaling-settings.sh` | Reserved concurrency and API throttle settings |
| `ops/load-test/` | k6 load test, rate-limit helper and saved results |

## Repository layout

```
campaign-service/            accounts, login, campaigns
pledge-service/              pledges
donation-progress-service/   confirmed donations and progress
frontend/                    static website
ops/                         monitoring, security tests, encryption, load test
dev-tools/                   local gateway and tests without Docker
generated-files/             Floci compose file, one-command setup, test evidence
docs/diagrams/               architecture and data model
docs/COMMANDS.md             command runbook, in run order
docs/COMMANDS-FROM-CHAT.md   full log of the commands used to set up, deploy and test the project
```

Each service folder has its own `package.json`, `README.md` and API contract in `docs/`.

## Configuration and secrets

Never commit `infra/deploy.env`, any `.env` file, `node_modules/` or `lambda.zip`; `.gitignore` already excludes them.
Each service documents its variables in its `.env.example`. The token-signing secret and invite code are generated per
deployment by `deploy-all.sh`.

## Known limitations

- Rate limiting is per Lambda container, not global.
- No transaction across services; a failed step is logged and not rolled back.
- Deadline closing and pledge expiry happen when data is read, not on a timer.
- Lists use DynamoDB `Scan` with filters, which is fine at this scale.
- The token-signing secret and invite code are Lambda environment variables.
- Floci stores IAM policies, API throttling and reserved concurrency but does not enforce them; WAF is not available.
- Idle Lambda containers are removed by Floci; `ops/warmup.sh` wakes them (the compose file raises the idle time to 30 minutes).
- Turnstile needs internet access; in `enforce` mode sign-in is refused when Cloudflare is unreachable.

## About this repository

This repository consolidates the complete project in one place, with the agreement of all team members. Each service is credited
to its owner in the table below. The team's submission repository is `momen7x/team37CharityDonationDrive`, where each member's
work is on their own branch.

## Team

| Member | Component |
|---|---|
| Mohamed Ahmed (Dahab) | Campaign service |
| Mohamed Ashraf | Pledge service |
| Moamen Amin | Donation and Progress service, frontend, operations |

Cloud Computing and Cloud Security, Team 37.
