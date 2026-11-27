# Load test results (Friday 27 Nov 2026, one laptop, Floci)

k6 against the public read routes, up to 10 virtual users for about 100 s. Floci Lambda container cap per function:
Run A = 1, Run B = 4, Run C = 4 with one Lambda container killed (`docker kill`, exit code 137) 30 s into the run.
The 429 counter (`rate_limited_429`) was 0 in all runs (rate limit raised for the test, then restored).

| | Run A (cap 1) | Run B (cap 4) | Run C (cap 4, one container killed) |
|---|---|---|---|
| Requests completed | 20 | 102 | 151 |
| Requests per second | 0.13 | 0.71 | 1.19 |
| Successful (200) answers, p95 | 29.5 s | 9.3 s | 15.9 s |
| `http_req_duration` p95 | 60.0 s | 54.6 s | 21.7 s |
| Failed requests (5xx or timeout) | 30% | 8% | 3% |

Reading: one container nearly stalls the system, four give about five times the throughput. The campaign list calls the Donation
service, which calls the Campaign service back, so the Campaign function needs at least two containers at once; with one, each
progress call times out after 5 s and the list shows 0 % (graceful fallback). After the crash Floci started a replacement and the
failure rate stayed under 5 %. These are single runs on one laptop, so they are noisy: do not quote exact ratios.
The raw k6 outputs (`run-A-cap1.*`, `run-B-cap4.*`, `run-C-crash.*`) are in the team repository.
