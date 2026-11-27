# Load test and failover drill (traffic handling)

Method from Lab 8 ("Scale and Secure"), adapted to this project: the services are **Lambda functions behind one API Gateway**,
so there is no load balancer to run. Lambda starts one container per concurrent request, which is the same idea as
"more servers share the traffic". What we can honestly measure on Floci is:

| Lab 8 | This project |
|---|---|
| Run A: one server | Floci keeps at most **1** Lambda container per function (`WARM_POOL_MAX_PER_FUNCTION=1`) |
| Run B: three servers behind the load balancer | at most **4** containers per function (our normal setting) |
| Run C: kill a server during the test | kill one Lambda container while k6 is running |
| ECS min 1 / max 4 | `bash ops/scaling-settings.sh apply` (reserved concurrency and API throttle, recorded on Floci) |

## Files

- `api-load-test.js`: the k6 script (read-only public routes, no login needed, up to 10 virtual users, about 100 s).
- `rate-limit.sh`: raises or restores the rate limit for the test (all k6 users come from your one address).
- `../scaling-settings.sh`: the max-concurrency and throttle settings.
- `results/`: put the saved outputs here (`run-A-cap1.txt`, `run-B-cap4.txt`, `run-C-crash.txt` and the `.json` summaries).

## Before you start (once)

1. Install k6 in **PowerShell**: `winget install k6 --source winget`. Close and reopen Git Bash, then `k6 version`.
2. Floci up, app deployed, and **at least one campaign exists** (create one on the website), so the list request has real work to do.
3. In Git Bash, in the project folder:

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
API_ID=$(aws apigatewayv2 get-apis --query "Items[?Name=='charity-http-api'].ApiId | [0]" --output text | tr -d '\r')
export API_URL="http://$API_ID.execute-api.localhost.floci.io:4566"
echo $API_URL
bash ops/scaling-settings.sh apply            # screenshot the status lines for the report
bash ops/load-test/rate-limit.sh raise
mkdir -p ops/load-test/results
```

## Run A: one container per function

Edit the Floci compose file you start Floci with (for example `~/OneDrive/Desktop/CharityTeam37/floci/docker-compose.yml`):
change `FLOCI_SERVICES_LAMBDA_WARM_POOL_MAX_PER_FUNCTION: "4"` to `"1"`, then restart Floci (the data is kept in its volume):

```bash
cd ~/OneDrive/Desktop/CharityTeam37/floci          # the folder with that compose file
sed -i 's/WARM_POOL_MAX_PER_FUNCTION: "4"/WARM_POOL_MAX_PER_FUNCTION: "1"/' docker-compose.yml
docker compose up -d --force-recreate
cd -                                               # back to the project folder
bash ops/warmup.sh $API_ID
k6 run -e API_URL=$API_URL --summary-export=ops/load-test/results/run-A-cap1.json ops/load-test/api-load-test.js | tee ops/load-test/results/run-A-cap1.txt
```

## Run B: up to four containers per function

```bash
cd ~/OneDrive/Desktop/CharityTeam37/floci
sed -i 's/WARM_POOL_MAX_PER_FUNCTION: "1"/WARM_POOL_MAX_PER_FUNCTION: "4"/' docker-compose.yml
docker compose up -d --force-recreate
cd -
bash ops/warmup.sh $API_ID
k6 run -e API_URL=$API_URL --summary-export=ops/load-test/results/run-B-cap4.json ops/load-test/api-load-test.js | tee ops/load-test/results/run-B-cap4.txt
```

## Run C: crash drill (keep the setting from Run B)

Open a **second** Git Bash window. In window 1 start the test again:

```bash
k6 run -e API_URL=$API_URL --summary-export=ops/load-test/results/run-C-crash.json ops/load-test/api-load-test.js | tee ops/load-test/results/run-C-crash.txt
```

About 30 seconds later, in window 2, list the containers and kill one that runs a Lambda function
(its name or image mentions `lambda` or one of the `charity-...-api` function names; do **not** kill the Floci container itself):

```bash
docker ps --format '{{.ID}}  {{.Names}}  {{.Image}}'
docker kill <container-id-of-a-lambda-container>
```

Expected result: a few requests that were already running on that container fail at the moment of the crash, then Floci starts a
replacement container for the next request and the test carries on. `http_req_failed` stays well under the 5 % threshold.
If it does not, write the number and the reason in your results file; an honest result is a valid result.

## Clean up (important)

```bash
bash ops/load-test/rate-limit.sh reset       # restores the normal rate limit
bash ops/load-test/rate-limit.sh show        # all three should say: not set (default 120 per minute)
bash ops/warmup.sh $API_ID
```

Run B leaves Floci at the normal cap of 4, so nothing else to restore.
Leave the files in `ops/load-test/results/` and commit them (they contain no secrets).

## Results table (fill in from the k6 summaries)

| | Run A (cap 1) | Run B (cap 4) | Run C (crash during run) |
|---|---|---|---|
| `http_req_duration` p(95) | | | |
| `duration_200_ms` p(95) | | | |
| `http_req_failed` | | | |
| `http_reqs` per second | | | |
| `rate_limited_429` | | | |

## What to write in the report (adapt to your numbers)

> **Traffic handling.** The three services run as AWS Lambda functions behind one API Gateway. Lambda scales out by starting one
> container per concurrent request, so no state is kept in a container's memory: users, campaigns, pledges and donations live in
> DynamoDB, and tokens are signed (stateless). We load-tested the public read routes with Grafana k6 (up to 10 virtual users,
> about 100 s) with the container cap set to 1 and then to 4 per function (Floci setting), and killed a container during a run.
> Results: *(p95, failures and requests per second for runs A, B and C)*. On Floci every container shares one laptop CPU, so a higher
> cap helps less than it would on real AWS, where each container gets its own CPU.
> Controls that limit abuse and cost: Cloudflare Turnstile on login and sign-up, per-client rate limits that return HTTP 429
> (login 10 per minute, general 120 per minute, pledge creation 20, confirmations 30), reserved concurrency of 20 per function and a
> throttle of 100 requests per second on the API (set in `ops/scaling-settings.sh`).
> **Limits:** the rate limiter counts inside each container's memory, so it is per container and not a global limit; API Gateway
> throttling, reserved concurrency and a WAF are stored by Floci but not enforced, and on a real account they would be the stronger
> controls (together with an SQS queue in front of slow work).
