# Every terminal command given during the project (extracted from the chat export)

Extracted automatically, in chat order, with the time of the request that led to each block. Some blocks were examples, were later replaced,
or failed: check the time against the chat. Secrets are redacted. Run commands from the project folder.

## 1. 2026-11-21 01:01:26

```bash
npm start
```

## 2. 2026-11-21 20:47:25

```bash
git status                # .env must NOT appear in the list
```

## 3. 2026-11-21 20:57:08

```bash
docker ps
```

## 4. 2026-11-21 20:57:08

```bash
aws s3 ls
aws dynamodb list-tables
aws lambda list-functions
```

## 5. 2026-11-21 21:01:31

```bash
docker ps
```

## 6. 2026-11-21 21:01:31

```bash
aws s3 ls
aws dynamodb list-tables
aws lambda list-functions
```

## 7. 2026-11-21 21:04:04

```bash
docker ps
```

## 8. 2026-11-21 21:04:04

```bash
aws s3 ls
```

## 9. 2026-11-21 21:06:00

```bash
mkdir -p ~/OneDrive/Desktop/CharityTeam37/floci
cd ~/OneDrive/Desktop/CharityTeam37/floci
```

## 10. 2026-11-21 21:06:00

```bash
cat > docker-compose.yml <<'EOF'
services:
  floci:
    image: floci/floci:latest
    user: root
    ports:
      - "4566:4566"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
EOF
```

## 11. 2026-11-21 21:06:00

```bash
docker compose up -d
docker ps
```

## 12. 2026-11-21 21:06:57

```bash
ls
```

## 13. 2026-11-21 21:06:57

```bash
mkdir -p ~/OneDrive/Desktop/CharityTeam37/floci
cd ~/OneDrive/Desktop/CharityTeam37/floci

cat > docker-compose.yml <<'EOF'
services:
  floci:
    image: floci/floci:latest
    user: root
    ports:
      - "4566:4566"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
EOF
```

## 14. 2026-11-21 21:06:57

```bash
docker compose up -d
docker ps
```

## 15. 2026-11-21 21:09:03

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
aws s3 ls
aws dynamodb list-tables
aws lambda list-functions
```

## 16. 2026-11-21 21:09:03

```bash
aws: command not found: the AWS CLI isn't installed on this PC.
```

## 17. 2026-11-21 21:09:36

```bash
aws secretsmanager create-secret --name charity/token-secret --secret-string "test-value-123"
aws secretsmanager get-secret-value --secret-id charity/token-secret --query SecretString --output text
```

## 18. 2026-11-21 21:09:36

```bash
KEY_ID=$(aws kms create-key --description charity-test --query KeyMetadata.KeyId --output text)
echo "$KEY_ID"
echo -n hello > plain.txt
aws kms encrypt --key-id "$KEY_ID" --plaintext fileb://plain.txt --query CiphertextBlob --output text | base64 -d > cipher.bin
aws kms decrypt --ciphertext-blob fileb://cipher.bin --query Plaintext --output text | base64 -d; echo
```

## 19. 2026-11-21 21:09:36

```bash
aws cloudwatch put-metric-alarm --alarm-name charity-test --namespace Charity --metric-name SecurityEvents \
  --statistic Sum --period 60 --evaluation-periods 1 --threshold 3 --comparison-operator GreaterThanOrEqualToThreshold
aws cloudwatch put-metric-data --namespace Charity --metric-name SecurityEvents --value 5
```

## 20. 2026-11-21 21:09:36

```bash
aws cloudwatch describe-alarms --alarm-names charity-test --query "MetricAlarms[0].StateValue" --output text
```

## 21. 2026-11-21 21:14:12

```bash
aws secretsmanager get-secret-value --secret-id charity/token-secret --query SecretString --output text
```

## 22. 2026-11-21 21:14:12

```bash
aws secretsmanager create-secret --name charity/token-secret --secret-string "test-value-123"
```

## 23. 2026-11-21 21:15:15

```bash
KEY_ID=$(aws kms create-key --description charity-test --query KeyMetadata.KeyId --output text)
echo "$KEY_ID"
echo -n hello > plain.txt
aws kms encrypt --key-id "$KEY_ID" --plaintext fileb://plain.txt --query CiphertextBlob --output text | base64 -d > cipher.bin
aws kms decrypt --ciphertext-blob fileb://cipher.bin --query Plaintext --output text | base64 -d; echo
```

## 24. 2026-11-21 21:15:37

```bash
aws cloudwatch put-metric-alarm --alarm-name charity-test --namespace Charity --metric-name SecurityEvents --statistic Sum --period 60 --evaluation-periods 1 --threshold 3 --comparison-operator GreaterThanOrEqualToThreshold
aws cloudwatch put-metric-data --namespace Charity --metric-name SecurityEvents --value 5
```

## 25. 2026-11-21 21:15:37

```bash
aws cloudwatch describe-alarms --alarm-names charity-test --query "MetricAlarms[0].StateValue" --output text
```

## 26. 2026-11-21 21:19:57

```bash
rm -f plain.txt cipher.bin
aws secretsmanager delete-secret --secret-id charity/token-secret --force-delete-without-recovery
aws cloudwatch delete-alarms --alarm-names charity-test
```

## 27. 2026-11-21 21:19:57

```bash
npm install
npm test
```

## 28. 2026-11-21 21:27:14

```bash
npm test
```

## 29. 2026-11-21 21:27:42

```bash
cp infra/deploy.env.example infra/deploy.env
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## 30. 2026-11-21 21:27:42

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
bash infra/deploy.sh
```

## 31. 2026-11-21 21:32:49

```bash
# 1. health
curl -i http://918bb3b597.execute-api.localhost.floci.io:4566/api/health/campaigns

# 2. register an organizer (replace ORG-DEMO with YOUR invite code)
curl -i -X POST http://918bb3b597.execute-api.localhost.floci.io:4566/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Organizer","email":"org@test.com","password":"Organizer123","role":"organizer","inviteCode":"<INVITE-CODE>"}'

# 3. log in
curl -i -X POST http://918bb3b597.execute-api.localhost.floci.io:4566/api/tokens \
  -H "Content-Type: application/json" \
  -d '{"email":"org@test.com","password":"Organizer123"}'
```

## 32. 2026-11-21 21:35:01

```bash
grep INVITE_CODE infra/deploy.env
```

## 33. 2026-11-21 21:35:01

```bash
API=http://918bb3b597.execute-api.localhost.floci.io:4566

curl -i -X POST $API/api/users -H "Content-Type: application/json" \
  -d '{"name":"Test Organizer","email":"org@test.com","password":"Organizer123","role":"organizer","inviteCode":"<INVITE-CODE>"}'

curl -i -X POST $API/api/users -H "Content-Type: application/json" \
  -d '{"name":"Test Donor","email":"donor@test.com","password":"Donor1234","role":"donor"}'

curl -i -X POST $API/api/tokens -H "Content-Type: application/json" \
  -d '{"email":"org@test.com","password":"Organizer123"}'
```

## 34. 2026-11-21 21:39:59

```bash
cd ../donation-progress-service        # from campaign-service
npm install && npm test                # fix the table name here too, see below
cp infra/deploy.env.example infra/deploy.env
```

## 35. 2026-11-21 21:39:59

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
bash infra/deploy.sh
```

## 36. 2026-11-21 21:55:23

```bash
cd donation-progress-service
```

## 37. 2026-11-21 21:55:23

```bash
npm install && npm test
cp infra/deploy.env.example infra/deploy.env
```

## 38. 2026-11-21 21:55:23

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
bash infra/deploy.sh
```

## 39. 2026-11-21 21:57:26

```bash
bash infra/deploy.sh
```

## 40. 2026-11-21 21:59:38

```bash
curl http://918bb3b597.execute-api.localhost.floci.io:4566/api/health/donations
```

## 41. 2026-11-21 21:59:38

```bash
cd ../pledge-service
npm install && npm test
cp infra/deploy.env.example infra/deploy.env
```

## 42. 2026-11-21 21:59:38

```bash
bash infra/deploy.sh
```

## 43. 2026-11-21 22:03:17

```bash
API=http://918bb3b597.execute-api.localhost.floci.io:4566
```

## 44. 2026-11-21 22:03:17

```bash
ORG=$(tok org@test.com Organizer123)
DON=$(tok donor@test.com Donor1234)

curl -s -X POST $API/api/campaigns -H "$J" -H "Authorization: Bearer $ORG" \
  -d '{"title":"Winter Blankets","description":"Test","deadline":"2026-12-31","items":[{"name":"Blankets","target":20}]}' | tee campaign.json; echo
CID=$(node -pe "JSON.parse(require('fs').readFileSync('campaign.json','utf8')).id")
curl -s $API/api/campaigns/$CID/progress; echo
```

## 45. 2026-11-21 22:03:17

```bash
curl -s -X POST $API/api/pledges -H "$J" -H "Authorization: Bearer $DON" \
  -d "{\"campaignId\":\"$CID\",\"item\":\"Blankets\",\"quantity\":15}" | tee pledge.json; echo
curl -s -X POST $API/api/pledges -H "$J" -H "Authorization: Bearer $DON" \
  -d "{\"campaignId\":\"$CID\",\"item\":\"Blankets\",\"quantity\":10}"; echo
```

## 46. 2026-11-21 22:03:17

```bash
PID=$(node -pe "JSON.parse(require('fs').readFileSync('pledge.json','utf8')).id")
curl -s -X POST $API/api/donations -H "$J" -H "Authorization: Bearer $DON" -d "{\"pledgeId\":\"$PID\",\"quantityReceived\":10}"; echo
curl -s -X POST $API/api/donations -H "$J" -H "Authorization: Bearer $ORG" -d "{\"pledgeId\":\"$PID\",\"quantityReceived\":10}"; echo
curl -s $API/api/campaigns/$CID/progress; echo
```

## 47. 2026-11-21 22:03:17

```bash
aws logs tail /aws/lambda/charity-pledge-api --since 10m --format short
```

## 48. 2026-11-21 22:08:59

```bash
cd ..
for s in campaign-service donation-progress-service pledge-service; do
  echo -n "$s  "; grep '^TOKEN_SECRET=<TOKEN-SECRET> $s/infra/deploy.env | sha256sum | cut -c1-8
```

## 49. 2026-11-21 22:08:59

```bash
aws logs tail /aws/lambda/charity-donation-api --since 15m --format short
```

## 50. 2026-11-21 22:10:25

```bash
LINE=$(grep '^TOKEN_SECRET=<TOKEN-SECRET> campaign-service/infra/deploy.env)
for s in donation-progress-service pledge-service; do
  grep -v '^TOKEN_SECRET=<TOKEN-SECRET> $s/infra/deploy.env > $s/infra/deploy.env.tmp
  printf '%s\n' "$LINE" >> $s/infra/deploy.env.tmp
  mv $s/infra/deploy.env.tmp $s/infra/deploy.env
```

## 51. 2026-11-21 22:10:25

```bash
for s in campaign-service donation-progress-service pledge-service; do
  echo -n "$s  "; grep '^TOKEN_SECRET=<TOKEN-SECRET> $s/infra/deploy.env | sha256sum | cut -c1-8
```

## 52. 2026-11-21 22:10:25

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
```

## 53. 2026-11-21 22:10:25

```bash
API=http://918bb3b597.execute-api.localhost.floci.io:4566
curl -s $API/api/campaigns/$CID/progress; echo
```

## 54. 2026-11-21 22:13:34

```bash
echo "--- pledge 15 (should be 201)"
curl -s -X POST $API/api/pledges -H "$J" -H "Authorization: Bearer $DON" \
  -d "{\"campaignId\":\"$CID\",\"item\":\"Blankets\",\"quantity\":15}" | tee pledge.json; echo
PID=$(node -pe "JSON.parse(require('fs').readFileSync('pledge.json','utf8')).id")

echo "--- pledge 10 more (should be 409 EXCEEDS_REMAINING_NEED)"
curl -s -X POST $API/api/pledges -H "$J" -H "Authorization: Bearer $DON" \
  -d "{\"campaignId\":\"$CID\",\"item\":\"Blankets\",\"quantity\":10}"; echo

echo "--- donor tries to confirm (should be 403)"
curl -s -X POST $API/api/donations -H "$J" -H "Authorization: Bearer $DON" \
  -d "{\"pledgeId\":\"$PID\",\"quantityReceived\":10}"; echo

echo "--- organizer confirms 10 (should be 201, pledgeStatus partial)"
curl -s -X POST $API/api/donations -H "$J" -H "Authorization: Bearer $ORG" \
  -d "{\"pledgeId\":\"$PID\",\"quantityReceived\":10}"; echo

echo "--- progress (received 10, pledged 5, remaining 5)"
curl -s $API/api/campaigns/$CID/progress; echo
```

## 55. 2026-11-21 22:14:18

```bash
npm start
```

## 56. 2026-11-21 22:16:41

```bash
cd ../charity-frontend
```

## 57. 2026-11-21 22:16:41

```bash
npm start
```

## 58. 2026-11-21 22:28:09

```bash
export const CONFIG = {
```

## 59. 2026-11-21 22:33:45

```bash
curl -i http://918bb3b597.execute-api.localhost.floci.io:4566/api/campaigns -H "Origin: http://localhost:8080"
```

## 60. 2026-11-21 22:34:36

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-frontend
grep -n "USE_MOCK\|API_BASE_URL\|localhost:3000\|floci" js/config.js
```

## 61. 2026-11-21 22:36:15

```bash
sed -i "14s|.*|  API_BASE_URL: 'http://918bb3b597.execute-api.localhost.floci.io:4566',|" js/config.js
grep -n "API_BASE_URL" js/config.js
```

## 62. 2026-11-21 22:37:01

```bash
curl -i http://918bb3b597.execute-api.localhost.floci.io:4566/api/campaigns -H "Origin: http://localhost:8080"
```

## 63. 2026-11-21 22:37:29

```bash
grep -n "API_BASE_URL" ~/OneDrive/Desktop/CharityTeam37/charity-frontend/js/config.js
```

## 64. 2026-11-21 22:37:29

```bash
npx http-server -p 8080 -c-1
```

## 65. 2026-11-21 22:39:06

```bash
curl http://918bb3b597.execute-api.localhost.floci.io:4566/api/health/campaigns
```

## 66. 2026-11-21 22:39:33

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-frontend
npx http-server -p 8080 -c-1
```

## 67. 2026-11-21 22:43:47

```bash
grep -n "API_BASE_URL" js/config.js
npx http-server -p 8080 -c-1
```

## 68. 2026-11-21 22:45:58

```bash
curl -i http://918bb3b597.execute-api.localhost.floci.io:4566/api/campaigns -H "Origin: http://localhost:8080"
```

## 69. 2026-11-21 22:47:24

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-frontend
sed -i "s|https://YOUR-API-URL|http://918bb3b597.execute-api.localhost.floci.io:4566|g" index.html
grep -n "connect-src" index.html
```

## 70. 2026-11-23 20:07:12

```bash
aws dynamodb list-tables         # should list the 4 Charity tables
```

## 71. 2026-11-23 20:07:12

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
```

## 72. 2026-11-23 20:07:12

```bash
aws apigatewayv2 update-stage --api-id $API_ID --stage-name '$default' \
  --default-route-settings ThrottlingBurstLimit=2,ThrottlingRateLimit=1

for i in $(seq 1 15); do
  curl -s -o /dev/null -w "%{http_code} " http://$API_ID.execute-api.localhost.floci.io:4566/api/health/campaigns
```

## 73. 2026-11-23 20:10:19

```bash
cd ~/OneDrive/Desktop/CharityTeam37/floci
docker compose up -d
docker ps          # floci container, (healthy), 4566 in PORTS
```

## 74. 2026-11-23 20:10:19

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
aws dynamodb list-tables
aws lambda list-functions --query "Functions[].FunctionName"
```

## 75. 2026-11-23 20:10:19

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
for s in campaign-service donation-progress-service pledge-service; do
```

## 76. 2026-11-23 20:10:19

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-frontend
npx http-server -p 8080 -c-1
```

## 77. 2026-11-23 20:13:05

```bash
aws dynamodb list-tables
aws lambda list-functions --query "Functions[].FunctionName"
```

## 78. 2026-11-23 20:13:32

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
for s in campaign-service donation-progress-service pledge-service; do
  echo "######## $s"
```

## 79. 2026-11-23 20:13:32

```bash
sed -i "14s|.*|  API_BASE_URL: 'http://NEWID.execute-api.localhost.floci.io:4566',|" js/config.js
grep -n API_BASE_URL js/config.js
```

## 80. 2026-11-23 20:13:32

```bash
npx http-server -p 8080 -c-1
```

## 81. 2026-11-23 20:19:24

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-frontend
sed -i "14s|.*|  API_BASE_URL: 'http://2cb14945c5.execute-api.localhost.floci.io:4566',|" js/config.js
grep -n API_BASE_URL js/config.js
```

## 82. 2026-11-23 20:19:24

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
API=http://2cb14945c5.execute-api.localhost.floci.io:4566
INVITE=$(grep '^INVITE_CODE=<INVITE-CODE> campaign-service/infra/deploy.env | cut -d= -f2- | tr -d '\r')
curl -s -X POST $API/api/users -H "Content-Type: application/json" \
  -d "{\"name\":\"Test Organizer\",\"email\":\"org@test.com\",\"password\":\"Organizer123\",\"role\":\"organizer\",\"inviteCode\":\"$INVITE\"}"; echo
curl -s -X POST $API/api/users -H "Content-Type: application/json" \
  -d '{"name":"Test Donor","email":"donor@test.com","password":"Donor1234","role":"donor"}'; echo
```

## 83. 2026-11-23 20:19:24

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-frontend
npx http-server -p 8080 -c-1
```

## 84. 2026-11-23 20:20:46

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-frontend
sed -i "s|http://918bb3b597.execute-api.localhost.floci.io:4566|http://*.execute-api.localhost.floci.io:4566|g" index.html
grep -n "connect-src" index.html
```

## 85. 2026-11-23 20:22:40

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
API=http://2cb14945c5.execute-api.localhost.floci.io:4566
INVITE=$(grep '^INVITE_CODE=<INVITE-CODE> campaign-service/infra/deploy.env | cut -d= -f2- | tr -d '\r')
curl -s -X POST $API/api/users -H "Content-Type: application/json" \
  -d "{\"name\":\"Test Organizer\",\"email\":\"org@test.com\",\"password\":\"Organizer123\",\"role\":\"organizer\",\"inviteCode\":\"$INVITE\"}"; echo
curl -s -X POST $API/api/users -H "Content-Type: application/json" \
  -d '{"name":"Test Donor","email":"donor@test.com","password":"Donor1234","role":"donor"}'; echo
```

## 86. 2026-11-23 20:24:08

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
API_ID=2cb14945c5
aws apigatewayv2 update-stage --api-id $API_ID --stage-name '$default' \
  --default-route-settings ThrottlingBurstLimit=2,ThrottlingRateLimit=1

for i in $(seq 1 15); do
  curl -s -o /dev/null -w "%{http_code} " http://$API_ID.execute-api.localhost.floci.io:4566/api/health/campaigns
```

## 87. 2026-11-23 20:26:51

```bash
cd ~/OneDrive/Desktop/CharityTeam37/floci
cat > docker-compose.yml <<'EOF'
services:
  floci:
    image: floci/floci:latest
    user: root
    ports:
      - "4566:4566"
    environment:
      FLOCI_STORAGE_MODE: persistent
      FLOCI_STORAGE_PERSISTENT_PATH: /app/data
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
      - floci-data:/app/data
volumes:
  floci-data:
EOF
docker compose up -d --force-recreate
docker ps
```

## 88. 2026-11-23 20:26:51

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
for s in campaign-service donation-progress-service pledge-service; do
```

## 89. 2026-11-23 20:26:51

```bash
API=http://NEWID.execute-api.localhost.floci.io:4566
curl -s -X POST $API/api/users -H "Content-Type: application/json" \
  -d '{"name":"Test Donor","email":"donor@test.com","password":"Donor1234","role":"donor"}'; echo
```

## 90. 2026-11-23 20:26:51

```bash
cd ~/OneDrive/Desktop/CharityTeam37/floci
docker compose restart
```

## 91. 2026-11-23 20:26:51

```bash
docker ps
aws dynamodb list-tables
curl -s -X POST $API/api/tokens -H "Content-Type: application/json" \
  -d '{"email":"donor@test.com","password":"Donor1234"}' | head -c 80; echo
```

## 92. 2026-11-23 20:28:05

```bash
for i in $(seq 1 15); do curl -s -o /dev/null -w "%{http_code} " http://2cb14945c5.execute-api.localhost.floci.io:4566/api/health/campaigns; done; echo
```

## 93. 2026-11-23 20:28:05

```bash
cd ~/OneDrive/Desktop/CharityTeam37/floci
cat > docker-compose.yml <<'EOF'
services:
  floci:
    image: floci/floci:latest
    user: root
    ports:
      - "4566:4566"
    environment:
      FLOCI_STORAGE_MODE: persistent
      FLOCI_STORAGE_PERSISTENT_PATH: /app/data
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
      - floci-data:/app/data
volumes:
  floci-data:
EOF
docker compose up -d --force-recreate
docker ps
```

## 94. 2026-11-23 20:30:32

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
for s in campaign-service donation-progress-service pledge-service; do (cd $s && bash infra/deploy.sh); done
```

## 95. 2026-11-23 20:30:32

```bash
API=http://NEWID.execute-api.localhost.floci.io:4566
curl -s -X POST $API/api/users -H "Content-Type: application/json" \
  -d '{"name":"Test Donor","email":"donor@test.com","password":"Donor1234","role":"donor"}'; echo
curl -s -X POST $API/api/tokens -H "Content-Type: application/json" \
  -d '{"email":"donor@test.com","password":"Donor1234"}' | head -c 60; echo
```

## 96. 2026-11-23 20:30:32

```bash
cd ~/OneDrive/Desktop/CharityTeam37/floci
docker compose restart
```

## 97. 2026-11-23 20:30:32

```bash
docker ps
aws dynamodb list-tables
aws lambda list-functions --query "Functions[].FunctionName"
curl -s -X POST $API/api/tokens -H "Content-Type: application/json" \
  -d '{"email":"donor@test.com","password":"Donor1234"}' | head -c 60; echo
```

## 98. 2026-11-23 20:34:35

```bash
API=http://68ae605157.execute-api.localhost.floci.io:4566
curl -s -X POST $API/api/users -H "Content-Type: application/json" \
  -d '{"name":"Test Donor","email":"donor@test.com","password":"Donor1234","role":"donor"}'; echo
curl -s -X POST $API/api/tokens -H "Content-Type: application/json" \
  -d '{"email":"donor@test.com","password":"Donor1234"}' | head -c 60; echo
```

## 99. 2026-11-23 20:34:35

```bash
cd ~/OneDrive/Desktop/CharityTeam37/floci
docker compose restart
```

## 100. 2026-11-23 20:34:35

```bash
docker ps
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
aws dynamodb list-tables
aws lambda list-functions --query "Functions[].FunctionName"
curl -s -X POST $API/api/tokens -H "Content-Type: application/json" \
  -d '{"email":"donor@test.com","password":"Donor1234"}' | head -c 60; echo
```

## 101. 2026-11-23 20:36:25

```bash
cd ~/OneDrive/Desktop/CharityTeam37/floci
docker compose restart
```

## 102. 2026-11-23 20:36:25

```bash
docker ps
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
aws dynamodb list-tables
aws lambda list-functions --query "Functions[].FunctionName"
curl -s -X POST $API/api/tokens -H "Content-Type: application/json" \
  -d '{"email":"donor@test.com","password":"Donor1234"}' | head -c 60; echo
```

## 103. 2026-11-23 20:36:25

```bash
docker ps shows (healthy).
```

## 104. 2026-11-23 20:37:38

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-frontend
sed -i "14s|.*|  API_BASE_URL: 'http://68ae605157.execute-api.localhost.floci.io:4566',|" js/config.js
grep -n API_BASE_URL js/config.js
```

## 105. 2026-11-23 20:37:38

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
aws s3 mb s3://charity-frontend
aws s3 sync . s3://charity-frontend \
  --exclude "node_modules/*" --exclude ".git/*" --exclude "docs/*" \
  --exclude "*.md" --exclude "package*.json" --exclude "vercel.json" --exclude ".gitignore"
aws s3 ls s3://charity-frontend --recursive | head -20
```

## 106. 2026-11-23 20:37:38

```bash
curl -sI http://localhost:4566/charity-frontend/js/app.js | grep -i content-type
```

## 107. 2026-11-23 20:43:14

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/donation-progress-service
npm install && npm test
cd ../campaign-service && npm test
```

## 108. 2026-11-23 20:43:14

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
read -s -p "Resend API key: " RESEND_KEY; echo
aws secretsmanager create-secret --name charity/resend-api-key --secret-string "$RESEND_KEY"
unset RESEND_KEY
```

## 109. 2026-11-23 20:43:14

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
for s in campaign-service donation-progress-service; do (cd $s && bash infra/deploy.sh); done
```

## 110. 2026-11-23 20:43:14

```bash
aws logs tail /aws/lambda/charity-donation-api --since 10m --format short | grep email_
```

## 111. 2026-11-23 20:49:22

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/donation-progress-service
npm install && npm test
cd ../campaign-service && npm test
```

## 112. 2026-11-23 20:50:38

```bash
ls ~/Downloads | grep -i -E "patch|resend|charity"
find ~ -maxdepth 4 -iname "patch-resend*.zip" 2>/dev/null
```

## 113. 2026-11-23 20:50:38

```bash
ls ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/donation-progress-service/services
```

## 114. 2026-11-23 20:52:40

```bash
ls ~/Downloads | grep -i patch
```

## 115. 2026-11-23 20:55:00

```bash
cd PATH-TO-YOUR-LAB7-PROJECT
cat infra/floci/docker-compose.yml
```

## 116. 2026-11-23 20:56:02

```bash
ls ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/donation-progress-service/services
```

## 117. 2026-11-23 20:56:02

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/donation-progress-service
npm install && npm test
cd ../campaign-service && npm test
```

## 118. 2026-11-23 20:57:36

```bash
ls ~/Downloads | grep -i patch
```

## 119. 2026-11-23 20:58:35

```bash
ls -t ~/Downloads | head -5
ls -t ~/OneDrive/Downloads 2>/dev/null | head -5
find ~ -maxdepth 5 -iname "patch-resend*" 2>/dev/null
```

## 120. 2026-11-23 20:59:29

```bash
ls ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/donation-progress-service/services
```

## 121. 2026-11-23 20:59:29

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/donation-progress-service
npm install && npm test
cd ../campaign-service && npm test
```

## 122. 2026-11-23 20:59:46

```bash
powershell -NoProfile -Command "Expand-Archive -Force -LiteralPath '$(cygpath -w ~/Downloads/Compressed/patch-resend.zip)' -DestinationPath '$(cygpath -w ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive)'"
ls ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/donation-progress-service/services
```

## 123. 2026-11-23 20:59:46

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/donation-progress-service
npm install && npm test
cd ../campaign-service && npm test
```

## 124. 2026-11-23 21:01:10

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
for s in donation-progress-service pledge-service; do
  sed -i "s/TableName: 'T',/TableName: 'TestTable',/; s/new DynamoStore('T', 'id'/new DynamoStore('TestTable', 'id'/" $s/tests/dynamo.test.js
```

## 125. 2026-11-23 21:01:10

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
read -s -p "Resend API key: " RESEND_KEY; echo
aws secretsmanager create-secret --name charity/resend-api-key --secret-string "$RESEND_KEY"
unset RESEND_KEY
```

## 126. 2026-11-23 21:04:49

```bash
aws secretsmanager get-secret-value --secret-id charity/resend-api-key --query SecretString --output text | tr -d '\r\n' | { read -r k; echo "starts with: ${k:0:3}   length: ${#k}"; }
```

## 127. 2026-11-23 21:04:49

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
for s in campaign-service donation-progress-service; do (cd $s && bash infra/deploy.sh); done
```

## 128. 2026-11-23 21:06:49

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
API=http://68ae605157.execute-api.localhost.floci.io:4566
```

## 129. 2026-11-23 21:06:49

```bash
MYMAIL="PUT-YOUR-RESEND-ACCOUNT-EMAIL-HERE"
INVITE=$(grep '^INVITE_CODE=<INVITE-CODE> campaign-service/infra/deploy.env | cut -d= -f2- | tr -d '\r')
curl -s -X POST $API/api/users -H "$J" -d "{\"name\":\"Test Organizer\",\"email\":\"org@test.com\",\"password\":\"Organizer123\",\"role\":\"organizer\",\"inviteCode\":\"$INVITE\"}"; echo
curl -s -X POST $API/api/users -H "$J" -d "{\"name\":\"Mail Donor\",\"email\":\"$MYMAIL\",\"password\":\"Donor1234\",\"role\":\"donor\"}"; echo
```

## 130. 2026-11-23 21:06:49

```bash
ORG=$(tok org@test.com Organizer123); DON=$(tok "$MYMAIL" Donor1234)
CID=$(curl -s -X POST $API/api/campaigns -H "$J" -H "Authorization: Bearer $ORG" -d '{"title":"Winter Blankets","description":"Test","deadline":"2026-12-31","items":[{"name":"Blankets","target":20}]}' | jid)
PID=$(curl -s -X POST $API/api/pledges -H "$J" -H "Authorization: Bearer $DON" -d "{\"campaignId\":\"$CID\",\"item\":\"Blankets\",\"quantity\":15}" | jid)
curl -s -X POST $API/api/donations -H "$J" -H "Authorization: Bearer $ORG" -d "{\"pledgeId\":\"$PID\",\"quantityReceived\":10}"; echo
```

## 131. 2026-11-23 21:06:49

```bash
aws logs tail /aws/lambda/charity-donation-api --since 5m --format short | grep -E "email_|notification_"
```

## 132. 2026-11-23 21:07:41

```bash
MYMAIL="yourname@example.com"
curl -s -X POST $API/api/users -H "$J" -d "{\"name\":\"Mail Donor\",\"email\":\"$MYMAIL\",\"password\":\"Donor1234\",\"role\":\"donor\"}"; echo
```

## 133. 2026-11-23 21:08:58

```bash
echo "organizer token length: ${#ORG}   donor token length: ${#DON}"
echo "campaign id: $CID"
echo "pledge id:   $PID"
```

## 134. 2026-11-23 21:08:58

```bash
curl -s -X POST $API/api/users -H "$J" -d "{\"name\":\"Mail Donor\",\"email\":\"$MYMAIL\",\"password\":\"Donor1234\",\"role\":\"donor\"}"; echo
```

## 135. 2026-11-23 21:09:33

```bash
curl -s -i -X POST $API/api/campaigns -H "$J" -H "Authorization: Bearer $ORG" \
  -d '{"title":"Winter Blankets","description":"Test","deadline":"2026-12-31","items":[{"name":"Blankets","target":20}]}'
```

## 136. 2026-11-23 21:09:33

```bash
aws logs tail /aws/lambda/charity-campaign-api --since 5m --format short | tail -15
```

## 137. 2026-11-23 21:10:06

```bash
ORG=$(tok org@test.com Organizer123); DON=$(tok "$MYMAIL" Donor1234)
CID=$(curl -s -X POST $API/api/campaigns -H "$J" -H "Authorization: Bearer $ORG" -d '{"title":"Winter Blankets 2","description":"Test","deadline":"2026-12-31","items":[{"name":"Blankets","target":20}]}' | jid)
echo "campaign id: $CID"
PLEDGE=$(curl -s -X POST $API/api/pledges -H "$J" -H "Authorization: Bearer $DON" -d "{\"campaignId\":\"$CID\",\"item\":\"Blankets\",\"quantity\":15}")
echo "pledge response: $PLEDGE"
PID=$(echo "$PLEDGE" | jid)
curl -s -X POST $API/api/donations -H "$J" -H "Authorization: Bearer $ORG" -d "{\"pledgeId\":\"$PID\",\"quantityReceived\":10}"; echo
```

## 138. 2026-11-23 21:10:06

```bash
aws logs tail /aws/lambda/charity-donation-api --since 5m --format short | grep -E "email_|notification_"
```

## 139. 2026-11-23 21:10:55

```bash
KEY=$(aws secretsmanager get-secret-value --secret-id charity/resend-api-key --query SecretString --output text | tr -d '\r\n')
echo "starts with: ${KEY:0:3}   length: ${#KEY}"
curl -s -i -X POST https://api.resend.com/emails -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" \
  -d "{\"from\":\"Charity Donation Drive <onboarding@resend.dev>\",\"to\":[\"$MYMAIL\"],\"subject\":\"key test\",\"text\":\"key test\"}" | grep -E "^HTTP|^\{"
unset KEY
```

## 140. 2026-11-23 21:11:39

```bash
echo "length: ${#RESEND_KEY}"
aws secretsmanager put-secret-value --secret-id charity/resend-api-key --secret-string "$RESEND_KEY" --query Name --output text
unset RESEND_KEY
```

## 141. 2026-11-23 21:11:39

```bash
echo "length: ${#KEY}"
curl -s -i -X POST https://api.resend.com/emails -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" \
  -d "{\"from\":\"Charity Donation Drive <onboarding@resend.dev>\",\"to\":[\"$MYMAIL\"],\"subject\":\"key test\",\"text\":\"key test\"}" | grep -E "^HTTP|^\{"
unset KEY
```

## 142. 2026-11-23 21:11:39

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
```

## 143. 2026-11-23 21:11:39

```bash
curl -s -X POST $API/api/donations -H "$J" -H "Authorization: Bearer $ORG" -d "{\"pledgeId\":\"$PID\",\"quantityReceived\":2}"; echo
```

## 144. 2026-11-23 21:11:39

```bash
aws logs tail /aws/lambda/charity-donation-api --since 5m --format short | grep -E "email_|notification_"
```

## 145. 2026-11-23 21:16:00

```bash
aws secretsmanager put-secret-value --secret-id charity/resend-api-key --secret-string 're_fWDP7dXr_Z7AhenAVTZnaoWnNF9aV5rKY' --query Name --output text
KEY=$(aws secretsmanager get-secret-value --secret-id charity/resend-api-key --query SecretString --output text | tr -d '\r\n')
echo "length: ${#KEY}"
curl -s -i -X POST https://api.resend.com/emails -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" \
  -d "{\"from\":\"Charity Donation Drive <onboarding@resend.dev>\",\"to\":[\"$MYMAIL\"],\"subject\":\"key test\",\"text\":\"key test\"}" | grep -E "^HTTP|^\{"
unset KEY
```

## 146. 2026-11-23 21:16:00

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
```

## 147. 2026-11-23 21:16:00

```bash
curl -s -X POST $API/api/donations -H "$J" -H "Authorization: Bearer $ORG" -d "{\"pledgeId\":\"$PID\",\"quantityReceived\":2}"; echo
```

## 148. 2026-11-23 21:16:00

```bash
aws logs tail /aws/lambda/charity-donation-api --since 5m --format short | grep -E "email_|notification_"
```

## 149. 2026-11-23 21:16:40

```bash
MYMAIL="your-real-resend-account-email"
curl -s -X POST $API/api/users -H "$J" -d "{\"name\":\"Mail Donor\",\"email\":\"$MYMAIL\",\"password\":\"Donor1234\",\"role\":\"donor\"}"; echo
KEY=$(aws secretsmanager get-secret-value --secret-id charity/resend-api-key --query SecretString --output text | tr -d '\r\n')
curl -s -i -X POST https://api.resend.com/emails -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" \
  -d "{\"from\":\"Charity Donation Drive <onboarding@resend.dev>\",\"to\":[\"$MYMAIL\"],\"subject\":\"key test\",\"text\":\"key test\"}" | grep -E "^HTTP|^\{"
unset KEY
```

## 150. 2026-11-23 21:16:40

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
```

## 151. 2026-11-23 21:16:40

```bash
ORG=$(tok org@test.com Organizer123); DON=$(tok "$MYMAIL" Donor1234)
CID=$(curl -s -X POST $API/api/campaigns -H "$J" -H "Authorization: Bearer $ORG" -d '{"title":"Winter Blankets 3","description":"Test","deadline":"2026-12-31","items":[{"name":"Blankets","target":20}]}' | jid)
PID=$(curl -s -X POST $API/api/pledges -H "$J" -H "Authorization: Bearer $DON" -d "{\"campaignId\":\"$CID\",\"item\":\"Blankets\",\"quantity\":15}" | jid)
curl -s -X POST $API/api/donations -H "$J" -H "Authorization: Bearer $ORG" -d "{\"pledgeId\":\"$PID\",\"quantityReceived\":10}"; echo
```

## 152. 2026-11-23 21:16:40

```bash
aws logs tail /aws/lambda/charity-donation-api --since 5m --format short | grep -E "email_|notification_"
```

## 153. 2026-11-23 21:17:21

```bash
MYMAIL="your-real-resend-account-email"
```

## 154. 2026-11-23 21:19:28

```bash
for p in campaigns donations pledges; do curl -s -o /dev/null -w "$p: %{http_code} (%{time_total}s)\n" $API/api/health/$p; done
ORG=$(tok org@test.com Organizer123); DON=$(tok "$MYMAIL" Donor1234)
CID=$(curl -s -X POST $API/api/campaigns -H "$J" -H "Authorization: Bearer $ORG" -d '{"title":"Winter Blankets 3","description":"Test","deadline":"2026-12-31","items":[{"name":"Blankets","target":20}]}' | jid)
echo "campaign id: $CID"
PLEDGE=$(curl -s -X POST $API/api/pledges -H "$J" -H "Authorization: Bearer $DON" -d "{\"campaignId\":\"$CID\",\"item\":\"Blankets\",\"quantity\":15}")
echo "pledge response: $PLEDGE" | cut -c1-200
PID=$(echo "$PLEDGE" | jid)
curl -s -X POST $API/api/donations -H "$J" -H "Authorization: Bearer $ORG" -d "{\"pledgeId\":\"$PID\",\"quantityReceived\":10}"; echo
```

## 155. 2026-11-23 21:19:28

```bash
aws logs tail /aws/lambda/charity-donation-api --since 5m --format short | grep -E "email_|notification_"
```

## 156. 2026-11-23 21:21:09

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
aws logs put-metric-filter --log-group-name /aws/lambda/charity-campaign-api --filter-name charity-security-events \
  --filter-pattern '{ $.event = "security_event" }' \
  --metric-transformations metricName=SecurityEvents,metricNamespace=Charity,metricValue=1
aws logs describe-metric-filters --log-group-name /aws/lambda/charity-campaign-api --query "metricFilters[].filterName" --output text

for i in 1 2 3 4 5; do curl -s -o /dev/null -w "%{http_code} " -X POST $API/api/tokens -H "$J" -d '{"email":"nobody@x.org","password":"wrong-password"}'; done; echo
curl -s -o /dev/null -w "no token: %{http_code}\n" -X POST $API/api/campaigns -H "$J" -d '{}'
```

## 157. 2026-11-23 21:21:09

```bash
aws logs filter-log-events --log-group-name /aws/lambda/charity-campaign-api --filter-pattern '{ $.event = "security_event" }' \
  --query "events[].message" --output text | cut -c1-300 | head -8
```

## 158. 2026-11-23 21:23:24

```bash
echo "--- raw tail"
aws logs tail /aws/lambda/charity-campaign-api --since 10m --format short | grep security_event | cut -c1-260 | head -5
echo "--- plain text filter"
aws logs filter-log-events --log-group-name /aws/lambda/charity-campaign-api --filter-pattern security_event \
  --query "events[].message" --output text | cut -c1-260 | head -5
```

## 159. 2026-11-23 21:24:08

```bash
aws logs put-metric-filter --log-group-name /aws/lambda/charity-campaign-api --filter-name charity-security-events \
  --filter-pattern '"security_event"' \
  --metric-transformations metricName=SecurityEvents,metricNamespace=Charity,metricValue=1
for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w "%{http_code} " -X POST $API/api/tokens -H "$J" -d '{"email":"nobody@x.org","password":"wrong-password"}'; done; echo
```

## 160. 2026-11-23 21:24:08

```bash
aws cloudwatch list-metrics --namespace Charity --query "Metrics[].MetricName" --output text
aws cloudwatch get-metric-statistics --namespace Charity --metric-name SecurityEvents \
  --start-time $(date -u -d '-15 minutes' +%Y-%m-%dT%H:%M:%SZ) --end-time $(date -u -d '+1 minute' +%Y-%m-%dT%H:%M:%SZ) \
  --period 60 --statistics Sum --query "Datapoints[].[Timestamp,Sum]" --output text
```

## 161. 2026-11-23 21:24:46

```bash
find ~ -maxdepth 5 -name "monitor*.sh" 2>/dev/null
```

## 162. 2026-11-23 21:24:46

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
mkdir -p ops
cp "PATH-FROM-ABOVE" ops/monitor.sh
```

## 163. 2026-11-23 21:24:46

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
bash ops/monitor.sh setup
```

## 164. 2026-11-23 21:24:46

```bash
for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w "%{http_code} " -X POST $API/api/tokens -H "$J" -d '{"email":"nobody@x.org","password":"wrong-password"}'; done; echo
curl -s -o /dev/null -w "no token: %{http_code}\n" -X POST $API/api/campaigns -H "$J" -d '{}'
```

## 165. 2026-11-23 21:24:46

```bash
bash ops/monitor.sh 5
```

## 166. 2026-11-23 21:25:49

```bash
find ~ -maxdepth 5 -name "monitor*.sh" 2>/dev/null
```

## 167. 2026-11-23 21:25:49

```bash
mkdir -p ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/ops
cp ~/Downloads/monitor.sh ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/ops/monitor.sh
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
```

## 168. 2026-11-23 21:25:49

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
bash ops/monitor.sh setup
```

## 169. 2026-11-23 21:25:49

```bash
API=http://68ae605157.execute-api.localhost.floci.io:4566
```

## 170. 2026-11-23 21:25:49

```bash
for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w "%{http_code} " -X POST $API/api/tokens -H "$J" -d '{"email":"nobody@x.org","password":"wrong-password"}'; done; echo
```

## 171. 2026-11-23 21:25:49

```bash
bash ops/monitor.sh
```

## 172. 2026-11-23 21:29:17

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
mkdir -p ops
cp ~/Downloads/monitor.sh ops/monitor.sh
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
bash ops/monitor.sh setup
```

## 173. 2026-11-23 21:29:40

```bash
API=http://68ae605157.execute-api.localhost.floci.io:4566
```

## 174. 2026-11-23 21:29:40

```bash
for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w "%{http_code} " -X POST $API/api/tokens -H "$J" -d '{"email":"nobody@x.org","password":"wrong-password"}'; done; echo
```

## 175. 2026-11-23 21:30:11

```bash
bash ops/monitor.sh
```

## 176. 2026-11-23 21:31:35

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
cp ~/Downloads/security-tests.sh ops/security-tests.sh
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
bash ops/security-tests.sh 68ae605157 2>&1 | tee ops/security-test-results.txt
```

## 177. 2026-11-23 21:38:41

```bash
API=http://68ae605157.execute-api.localhost.floci.io:4566
```

## 178. 2026-11-23 21:38:41

```bash
INVITE=$(grep '^INVITE_CODE=<INVITE-CODE> campaign-service/infra/deploy.env | cut -d= -f2- | tr -d '\r')
echo "invite code length: ${#INVITE}"
```

## 179. 2026-11-23 21:38:41

```bash
echo "--- register donor";     curl -s -m 60 -w '\nstatus %{http_code}\n' -X POST $API/api/users -H "$J" -d "{\"name\":\"dbg\",\"email\":\"$E-d@x.org\",\"password\":\"Password123x\",\"role\":\"donor\"}"
echo "--- register organizer"; curl -s -m 60 -w '\nstatus %{http_code}\n' -X POST $API/api/users -H "$J" -d "{\"name\":\"dbg\",\"email\":\"$E-o@x.org\",\"password\":\"Password123x\",\"role\":\"organizer\",\"inviteCode\":\"$INVITE\"}"
echo "--- login donor";        curl -s -m 60 -o /dev/null -w 'status %{http_code}\n' -X POST $API/api/tokens -H "$J" -d "{\"email\":\"$E-d@x.org\",\"password\":\"Password123x\"}"
```

## 180. 2026-11-23 21:39:08

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
ls -t ~/Downloads/security-tests*.sh | head -1
cp "$(ls -t ~/Downloads/security-tests*.sh | head -1)" ops/security-tests.sh
grep -c TMP ops/security-tests.sh
```

## 181. 2026-11-23 21:39:08

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
bash ops/security-tests.sh 68ae605157 2>&1 | tee ops/security-test-results.txt
```

## 182. 2026-11-23 21:41:20

```bash
cp ~/Downloads/security-tests.sh ops/security-tests.sh
grep -c TMP ops/security-tests.sh
```

## 183. 2026-11-23 21:42:29

```bash
API=http://68ae605157.execute-api.localhost.floci.io:4566
```

## 184. 2026-11-23 21:42:29

```bash
INVITE=$(grep '^INVITE_CODE=<INVITE-CODE> campaign-service/infra/deploy.env | cut -d= -f2- | tr -d '\r')
```

## 185. 2026-11-23 21:42:29

```bash
curl -s -o /dev/null -X POST $API/api/users -H "$J" -d "{\"name\":\"dbg\",\"email\":\"$E@x.org\",\"password\":\"Password123x\",\"role\":\"organizer\",\"inviteCode\":\"$INVITE\"}"
```

## 186. 2026-11-23 21:42:29

```bash
echo "token length: ${#T}"
curl -s -m 60 -w '\nstatus %{http_code}\n' -X POST $API/api/campaigns -H "$J" -H "Authorization: Bearer $T" -d '{"title":"sec test drive","description":"security tests","deadline":"2030-12-31","items":[{"name":"Blankets","target":10}]}'
aws logs filter-log-events --log-group-name /aws/lambda/charity-campaign-api --filter-pattern '"error"' --query 'events[-3:].message' --output text | tr -d '\r' | cut -c1-600
```

## 187. 2026-11-23 21:43:09

```bash
for i in 1 2 3; do curl -s -m 90 -o /dev/null -w "health %{http_code}\n" $API/api/health/campaigns; done
curl -s -m 60 -w '\nstatus %{http_code}\n' -X POST $API/api/campaigns -H "$J" -H "Authorization: Bearer $T" -d '{"title":"sec test drive","description":"security tests","deadline":"2030-12-31","items":[{"name":"Blankets","target":10}]}'
```

## 188. 2026-11-23 21:43:36

```bash
cp ~/Downloads/security-tests.sh ops/security-tests.sh
grep -c "sleep 4" ops/security-tests.sh
```

## 189. 2026-11-23 21:43:36

```bash
bash ops/security-tests.sh 68ae605157 2>&1 | tee ops/security-test-results.txt
```

## 190. 2026-11-23 21:47:25

```bash
curl -s -i -m 60 http://68ae605157.execute-api.localhost.floci.io:4566/api/health/campaigns | head -20
```

## 191. 2026-11-23 21:47:46

```bash
cp ~/Downloads/security-tests.sh ops/security-tests.sh
grep -c "T24" ops/security-tests.sh
```

## 192. 2026-11-23 21:47:46

```bash
bash ops/security-tests.sh 68ae605157 2>&1 | tee ops/security-test-results.txt
```

## 193. 2026-11-23 21:51:47

```bash
curl -s -i -m 60 http://68ae605157.execute-api.localhost.floci.io:4566/api/campaigns | head -16 | cut -c1-120
```

## 194. 2026-11-23 21:52:34

```bash
cd ~/OneDrive/Desktop/CharityTeam37/floci
sed -i 's|FLOCI_STORAGE_PERSISTENT_PATH: /app/data|&\n      FLOCI_SERVICES_LAMBDA_CONTAINER_IDLE_TIMEOUT_SECONDS: "86400"\n      FLOCI_SERVICES_LAMBDA_INIT_TIMEOUT_SECONDS: "60"|' docker-compose.yml
cat docker-compose.yml
docker compose up -d
```

## 195. 2026-11-23 21:52:34

```bash
aws lambda list-functions --query "Functions[].FunctionName" --output text | tr -d '\r'
```

## 196. 2026-11-23 21:54:14

```bash
docker inspect --format '{{range .Config.Env}}{{println .}}{{end}}' floci-floci-1 | grep LAMBDA
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
cp ~/Downloads/warmup.sh ops/warmup.sh
for fn in charity-campaign-api charity-pledge-api charity-donation-api; do aws lambda update-function-configuration --function-name $fn --timeout 30 --query Timeout --output text | tr -d '\r'; done
bash ops/warmup.sh 68ae605157
```

## 197. 2026-11-23 21:54:58

```bash
sed -i 's/ || echo fail//' ops/warmup.sh
cp ~/Downloads/security-tests.sh ops/security-tests.sh
grep -c 'HTTP\*' ops/security-tests.sh
bash ops/warmup.sh 68ae605157
bash ops/security-tests.sh 68ae605157 2>&1 | tee ops/security-test-results.txt
```

## 198. 2026-11-23 21:57:40

```bash
bash ops/monitor.sh 20
```

## 199. 2026-11-23 21:58:14

```bash
echo "alarms before: [$(aws cloudwatch describe-alarms --query 'MetricAlarms[].AlarmName' --output text | tr -d '\r')]"
bash ops/monitor.sh setup
```

## 200. 2026-11-23 21:58:14

```bash
bash ops/monitor.sh 20
```

## 201. 2026-11-23 22:04:49

```bash
grep '^INVITE_CODE=<INVITE-CODE> ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/campaign-service/infra/deploy.env
```

## 202. 2026-11-23 22:09:23

```bash
API=http://68ae605157.execute-api.localhost.floci.io:4566
```

## 203. 2026-11-23 22:09:23

```bash
echo "campaign id: $ID"
curl -s -m 60 -w '\nstatus %{http_code}\n' $API/api/campaigns/$ID | cut -c1-300
curl -s -m 60 -w '\nstatus %{http_code}\n' $API/api/campaigns/$ID/progress | cut -c1-300
```

## 204. 2026-11-23 22:12:48

```bash
docker ps --format '{{.Names}}  {{.Status}}'
curl -s -m 30 -w '\nstatus %{http_code}\n' -H "Host: 68ae605157.execute-api.localhost.floci.io:4566" http://localhost:4566/api/health/campaigns
```

## 205. 2026-11-23 22:13:53

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/campaign-service
cp ~/Downloads/campaignService.js services/campaignService.js
grep -c mapLimit services/campaignService.js
npm test 2>&1 | tail -8
```

## 206. 2026-11-23 22:15:27

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
cd ~/OneDrive/Desktop/CharityTeam37/floci
sed -i 's|CONTAINER_IDLE_TIMEOUT_SECONDS: "86400"|CONTAINER_IDLE_TIMEOUT_SECONDS: "1800"\n      FLOCI_SERVICES_LAMBDA_WARM_POOL_MAX_PER_FUNCTION: "4"|' docker-compose.yml
grep LAMBDA docker-compose.yml
docker ps -aq --filter name=floci-aws-charity | xargs -r docker rm -f > /dev/null
docker compose up -d
```

## 207. 2026-11-23 22:15:27

```bash
cd ../charity-donation-drive/campaign-service
bash infra/deploy.sh 2>&1 | tail -6
bash ../ops/warmup.sh 68ae605157
docker ps --format '{{.Names}}' | sed 's/-[0-9a-f]*$//' | sort | uniq -c
```

## 208. 2026-11-23 22:17:24

```bash
API=http://68ae605157.execute-api.localhost.floci.io:4566
for i in 1 2 3; do curl -s -o /dev/null -m 60 -w "campaign list: %{http_code} in %{time_total}s\n" $API/api/campaigns; done
docker ps --format '{{.Names}}' | sed 's/-[0-9a-f]*$//' | sort | uniq -c
```

## 209. 2026-11-23 22:21:32

```bash
grep '^INVITE_CODE=<INVITE-CODE> ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/campaign-service/infra/deploy.env
```

## 210. 2026-11-23 22:29:50

```bash
aws logs filter-log-events --log-group-name /aws/lambda/charity-donation-api --filter-pattern '"email_"' --query 'events[-3:].message' --output text | tr -d '\r' | cut -c1-300
```

## 211. 2026-11-23 22:33:03

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
aws logs filter-log-events --log-group-name /aws/lambda/charity-donation-api --filter-pattern '"email_"' --query 'events[-4:].message' --output text | tr -d '\r' | cut -c1-400
```

## 212. 2026-11-23 22:33:26

```bash
START=$(( ($(date +%s) - 1800) * 1000 ))
aws logs filter-log-events --log-group-name /aws/lambda/charity-donation-api --start-time $START --filter-pattern '?email_ ?notification_ ?donation_confirmed' --query 'events[].message' --output json | tr -d '\r' | sed 's/.*INFO\\t//' | cut -c1-330
```

## 213. 2026-11-23 22:35:19

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
read -r -p "Resend email (lowercase): " MAIL
aws dynamodb get-item --table-name CharityUsers --key "{\"email\":{\"S\":\"$MAIL\"}}" --query 'Item.[name.S,role.S]' --output text | tr -d '\r'
```

## 214. 2026-11-23 22:35:19

```bash
aws dynamodb delete-item --table-name CharityUsers --key "{\"email\":{\"S\":\"$MAIL\"}}"
aws dynamodb get-item --table-name CharityUsers --key "{\"email\":{\"S\":\"$MAIL\"}}" --query 'Item.email.S' --output text | tr -d '\r'
```

## 215. 2026-11-23 22:36:23

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
read -r -p "Resend email (lowercase): " MAIL
aws dynamodb get-item --table-name CharityUsers --key "{\"email\":{\"S\":\"$MAIL\"}}" --query 'Item.[name.S,role.S]' --output text | tr -d '\r'
```

## 216. 2026-11-23 22:36:45

```bash
aws dynamodb delete-item --table-name CharityUsers --key "{\"email\":{\"S\":\"$MAIL\"}}"
aws dynamodb get-item --table-name CharityUsers --key "{\"email\":{\"S\":\"$MAIL\"}}" --query 'Item.email.S' --output text | tr -d '\r'
```

## 217. 2026-11-23 22:40:29

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
echo "--- Resend-style keys:";  grep -rIl "re_[A-Za-z0-9_]\{20,\}" . --exclude-dir=node_modules --exclude-dir=.git 2>/dev/null
echo "--- deploy.env / .env files present (must be git-ignored):"; find . -name "deploy.env" -o -name ".env" -not -path "*/node_modules/*" 2>/dev/null
echo "--- the invite code written anywhere:"; INVITE=$(grep '^INVITE_CODE=<INVITE-CODE> campaign-service/infra/deploy.env | cut -d= -f2- | tr -d '\r'); grep -rIl -F "$INVITE" . --exclude-dir=node_modules --exclude-dir=.git 2>/dev/null
echo "--- .gitignore in each service:"; for d in campaign-service pledge-service donation-progress-service frontend; do printf '%s: ' $d; grep -c "deploy.env" $d/.gitignore 2>/dev/null || echo missing; done
```

## 218. 2026-11-23 22:50:36

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
KEY=$(aws kms create-key --description "charity-data-key" --query KeyMetadata.KeyId --output text | tr -d '\r'); echo "key created: ${KEY:0:8}..."
aws kms create-alias --alias-name alias/charity-data --target-key-id "$KEY"
echo "--- table with KMS encryption:"
aws dynamodb create-table --table-name ZzProbe --attribute-definitions AttributeName=id,AttributeType=S --key-schema AttributeName=id,KeyType=HASH --billing-mode PAY_PER_REQUEST --sse-specification Enabled=true,SSEType=KMS,KMSMasterKeyId=alias/charity-data --query 'TableDescription.TableStatus' --output text
aws dynamodb describe-table --table-name ZzProbe --query 'Table.SSEDescription' --output json
aws dynamodb put-item --table-name ZzProbe --item '{"id":{"S":"a"}}'
echo "--- backup:"
aws dynamodb create-backup --table-name ZzProbe --backup-name zzprobe-backup --query BackupDetails.BackupStatus --output text
ARN=$(aws dynamodb list-backups --table-name ZzProbe --query 'BackupSummaries[0].BackupArn' --output text | tr -d '\r')
echo "--- restore into a new table:"
aws dynamodb restore-table-from-backup --target-table-name ZzProbeRestored --backup-arn "$ARN" --query TableDescription.TableStatus --output text
```

## 219. 2026-11-23 22:50:36

```bash
aws dynamodb scan --table-name ZzProbeRestored --query Count --output text
```

## 220. 2026-11-23 22:51:58

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
cp ~/Downloads/data-protection.sh ops/data-protection.sh
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
bash ops/data-protection.sh encrypt
```

## 221. 2026-11-23 22:51:58

```bash
for t in ZzProbe ZzProbeRestored; do aws dynamodb delete-table --table-name $t --query TableDescription.TableStatus --output text | tr -d '\r'; done
```

## 222. 2026-11-23 22:53:27

```bash
bash ops/data-protection.sh backup
echo "================ restore test"
bash ops/data-protection.sh restore CharityDonations
echo "================ the app still works"
curl -s -o /dev/null -m 60 -w "campaign list: %{http_code}\n" http://68ae605157.execute-api.localhost.floci.io:4566/api/campaigns
bash ops/data-protection.sh status
```

## 223. 2026-11-23 22:54:07

```bash
find ~ -maxdepth 4 -name "patch-turnstile*.zip" 2>/dev/null
```

## 224. 2026-11-23 22:54:07

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
powershell -Command "Expand-Archive -Force -Path '$(cygpath -w ~/Downloads/patch-turnstile-backend.zip)' -DestinationPath '$(cygpath -w "$PWD")'"
cd campaign-service
npm install --no-audit --no-fund 2>&1 | tail -2
npm test 2>&1 | grep -E "^ℹ (tests|pass|fail)"
```

## 225. 2026-11-23 22:58:12

```bash
npm test 2>&1 | grep -E "^not ok|^# Subtest|error:|expected|actual|message:|code:" | grep -B3 -A12 "^not ok" | head -50
```

## 226. 2026-11-23 22:58:12

```bash
npm test 2>&1 | grep -n "not ok" ; npm test 2>&1 | grep -A25 "not ok" | head -60
```

## 227. 2026-11-23 22:59:09

```bash
npm test 2>&1 | grep -B2 -A25 "^not ok" | head -70
```

## 228. 2026-11-23 22:59:09

```bash
npm test 2>&1 | grep -nE "✖|fail|FAIL|not ok" | head -20
```

## 229. 2026-11-23 22:59:44

```bash
npm test 2>&1 | sed -n 43,75p
```

## 230. 2026-11-23 23:00:09

```bash
sed -i "s/turnstileToken: TOKEN })).status, 200)/turnstileToken: TOKEN })).status, 201)/" tests/turnstile.test.js
npm test 2>&1 | grep -E "^ℹ (tests|pass|fail)"
```

## 231. 2026-11-23 23:00:29

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
bash infra/deploy.sh 2>&1 | tail -4
bash ../ops/warmup.sh 68ae605157
echo "--- login still works with no token (human check is off):"
curl -s -m 60 -o /dev/null -w "wrong-password login: %{http_code} (401 expected)\n" -X POST http://68ae605157.execute-api.localhost.floci.io:4566/api/tokens -H "Content-Type: application/json" -d '{"email":"nobody@x.org","password":"wrong-password"}'
aws lambda get-function-configuration --function-name charity-campaign-api --query Timeout --output text | tr -d '\r'
```

## 232. 2026-11-23 23:01:51

```bash
read -r -s -p "Paste the Turnstile SECRET key (hidden), then Enter: " S; echo
```

## 233. 2026-11-23 23:01:51

```bash
aws secretsmanager create-secret --name charity/turnstile-secret --secret-string "$S" >/dev/null 2>&1 || aws secretsmanager put-secret-value --secret-id charity/turnstile-secret --secret-string "$S" >/dev/null
echo "stored. length ${#S}, fingerprint $(printf '%s' "$S" | sha256sum | cut -c1-8)"
unset S
```

## 234. 2026-11-23 23:06:22

```bash
read -r -s -p "Paste the Turnstile SECRET key (hidden), then Enter: " S; echo
```

## 235. 2026-11-23 23:06:22

```bash
aws secretsmanager create-secret --name charity/turnstile-secret --secret-string "$S" >/dev/null 2>&1 || aws secretsmanager put-secret-value --secret-id charity/turnstile-secret --secret-string "$S" >/dev/null
echo "stored. length ${#S}, fingerprint $(printf '%s' "$S" | sha256sum | cut -c1-8)"
unset S
```

## 236. 2026-11-23 23:06:22

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
powershell -Command "Expand-Archive -Force -Path '$(cygpath -w ~/Downloads/patch-turnstile-frontend.zip)' -DestinationPath '$(cygpath -w "$PWD")'"
cd ../charity-frontend
cp ../charity-donation-drive/frontend/js/turnstile.js js/
cp ../charity-donation-drive/frontend/js/pages/auth-pages.js js/pages/
cp ../charity-donation-drive/frontend/css/style.css css/
grep -q TURNSTILE_SITE_KEY js/config.js || sed -i "s|  USE_MOCK: false,|  USE_MOCK: false,\n  TURNSTILE_SITE_KEY: '0x4AAAAAAGPcZSyupzRQ-TRe',|" js/config.js
grep -q challenges.cloudflare.com index.html || sed -i "s|script-src 'self';|script-src 'self' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com;|; s|connect-src 'self' |connect-src 'self' https://challenges.cloudflare.com |" index.html
echo "csp mentions: $(grep -o challenges.cloudflare.com index.html | wc -l) (3 expected)"
grep -n "TURNSTILE_SITE_KEY\|API_BASE_URL" js/config.js
aws s3 sync . s3://charity-frontend --exclude "node_modules/*" --exclude ".git/*" | tail -3
```

## 237. 2026-11-23 23:08:22

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/campaign-service
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
```

## 238. 2026-11-23 23:08:22

```bash
grep '^TURNSTILE_MODE=' infra/deploy.env
bash infra/deploy.sh 2>&1 | tail -3
cd ..
bash ops/warmup.sh 68ae605157
bash ops/security-tests.sh 68ae605157 human
```

## 239. 2026-11-23 23:10:43

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
bash ops/security-tests.sh 68ae605157 human 2>&1 | tee ops/security-test-results-human-check.txt
```

## 240. 2026-11-23 23:12:52

```bash
shared responsibility (3 provider, 3 team)
```

## 241. 2026-11-23 23:18:27

```bash
bash run-all.sh
```

## 242. 2026-11-23 23:20:26

```bash
docker --version && node --version && aws --version
```

## 243. 2026-11-23 23:20:26

```bash
aws configure set aws_access_key_id test --profile floci
aws configure set aws_secret_access_key test --profile floci
aws configure set region us-east-1 --profile floci
aws configure set endpoint_url http://localhost:4566 --profile floci
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
```

## 244. 2026-11-23 23:20:26

```bash
cd floci
docker compose up -d
cd ..
```

## 245. 2026-11-23 23:20:26

```bash
aws dynamodb list-tables
```

## 246. 2026-11-23 23:20:26

```bash
bash deploy-all.sh
```

## 247. 2026-11-23 23:20:26

```bash
read -r -s -p "Resend API key: " S; echo
aws secretsmanager create-secret --name charity/resend-api-key --secret-string "$S" >/dev/null; unset S
```

## 248. 2026-11-23 23:20:26

```bash
read -r -s -p "Turnstile SECRET key: " S; echo
aws secretsmanager create-secret --name charity/turnstile-secret --secret-string "$S" >/dev/null; unset S
echo "TURNSTILE_MODE=enforce" >> campaign-service/infra/deploy.env
```

## 249. 2026-11-23 23:20:26

```bash
sed -i "s|API_BASE_URL: '[^']*'|API_BASE_URL: 'http://<API-ID>.execute-api.localhost.floci.io:4566'|" frontend/js/config.js
sed -i "s|TURNSTILE_SITE_KEY: '[^']*'|TURNSTILE_SITE_KEY: '0x4AAAAAAGPcZSyupzRQ-TRe'|" frontend/js/config.js
aws s3 mb s3://charity-frontend
aws s3 sync frontend s3://charity-frontend --exclude "node_modules/*"
```

## 250. 2026-11-23 23:20:26

```bash
bash ops/monitor.sh setup
bash ops/warmup.sh <API-ID>
```

## 251. 2026-11-23 23:20:49

```bash
mkdir -p ~/Desktop/evidence
cp ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/ops/security-test-results*.txt ~/Desktop/evidence/
ls ~/Desktop/evidence
```

## 252. 2026-11-23 23:30:57

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
sed -i 's/^TOKEN_SECRET=<TOKEN-SECRET> */infra/deploy.env.example
grep -n "^TOKEN_SECRET=<TOKEN-SECRET> */infra/deploy.env.example
echo "--- any login token left (should print nothing):"
grep -rIl "eyJhbGciOi" . --exclude-dir=node_modules --exclude=lambda.zip
```

## 253. 2026-11-23 23:31:58

```bash
echo "=== donation example:"; cat donation-progress-service/infra/deploy.env.example
echo; echo "=== campaign example (for comparison):"; cat campaign-service/infra/deploy.env.example
```

## 254. 2026-11-23 23:31:58

```bash
rm -f pledge.json pledge-service/campaign.json README-PATCH.txt package-lock.json
ls
```

## 255. 2026-11-23 23:32:57

```bash
find ~ -maxdepth 4 -name "team37-charity-donation-drive-FULL*.zip" -printf '%TY-%Tm-%Td %TH:%TM   %p\n' 2>/dev/null
```

## 256. 2026-11-23 23:33:34

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
ls
ls floci evidence
grep -c "run-all" README.md
```

## 257. 2026-11-23 23:34:42

```bash
docker-compose.yml four places: a new folder floci in the root (create it), and the three existing folders campaign-service\infra\floci, pledge-service\infra\floci and donation-progress-service\infra\floci (replace the old ones)
```

## 258. 2026-11-23 23:34:42

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
mkdir -p evidence
cp ops/security-test-results.txt ops/security-test-results-human-check.txt evidence/
```

## 259. 2026-11-23 23:34:42

```bash
ls
ls floci evidence
head -3 run-all.sh
grep -c "run-all" README.md
```

## 260. 2026-11-23 23:36:49

```bash
docker-compose.yml generated-files\floci\
README.txt generated-files\evidence\
```

## 261. 2026-11-23 23:36:49

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
mkdir -p generated-files/floci generated-files/evidence
cp ops/security-test-results.txt ops/security-test-results-human-check.txt generated-files/evidence/
```

## 262. 2026-11-23 23:36:49

```bash
ls generated-files
ls generated-files/floci generated-files/evidence
head -3 generated-files/run-all.sh
bash -n generated-files/run-all.sh && echo "script syntax ok"
```

## 263. 2026-11-23 23:39:58

```bash
docker-compose.yml goes into generated-files\floci. Copy the same file over the old one in campaign-service\infra\floci, pledge-service\infra\floci and donation-progress-service\infra\floci too.
```

## 264. 2026-11-23 23:39:58

```bash
ls generated-files
ls generated-files/floci generated-files/evidence
head -3 generated-files/run-all.sh
bash -n generated-files/run-all.sh && echo "script syntax ok"
```

## 265. 2026-11-23 23:40:38

```bash
grep -c 'HERE' generated-files/run-all.sh
grep -l "FLOCI_STORAGE_MODE" */infra/floci/docker-compose.yml generated-files/floci/docker-compose.yml
```

## 266. 2026-11-23 23:40:38

```bash
diff -rq ../charity-frontend frontend -x node_modules -x .git -x package-lock.json
```

## 267. 2026-11-23 23:41:00

```bash
for d in campaign-service pledge-service donation-progress-service; do cp generated-files/floci/docker-compose.yml $d/infra/floci/docker-compose.yml; done
grep -l "FLOCI_STORAGE_MODE" */infra/floci/docker-compose.yml generated-files/floci/docker-compose.yml
```

## 268. 2026-11-23 23:41:00

```bash
diff -rq ../charity-frontend frontend -x node_modules -x .git -x package-lock.json
```

## 269. 2026-11-23 23:41:41

```bash
for f in js/pages/campaigns.js js/pages/organizer.js index.html js/config.js; do echo; echo "=== $f   (< is charity-frontend, > is frontend)"; diff ../charity-frontend/$f frontend/$f | head -24 | cut -c1-220; done
```

## 270. 2026-11-23 23:42:03

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
grep -c "challenges.cloudflare.com" frontend/index.html
grep -n "TURNSTILE_SITE_KEY\|API_BASE_URL:" frontend/js/config.js
grep -n '"start"' frontend/package.json
ls frontend/js/turnstile.js
```

## 271. 2026-11-23 23:44:16

```bash
cd ~/OneDrive/Desktop/CharityTeam37
rm -rf ../charity-clean
mkdir -p ../charity-clean
```

## 272. 2026-11-23 23:44:16

```bash
cd ../charity-clean
echo "files: $(find . -type f | wc -l)"
```

## 273. 2026-11-23 23:44:16

```bash
echo "--- secret-type files left (should print nothing):"
find . \( -name deploy.env -o -name .env -o -name env.json -o -name lambda.zip \)
ls charity-donation-drive
```

## 274. 2026-11-23 23:46:12

```bash
cd ~/OneDrive/Desktop/CharityTeam37/floci
docker compose up -d
```

## 275. 2026-11-23 23:46:12

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
cd ../charity-donation-drive
bash ops/warmup.sh 68ae605157
bash ops/monitor.sh setup
```

## 276. 2026-11-23 23:46:12

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
bash generated-files/run-all.sh
```

## 277. 2026-11-23 23:46:36

```bash
cd ~/OneDrive/Desktop/CharityTeam37/floci
docker compose up -d
```

## 278. 2026-11-23 23:46:36

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
bash ops/warmup.sh 68ae605157
bash ops/monitor.sh setup
```

## 279. 2026-11-24 00:17:51

```bash
docker --version && node --version && aws --version && curl --version | head -1
```

## 280. 2026-11-24 00:17:51

```bash
docker info > /dev/null && echo "docker ok"
```

## 281. 2026-11-24 00:17:51

```bash
ls
```

## 282. 2026-11-24 00:17:51

```bash
bash generated-files/run-all.sh
```

## 283. 2026-11-24 00:34:43

```bash
grep '^INVITE_CODE=<INVITE-CODE> ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/campaign-service/infra/deploy.env
```

## 284. 2026-11-24 19:20:19

```bash
git --version
git config --global user.name
git config --global user.email
```

## 285. 2026-11-24 19:20:19

```bash
git config --global user.name "Moamen Amin"
git config --global user.email "your-github-email@example.com"
```

## 286. 2026-11-24 19:24:59

```bash
git config --global user.name "Moamen Amin"
```

## 287. 2026-11-24 19:27:13

```bash
mkdir -p ~/charity-full
cd ~/OneDrive/Desktop/CharityTeam37
```

## 288. 2026-11-24 19:27:13

```bash
INVITE=$(grep '^INVITE_CODE=<INVITE-CODE> charity-donation-drive/campaign-service/infra/deploy.env | cut -d= -f2- | tr -d '\r')
cd ~/charity-full/charity-donation-drive
echo "files: $(find . -type f | wc -l)"; du -sh .
echo "--- secret-type files (should print nothing):"; find . \( -name deploy.env -o -name .env -o -name env.json -o -name lambda.zip \)
echo "--- keys, tokens or the invite code inside any file (should print nothing):"
grep -rIl -E "eyJhbGciOi|re_[A-Za-z0-9]{25,}" . ; grep -rIl -F "$INVITE" .
ls
```

## 289. 2026-11-24 19:28:00

```bash
mkdir -p ~/team37CharityDonationDrive && cd ~/team37CharityDonationDrive
git init -b main
SRC=~/charity-full/charity-donation-drive
cp "$SRC/deploy-all.sh" .
cp -r "$SRC/generated-files" .
sed '/^> This file lives in/d' generated-files/README.md > README.md
rm generated-files/README.md
printf '%s\n' 'node_modules/' 'lambda.zip' 'out/' '.build/' 'deploy.env' '.env' '.DS_Store' 'Thumbs.db' > .gitignore
git add -A
git status --short
echo "--- forbidden files staged (should print nothing):"
git ls-files | grep -E "deploy.env$|env.json|lambda.zip|node_modules|(^|/)\.env$"
git commit -q -m "Add project README, deploy script, Floci setup and launcher"
git log --oneline
```

## 290. 2026-11-24 19:28:44

```bash
cd ~/team37CharityDonationDrive
printf '%s\n' '*.sh text eol=lf' '*.yml text eol=lf' > .gitattributes
git add .gitattributes
git commit -q -m "Keep shell scripts and compose files with LF line endings"
git remote add origin https://github.com/momen7x/team37CharityDonationDrive.git
git push -u origin main
git log --oneline
```

## 291. 2026-11-24 19:29:28

```bash
cd ~/team37CharityDonationDrive
git checkout -b moamen/donation-progress-and-frontend
```

## 292. 2026-11-24 19:29:28

```bash
mkdir -p $D/services

cp -r $S/package.json $S/.gitignore $S/.env.example $S/lib $D/
git add $D && git commit -q -m "donation: project setup and shared helpers (auth, errors, validation, logging, stores)"

cp -r $S/app.js $S/lambda.js $S/server.js $S/controllers $S/routes $S/events $D/
cp $S/services/donationService.js $D/services/
git add $D && git commit -q -m "donation: confirm-delivery and campaign progress business logic, routes and controllers"

cp $S/services/emailNotifier.js $S/services/secrets.js $D/services/
git add $D && git commit -q -m "donation: Resend e-mail notification and Secrets Manager key reader"

cp -r $S/tests $D/
git add $D && git commit -q -m "donation: API, store, library and e-mail notification tests"

cp -r $S/infra $D/
git add $D && git commit -q -m "donation: Floci deploy script, IAM least-privilege policy and API routes"

cp -r $S/docs $S/scripts $S/README.md $D/
git add $D && git commit -q -m "donation: API contract, README and helper scripts"

git log --oneline | head -8
git ls-files | grep -E "deploy.env$|env.json|lambda.zip|node_modules" || echo "no forbidden files"
```

## 293. 2026-11-24 19:37:50

```bash
cd ~/team37CharityDonationDrive
git checkout -b moamen/donation-progress-and-frontend
```

## 294. 2026-11-24 19:37:50

```bash
mkdir -p $D/services

cp -r $S/package.json $S/.gitignore $S/.env.example $S/lib $D/
git add $D && git commit -q -m "donation: project setup and shared helpers (auth, errors, validation, logging, stores)"

cp -r $S/app.js $S/lambda.js $S/server.js $S/controllers $S/routes $S/events $D/
cp $S/services/donationService.js $D/services/
git add $D && git commit -q -m "donation: confirm-delivery and campaign progress business logic, routes and controllers"

cp $S/services/emailNotifier.js $S/services/secrets.js $D/services/
git add $D && git commit -q -m "donation: Resend e-mail notification and Secrets Manager key reader"

cp -r $S/tests $D/
git add $D && git commit -q -m "donation: API, store, library and e-mail notification tests"

cp -r $S/infra $D/
git add $D && git commit -q -m "donation: Floci deploy script, IAM least-privilege policy and API routes"

cp -r $S/docs $S/scripts $S/README.md $D/
git add $D && git commit -q -m "donation: API contract, README and helper scripts"

git log --oneline | head -8
git ls-files | grep -E "deploy.env$|env.json|lambda.zip|node_modules" || echo "no forbidden files"
```

## 295. 2026-11-24 19:40:08

```bash
cd ~/team37CharityDonationDrive
```

## 296. 2026-11-24 19:40:08

```bash
mkdir -p $F && cp -r $S/. $F/

git add $F ':!frontend/js/turnstile.js' ':!frontend/README.md' ':!frontend/docs'
git commit -q -m "frontend: website pages, router, API client and styles"

git add $F/js/turnstile.js
git commit -q -m "frontend: Cloudflare Turnstile widget on login and sign-up"

git add $F
git commit -q -m "frontend: README and docs" || echo "(nothing left for the docs commit)"

git log --oneline | head -4
git status --short | head
git ls-files | grep -E "deploy.env$|env.json|lambda.zip|node_modules" || echo "no forbidden files"
```

## 297. 2026-11-24 19:41:16

```bash
cd ~/team37CharityDonationDrive
```

## 298. 2026-11-24 19:41:16

```bash
mkdir -p $O

cp $S/monitor.sh $S/warmup.sh $O/
git add $O && git commit -q -m "ops: CloudWatch security-event metric filters, alarm and warm-up script"

cp $S/security-tests.sh $O/
cp $S/security-test-results*.txt $O/ 2>/dev/null
git add $O && git commit -q -m "ops: 28 automated security tests with saved results"

cp $S/data-protection.sh $O/
git add $O && git commit -q -m "ops: KMS encryption at rest and DynamoDB backup and restore"

# anything else left in ops (should be nothing)
for f in $S/*; do [ -e "$O/$(basename "$f")" ] || echo "NOT COPIED: $(basename "$f")"; done

git log --oneline | head -4
git status --short | head
git ls-files | grep -E "deploy.env$|env.json|lambda.zip|node_modules" || echo "no forbidden files"
```

## 299. 2026-11-24 19:41:55

```bash
cd ~/team37CharityDonationDrive
```

## 300. 2026-11-24 19:41:55

```bash
ls "$S" && mkdir -p dev-tools && cp -r $S/. dev-tools/
git add dev-tools && git commit -q -m "dev-tools: local mock servers and helpers for developing without Floci"

git log --oneline | head -3
git status --short | head
git ls-files | grep -E "deploy.env$|env.json|lambda.zip|node_modules" || echo "no forbidden files"

git push -u origin moamen/donation-progress-and-frontend
```

## 301. 2026-11-24 19:46:00

```bash
cd ~/charity-full/charity-donation-drive
for s in campaign-service pledge-service; do
  powershell -Command "Compress-Archive -Path '$(cygpath -w $PWD/$s)' -DestinationPath '$(cygpath -w ~)\\$s.zip' -Force"
```

## 302. 2026-11-24 19:46:00

```bash
ls -lh ~/campaign-service.zip ~/pledge-service.zip
```

## 303. 2026-11-24 19:46:00

```bash
   cd team37CharityDonationDrive
```

## 304. 2026-11-24 19:46:00

```bash
   git add <some files> && git commit -m "campaign: <what you did>"
```

## 305. 2026-11-24 19:49:22

```bash
cd ~
for z in campaign-service pledge-service; do
  echo "== $z"; unzip -l $z.zip | grep -E "deploy.env$|\.env$|env.json|lambda.zip|node_modules" || echo "clean"
```

## 306. 2026-11-24 20:02:49

```bash
cd ~/team37CharityDonationDrive
git remote add proof https://github.com/momen7x/CharityDonationWork-ByMoamen.git
git remote -v
git push -u proof moamen/donation-progress-and-frontend:main
```

## 307. 2026-11-24 20:03:46

```bash
cd ~/team37CharityDonationDrive
git branch --set-upstream-to=origin/moamen/donation-progress-and-frontend
git status -sb | head -1
```

## 308. 2026-11-24 20:05:53

```bash
git --version     (if missing: install Git for Windows)
node --version    (Node 20 or newer)
git config --global user.name  "YOUR REAL NAME"
git config --global user.email "THE E-MAIL OF YOUR GITHUB ACCOUNT"
```

## 309. 2026-11-24 20:05:53

```bash
cd ~
git clone https://github.com/momen7x/team37CharityDonationDrive.git
cd team37CharityDonationDrive
```

## 310. 2026-11-24 20:05:53

```bash
cd campaign-service            (Ashraf: cd pledge-service)
npm install
npm test
cd ..
```

## 311. 2026-11-24 20:05:53

```bash
git add campaign-service/package.json campaign-service/.gitignore campaign-service/.env.example campaign-service/lib
git commit -m "campaign: project setup and shared helpers (auth, errors, validation, logging, stores)"

git add campaign-service/app.js campaign-service/lambda.js campaign-service/server.js campaign-service/routes campaign-service/controllers campaign-service/events
git commit -m "campaign: routes, controllers and Lambda entry point"

git add campaign-service/services
git commit -m "campaign: business logic, roles and ownership checks"

git add campaign-service/tests
git commit -m "campaign: unit and API tests"

git add campaign-service/infra
git commit -m "campaign: Floci deploy script, IAM least-privilege policy and API routes"

git add campaign-service
git commit -m "campaign: README and docs"
```

## 312. 2026-11-24 20:05:53

```bash
git status                      (must show nothing left to commit)
git ls-files | grep -E "deploy.env$|env.json|lambda.zip|node_modules" || echo "no forbidden files"
git push -u origin dahab/campaign-service          <- Ashraf: ashraf/pledge-service
```

## 313. 2026-11-24 20:05:53

```bash
cd ~/team37CharityDonationDrive
git remote add proof https://github.com/YOUR-USERNAME/YOUR-PROOF-REPO.git
git push proof dahab/campaign-service:main
git branch --set-upstream-to=origin/dahab/campaign-service        (Ashraf: origin/ashraf/pledge-service)
```

## 314. 2026-11-25 23:04:01

```bash
cd ~/team37CharityDonationDrive
git remote -v | head -2
git ls-remote --heads origin
git branch -vv | head -3
```

## 315. 2026-11-25 23:04:27

```bash
cd ~/team37CharityDonationDrive
git fetch origin
git log --oneline origin/main -5
git diff --stat main origin/main | tail -5
```

## 316. 2026-11-25 23:05:03

```bash
cd ~/team37CharityDonationDrive
git checkout main && git pull origin main
git log --oneline | head -3
```

## 317. 2026-11-25 23:08:14

```bash
cd ~/team37CharityDonationDrive
git fetch origin
git ls-tree --name-only origin/main
```

## 318. 2026-11-25 23:08:36

```bash
cd ~/team37CharityDonationDrive
git checkout main && git pull origin main
git log --oneline | head -5
```

## 319. 2026-11-25 23:13:54

```bash
# 1. Start Docker Desktop and wait until it says "running"
cd ~/OneDrive/Desktop/CharityTeam37/floci
docker compose up -d
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1

# 2. Get the API id and wake the three functions
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
API_ID=$(aws apigatewayv2 get-apis --query "Items[?Name=='charity-http-api'].ApiId | [0]" --output text | tr -d '\r')
echo $API_ID
bash ops/warmup.sh $API_ID
bash ops/monitor.sh setup
```

## 320. 2026-11-25 23:13:54

```bash
bash deploy-all.sh
```

## 321. 2026-11-27 19:29:11

```bash
k6 load test with numbers (p95, failures, requests per second) Missing. This is the TA's traffic-handling evidence.
```

## 322. 2026-11-27 19:45:08

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
aws apigatewayv2 get-apis --query "Items[].[Name,ApiId,ProtocolType]" --output table
API_ID=$(aws apigatewayv2 get-apis --query "Items[?Name=='charity-http-api'].ApiId | [0]" --output text | tr -d '\r')
aws apigatewayv2 get-routes --api-id $API_ID --query "length(Items)" --output text
aws lambda list-functions --query "Functions[].FunctionName" --output text
```

## 323. 2026-11-27 19:46:47

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
aws apigatewayv2 get-apis --query "Items[].[Name,ApiId,ProtocolType]" --output table
aws dynamodb list-tables --output text
```

## 324. 2026-11-27 19:47:25

```bash
aws dynamodb delete-table --table-name ZzProbe >/dev/null
aws dynamodb delete-table --table-name ZzProbeRestored >/dev/null
aws dynamodb list-tables --output text
```

## 325. 2026-11-27 19:47:25

```bash
aws apigatewayv2 get-routes --api-id 68ae605157 --query "Items[].RouteKey" --output text
aws lambda list-functions --query "Functions[].[FunctionName,Runtime,Timeout]" --output table
```

## 326. 2026-11-27 19:48:57

```bash
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
bash ops/warmup.sh 68ae605157
bash ops/monitor.sh setup
```

## 327. 2026-11-27 21:37:25

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
powershell -Command "Expand-Archive -Force '$(cygpath -w ~/Downloads/load-test-files.zip)' '$(cygpath -w $PWD)'"
ls ops ops/load-test
```

## 328. 2026-11-27 21:37:25

```bash
cd ~/team37CharityDonationDrive
git checkout main && git pull origin main && git fetch --all
```

## 329. 2026-11-27 21:37:25

```bash
echo "--- tracked files that should never be there:"
git ls-files | grep -E "deploy.env$|env.json|lambda.zip|node_modules|(^|/)\.env$" || echo none
echo "--- key-like text in ALL commits of ALL branches (file names only):"
for c in $(git rev-list --all); do git grep -lIE "$P" $c; done | sort -u
echo "--- your real keys (typed hidden, never printed):"
read -r -s -p "Resend key: " K; echo; git log --all --oneline -S"$K" | head; unset K
read -r -s -p "Invite code: " K; echo; git log --all --oneline -S"$K" | head; unset K
```

## 330. 2026-11-27 21:37:25

```bash
aws secretsmanager put-secret-value --secret-id charity/resend-api-key --secret-string "$K" >/dev/null; unset K
```

## 331. 2026-11-27 21:41:02

```bash
ZIP=$(ls -t ~/Downloads/load-test-files*.zip | head -1); echo "zip: $ZIP"
cd ~/team37CharityDonationDrive
git checkout main && git pull origin main
git checkout -b moamen/load-test
powershell -Command "Expand-Archive -Force '$(cygpath -w "$ZIP")' '$(cygpath -w $PWD)'"
ls ops ops/load-test
bash -n ops/scaling-settings.sh && bash -n ops/load-test/rate-limit.sh && echo "syntax ok"

git add ops/scaling-settings.sh ops/load-test/rate-limit.sh
git commit -q -m "ops: scaling and throttle settings (reserved concurrency, API throttle) and a rate-limit helper for load tests"
git add ops/load-test/api-load-test.js ops/load-test/README.md ops/load-test/results/.gitkeep
git commit -q -m "ops: k6 load test, failover drill and runbook"
git push -u origin moamen/load-test

# keep your Desktop project copy in sync too
cp -r ops/load-test ops/scaling-settings.sh ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/ops/
git log --oneline | head -3
```

## 332. 2026-11-27 21:41:02

```bash
ls to show load-test and scaling-settings.sh
```

## 333. 2026-11-27 21:41:59

```bash
ZIP=$(find ~ -maxdepth 4 -iname "load-test-files*.zip" 2>/dev/null | head -1); echo "zip: $ZIP"
```

## 334. 2026-11-27 21:41:59

```bash
  echo "NOT FOUND: download load-test-files.zip again from the chat, then run this block again"
```

## 335. 2026-11-27 21:41:59

```bash
  cd ~/team37CharityDonationDrive && git checkout moamen/load-test
  powershell -Command "Expand-Archive -Force '$(cygpath -w "$ZIP")' '$(cygpath -w $PWD)'"
  ls ops ops/load-test
  bash -n ops/scaling-settings.sh && bash -n ops/load-test/rate-limit.sh && echo "syntax ok"

  git add ops/scaling-settings.sh ops/load-test/rate-limit.sh
  git commit -q -m "ops: scaling and throttle settings (reserved concurrency, API throttle) and a rate-limit helper for load tests"
  git add ops/load-test/api-load-test.js ops/load-test/README.md ops/load-test/results/.gitkeep
  git commit -q -m "ops: k6 load test, failover drill and runbook"
  git push

  cp -r ops/load-test ops/scaling-settings.sh ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/ops/
  git log --oneline | head -3
```

## 336. 2026-11-27 21:43:09

```bash
cd ~/team37CharityDonationDrive && git checkout moamen/load-test
mkdir -p ops/load-test/results && touch ops/load-test/results/.gitkeep

cat > ops/load-test/rate-limit.sh <<'EOF'
#!/usr/bin/env bash
# Raises (or restores) the general rate limit of the three Lambda functions for a load test (Lab 8: "raise the
# rate limit before any load test"). All k6 users come from ONE address (yours), so with the normal limit
# (120 requests per minute per container) k6 would mostly measure the limiter instead of the system.
#
#   bash ops/load-test/rate-limit.sh raise     RATE_LIMIT_MAX=100000 on the three functions
#   bash ops/load-test/rate-limit.sh reset     removes it again (the code default of 120 per minute applies)
#   bash ops/load-test/rate-limit.sh show      shows whether it is set (never prints any other setting)
#
# The other settings (token secret, invite code, table names ...) are kept exactly as they are. Their values are
# written to a temporary file under out/ (git-ignored) while the change is applied, and the file is deleted again.
# "bash deploy-all.sh" also resets this setting, because it rebuilds the environment from deploy.env.
#
# Run with Floci up:   export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
set -uo pipefail
cd "$(dirname "$0")/../.."
export AWS_PROFILE="${AWS_PROFILE:-floci}" MSYS_NO_PATHCONV=1
FUNCTIONS=(charity-campaign-api charity-pledge-api charity-donation-api)
MODE="${1:-show}"
LIMIT="${RATE_LIMIT_VALUE:-100000}"
case "$MODE" in raise|reset|show) ;; *) echo "Usage: bash ops/load-test/rate-limit.sh raise|reset|show"; exit 1 ;; esac
mkdir -p out
trap 'rm -f out/env-*.json' EXIT

for f in "${FUNCTIONS[@]}"; do
  if ! aws lambda get-function-configuration --function-name "$f" --query 'Environment.Variables' --output json > "out/env-$f.json" 2>/dev/null; then
    echo "$f: not found (is Floci running and the app deployed?)"; continue
  fi
  if [ "$MODE" = show ]; then
    v=$(IN="out/env-$f.json" node -e 'const v=JSON.parse(require("fs").readFileSync(process.env.IN,"utf8"))||{}; console.log(v.RATE_LIMIT_MAX===undefined?"not set (default 120 per minute)":"RATE_LIMIT_MAX="+v.RATE_LIMIT_MAX)')
    printf '%-24s %s\n' "$f" "$v"; continue
  fi
  IN="out/env-$f.json" OUT="out/env-$f.new.json" MODE="$MODE" LIMIT="$LIMIT" node -e '
    const fs = require("fs");
    const vars = JSON.parse(fs.readFileSync(process.env.IN, "utf8")) || {};
    if (process.env.MODE === "raise") vars.RATE_LIMIT_MAX = process.env.LIMIT; else delete vars.RATE_LIMIT_MAX;
    fs.writeFileSync(process.env.OUT, JSON.stringify({ Variables: vars }));
  ' || { echo "$f: could not prepare the new settings"; continue; }
  if aws lambda update-function-configuration --function-name "$f" --environment "file://out/env-$f.new.json" >/dev/null; then
    aws lambda wait function-updated-v2 --function-name "$f" 2>/dev/null
    printf '%-24s %s\n' "$f" "$([ "$MODE" = raise ] && echo "RATE_LIMIT_MAX=$LIMIT" || echo "limit removed")"
  else
    echo "$f: update failed"
  fi
  rm -f "out/env-$f.json" "out/env-$f.new.json"
done
[ "$MODE" = raise ] && echo "Remember: bash ops/load-test/rate-limit.sh reset   when the test is finished."
exit 0
EOF

cat > ops/scaling-settings.sh <<'EOF'
#!/usr/bin/env bash
# Scaling and throttling limits for the three Lambda functions and the API Gateway (traffic handling, Lab 8 "always set a maximum").
#
#   bash ops/scaling-settings.sh apply     set the limits (safe to repeat)
#   bash ops/scaling-settings.sh status    show what Floci recorded
#
# What it sets (defaults can be overridden with RESERVED=, BURST=, RATE=):
#   Lambda reserved concurrency   RESERVED=20   at most 20 copies of each function run at once. This is the
#                                               Lambda counterpart of "max 4 tasks" in the lab: a traffic spike (or
#                                               an attacker) cannot start an unlimited number of copies, or an unlimited bill.
#   API Gateway default throttle  RATE=100 requests/second, BURST=200 for the whole API.
#
# Honest limit (state it in the report): Floci stores these settings and returns them, but it does not enforce
# them; on a real AWS account the same commands make them active. Every call is best effort and never stops the script.
#
# Run with Floci up:   export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
set -uo pipefail
export AWS_PROFILE="${AWS_PROFILE:-floci}" MSYS_NO_PATHCONV=1
FUNCTIONS=(charity-campaign-api charity-pledge-api charity-donation-api)
RESERVED="${RESERVED:-20}"; BURST="${BURST:-200}"; RATE="${RATE:-100}"
clean() { tr -d '\r'; }
API_ID=$(aws apigatewayv2 get-apis --query "Items[?Name=='charity-http-api'].ApiId | [0]" --output text 2>/dev/null | clean)
{ [ -n "$API_ID" ] && [ "$API_ID" != None ]; } || { echo "API charity-http-api not found. Is Floci running and the app deployed?"; exit 1; }

case "${1:-status}" in
  apply)
    for f in "${FUNCTIONS[@]}"; do
      if aws lambda put-function-concurrency --function-name "$f" --reserved-concurrent-executions "$RESERVED" >/dev/null 2>&1
      then echo "$f: reserved concurrency $RESERVED"
      else echo "$f: note: reserved concurrency was not accepted by this Floci version"; fi
    done
    if aws apigatewayv2 update-stage --api-id "$API_ID" --stage-name '$default' \
         --default-route-settings "ThrottlingBurstLimit=$BURST,ThrottlingRateLimit=$RATE" >/dev/null 2>&1
    then echo "API $API_ID: throttle $RATE requests/s, burst $BURST"
    else echo "API $API_ID: note: stage throttling was not accepted by this Floci version"; fi
    bash "$0" status
    ;;
  status)
    printf '%-24s %s\n' function reserved_concurrency
    for f in "${FUNCTIONS[@]}"; do
      c=$(aws lambda get-function-concurrency --function-name "$f" --query ReservedConcurrentExecutions --output text 2>/dev/null | clean)
      printf '%-24s %s\n' "$f" "${c:-none}"
    done
    t=$(aws apigatewayv2 get-stage --api-id "$API_ID" --stage-name '$default' --query 'DefaultRouteSettings.[ThrottlingRateLimit,ThrottlingBurstLimit]' --output text 2>/dev/null | clean)
    echo "API $API_ID throttle (rate, burst): ${t:-none}"
    ;;
  *) echo "Usage: bash ops/scaling-settings.sh apply|status"; exit 1 ;;
esac
EOF

bash -n ops/load-test/rate-limit.sh && bash -n ops/scaling-settings.sh && echo "syntax ok"
git add ops/scaling-settings.sh ops/load-test/rate-limit.sh
git commit -q -m "ops: scaling and throttle settings (reserved concurrency, API throttle) and a rate-limit helper for load tests"
git log --oneline | head -2
```

## 337. 2026-11-27 21:43:56

```bash
cd ~/team37CharityDonationDrive && git checkout moamen/load-test

cat > ops/load-test/api-load-test.js <<'EOF'
// k6 load test for the Charity Donation Drive API (Lab 8 method, adapted to Lambda behind API Gateway).
//
//   k6 run -e API_URL=http://<API-ID>.execute-api.localhost.floci.io:4566 ops/load-test/api-load-test.js
//
// What it does: simulated visitors browse the public read routes (no login, so no secret is needed):
//   GET /api/health/campaigns       light request, one Lambda
//   GET /api/campaigns              heavy request: the Campaign Lambda calls the Donation Lambda once per campaign
//   GET /api/campaigns/{id}         one campaign
// Up to 10 virtual users (VUs) for about 100 seconds. Few VUs on purpose: Floci runs every Lambda container on
// one laptop, and a big burst makes it pile up containers (we saw that earlier).
//
// Reading the result:
//   http_req_failed   share of requests that got a 5xx or no answer at all (threshold: under 5 %).
//                     A 429 is NOT a failure: it is the rate limiter doing its job, counted in rate_limited_429.
//   duration_200_ms   response time of the successful (200) answers only (p95 is the number to quote).
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Counter, Trend } from 'k6/metrics';

const API_URL = (__ENV.API_URL || '').replace(/\/$/, '');
if (!API_URL) {
  throw new Error('Set the API address, for example: k6 run -e API_URL=http://68ae605157.execute-api.localhost.floci.io:4566 ops/load-test/api-load-test.js');
}

// Only 5xx and "no answer" count as failed; 4xx (including 429) are answers the server chose to give.
http.setResponseCallback(http.expectedStatuses({ min: 200, max: 499 }));

const rateLimited = new Counter('rate_limited_429');
const duration200 = new Trend('duration_200_ms', true);

export const options = {
  stages: [
    { duration: '20s', target: 3 },   // ramp-up
    { duration: '40s', target: 6 },   // steady
    { duration: '20s', target: 10 },  // spike
    { duration: '10s', target: 10 },  // hold
    { duration: '10s', target: 0 },   // ramp-down
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<3000'],
  },
};

// Runs once before the test: find one real campaign id so the single-campaign route can be tested too.
export function setup() {
  const res = http.get(`${API_URL}/api/campaigns`, { tags: { route: 'setup' } });
  let id = null;
  try {
    const body = JSON.parse(res.body);
    const list = Array.isArray(body) ? body : (body.items || body.campaigns || []);
    if (list.length) id = list[0].id;
  } catch (e) { /* no campaigns yet: the single-campaign route is skipped */ }
  if (res.status !== 200) {
    console.warn(`setup: GET /api/campaigns answered ${res.status}. Is Floci up and the API id right?`);
  }
  if (!id) console.warn('setup: no campaign found. Create one in the website first, so the list request has real work to do.');
  return { id };
}

function track(res) {
  if (res.status === 429) rateLimited.add(1);
  if (res.status === 200) duration200.add(res.timings.duration);
  check(res, { 'answered (no 5xx, no timeout)': (r) => r.status > 0 && r.status < 500 });
}

export default function (data) {
  track(http.get(`${API_URL}/api/health/campaigns`, { tags: { route: 'health' } }));
  track(http.get(`${API_URL}/api/campaigns`, { tags: { route: 'list' } }));
  if (data && data.id) {
    track(http.get(`${API_URL}/api/campaigns/${data.id}`, { tags: { route: 'one' } }));
  }
  sleep(0.3 + Math.random() * 0.4);
}
EOF

cat > ops/load-test/README.md <<'EOF'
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

Run A: one container per function

Edit the Floci compose file you start Floci with (for example ~/OneDrive/Desktop/CharityTeam37/floci/docker-compose.yml):
change FLOCI_SERVICES_LAMBDA_WARM_POOL_MAX_PER_FUNCTION: "4" to "1", then restart Floci (the data is kept in its volume):

cd ~/OneDrive/Desktop/CharityTeam37/floci          # the folder with that compose file
sed -i 's/WARM_POOL_MAX_PER_FUNCTION: "4"/WARM_POOL_MAX_PER_FUNCTION: "1"/' docker-compose.yml
docker compose up -d --force-recreate
cd -                                               # back to the project folder
bash ops/warmup.sh $API_ID
k6 run -e API_URL=$API_URL --summary-export=ops/load-test/results/run-A-cap1.json ops/load-test/api-load-test.js | tee ops/load-test/results/run-A-cap1.txt

Run B: up to four containers per function

cd ~/OneDrive/Desktop/CharityTeam37/floci
sed -i 's/WARM_POOL_MAX_PER_FUNCTION: "1"/WARM_POOL_MAX_PER_FUNCTION: "4"/' docker-compose.yml
docker compose up -d --force-recreate
cd -
bash ops/warmup.sh $API_ID
k6 run -e API_URL=$API_URL --summary-export=ops/load-test/results/run-B-cap4.json ops/load-test/api-load-test.js | tee ops/load-test/results/run-B-cap4.txt

Run C: crash drill (keep the setting from Run B)

Open a second Git Bash window. In window 1 start the test again:

k6 run -e API_URL=$API_URL --summary-export=ops/load-test/results/run-C-crash.json ops/load-test/api-load-test.js | tee ops/load-test/results/run-C-crash.txt

About 30 seconds later, in window 2, list the containers and kill one that runs a Lambda function
(its name or image mentions lambda or one of the charity-...-api function names; do not kill the Floci container itself):

docker ps --format '{{.ID}}  {{.Names}}  {{.Image}}'
docker kill <container-id-of-a-lambda-container>

Expected result: a few requests that were already running on that container fail at the moment of the crash, then Floci starts a
replacement container for the next request and the test carries on. http_req_failed stays well under the 5 % threshold.
If it does not, write the number and the reason in your results file; an honest result is a valid result.

Clean up (important)

bash ops/load-test/rate-limit.sh reset       # restores the normal rate limit
bash ops/load-test/rate-limit.sh show        # all three should say: not set (default 120 per minute)
bash ops/warmup.sh $API_ID

Run B leaves Floci at the normal cap of 4, so nothing else to restore.
Leave the files in ops/load-test/results/ and commit them (they contain no secrets).

Results table (fill in from the k6 summaries)

Run A (cap 1) Run B (cap 4) Run C (crash during run)
http_req_duration p(95)
duration_200_ms p(95)
http_req_failed
http_reqs per second
rate_limited_429

What to write in the report (adapt to your numbers)

Traffic handling. The three services run as AWS Lambda functions behind one API Gateway. Lambda scales out by starting one
container per concurrent request, so no state is kept in a container's memory: users, campaigns, pledges and donations live in
DynamoDB, and tokens are signed (stateless). We load-tested the public read routes with Grafana k6 (up to 10 virtual users,
about 100 s) with the container cap set to 1 and then to 4 per function (Floci setting), and killed a container during a run.
Results: (p95, failures and requests per second for runs A, B and C). On Floci every container shares one laptop CPU, so a higher
cap helps less than it would on real AWS, where each container gets its own CPU.
Controls that limit abuse and cost: Cloudflare Turnstile on login and sign-up, per-client rate limits that return HTTP 429
(login 10 per minute, general 120 per minute, pledge creation 20, confirmations 30), reserved concurrency of 20 per function and a
throttle of 100 requests per second on the API (set in ops/scaling-settings.sh).
Limits: the rate limiter counts inside each container's memory, so it is per container and not a global limit; API Gateway
throttling, reserved concurrency and a WAF are stored by Floci but not enforced, and on a real account they would be the stronger
controls (together with an SQS queue in front of slow work).
EOF
```

## 338. 2026-11-27 21:43:56

```bash
ls ops/load-test
git add ops/load-test/api-load-test.js ops/load-test/README.md ops/load-test/results/.gitkeep
git commit -q -m "ops: k6 load test, failover drill and runbook"
git push -u origin moamen/load-test
cp -r ops/load-test ops/scaling-settings.sh ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/ops/
git log --oneline | head -3
git status --short | head
```

## 339. 2026-11-27 21:43:56

```bash
cd ~/team37CharityDonationDrive
git status -sb | head -5
git log --oneline | head -4
git push -u origin moamen/load-test 2>&1 | tail -15
```

## 340. 2026-11-27 21:54:52

```bash
cd ~/team37CharityDonationDrive && git checkout moamen/load-test
rm -f ops/load-test/api-load-test.js

cat > ops/load-test/api-load-test.js <<'EOF'
// k6 load test for the Charity Donation Drive API (Lab 8 method, adapted to Lambda behind API Gateway).
//
//   k6 run -e API_URL=http://<API-ID>.execute-api.localhost.floci.io:4566 ops/load-test/api-load-test.js
//
// What it does: simulated visitors browse the public read routes (no login, so no secret is needed):
//   GET /api/health/campaigns       light request, one Lambda
//   GET /api/campaigns              heavy request: the Campaign Lambda calls the Donation Lambda once per campaign
//   GET /api/campaigns/{id}         one campaign
// Up to 10 virtual users (VUs) for about 100 seconds. Few VUs on purpose: Floci runs every Lambda container on
// one laptop, and a big burst makes it pile up containers (we saw that earlier).
//
// Reading the result:
//   http_req_failed   share of requests that got a 5xx or no answer at all (threshold: under 5 %).
//                     A 429 is NOT a failure: it is the rate limiter doing its job, counted in rate_limited_429.
//   duration_200_ms   response time of the successful (200) answers only (p95 is the number to quote).
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Counter, Trend } from 'k6/metrics';

const API_URL = (__ENV.API_URL || '').replace(/\/$/, '');
if (!API_URL) {
  throw new Error('Set the API address, for example: k6 run -e API_URL=http://68ae605157.execute-api.localhost.floci.io:4566 ops/load-test/api-load-test.js');
}

// Only 5xx and "no answer" count as failed; 4xx (including 429) are answers the server chose to give.
http.setResponseCallback(http.expectedStatuses({ min: 200, max: 499 }));

const rateLimited = new Counter('rate_limited_429');
const duration200 = new Trend('duration_200_ms', true);

export const options = {
  stages: [
    { duration: '20s', target: 3 },   // ramp-up
    { duration: '40s', target: 6 },   // steady
    { duration: '20s', target: 10 },  // spike
    { duration: '10s', target: 10 },  // hold
    { duration: '10s', target: 0 },   // ramp-down
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<3000'],
  },
};

// Runs once before the test: find one real campaign id so the single-campaign route can be tested too.
export function setup() {
  const res = http.get(`${API_URL}/api/campaigns`, { tags: { route: 'setup' } });
  let id = null;
  try {
    const body = JSON.parse(res.body);
    const list = Array.isArray(body) ? body : (body.items || body.campaigns || []);
    if (list.length) id = list[0].id;
  } catch (e) { /* no campaigns yet: the single-campaign route is skipped */ }
  if (res.status !== 200) {
    console.warn(`setup: GET /api/campaigns answered ${res.status}. Is Floci up and the API id right?`);
  }
  if (!id) console.warn('setup: no campaign found. Create one in the website first, so the list request has real work to do.');
  return { id };
}

function track(res) {
  if (res.status === 429) rateLimited.add(1);
  if (res.status === 200) duration200.add(res.timings.duration);
  check(res, { 'answered (no 5xx, no timeout)': (r) => r.status > 0 && r.status < 500 });
}

export default function (data) {
  track(http.get(`${API_URL}/api/health/campaigns`, { tags: { route: 'health' } }));
  track(http.get(`${API_URL}/api/campaigns`, { tags: { route: 'list' } }));
  if (data && data.id) {
    track(http.get(`${API_URL}/api/campaigns/${data.id}`, { tags: { route: 'one' } }));
  }
  sleep(0.3 + Math.random() * 0.4);
}
EOF

wc -l ops/load-test/api-load-test.js
tail -2 ops/load-test/api-load-test.js
cp ops/load-test/api-load-test.js ops/load-test/check.mjs && node --check ops/load-test/check.mjs && echo "script syntax ok"; rm -f ops/load-test/check.mjs
```

## 341. 2026-11-27 21:55:55

```bash
cd ~/team37CharityDonationDrive
cat > ops/load-test/README.md <<'EOF'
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

EOF
wc -l ops/load-test/README.md
```

## 342. 2026-11-27 21:55:55

```bash
cd ~/team37CharityDonationDrive
cat >> ops/load-test/README.md <<'EOF'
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
EOF
wc -l ops/load-test/README.md
```

## 343. 2026-11-27 22:18:02

```bash
cd ~/team37CharityDonationDrive && git checkout moamen/load-test
wc -l ops/load-test/api-load-test.js
git add ops/load-test/api-load-test.js ops/load-test/README.md ops/load-test/results/.gitkeep
git commit -q -m "ops: k6 load test, failover drill and runbook"
git push -u origin moamen/load-test
cp -r ops/load-test ops/scaling-settings.sh ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/ops/
git status --short | head
git log --oneline | head -4
```

## 344. 2026-11-27 22:18:30

```bash
winget install k6 --source winget
```

## 345. 2026-11-27 22:18:30

```bash
k6 version
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
API_ID=$(aws apigatewayv2 get-apis --query "Items[?Name=='charity-http-api'].ApiId | [0]" --output text | tr -d '\r')
export API_URL="http://$API_ID.execute-api.localhost.floci.io:4566"
echo $API_URL
bash ops/warmup.sh $API_ID
curl -s -o /dev/null -w "campaign list: %{http_code}\n" $API_URL/api/campaigns
bash ops/scaling-settings.sh apply
```

## 346. 2026-11-27 22:26:38

```bash
k6 version
```

## 347. 2026-11-27 22:26:38

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
API_ID=$(aws apigatewayv2 get-apis --query "Items[?Name=='charity-http-api'].ApiId | [0]" --output text | tr -d '\r')
export API_URL="http://$API_ID.execute-api.localhost.floci.io:4566"
curl -s $API_URL/api/campaigns | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const b=JSON.parse(s);const l=Array.isArray(b)?b:(b.items||b.campaigns||[]);console.log("campaigns:",l.length)})'
bash ops/load-test/rate-limit.sh raise
```

## 348. 2026-11-27 22:27:21

```bash
winget install k6 --source winget
```

## 349. 2026-11-27 22:27:44

```bash
ls "/c/Program Files/k6/k6.exe" 2>/dev/null || echo "not in Program Files"
export PATH="$PATH:/c/Program Files/k6"
k6 version
```

## 350. 2026-11-27 22:28:12

```bash
k6 works. Make it permanent, then check that a campaign exists and raise the rate limit for the test:

echo 'export PATH="$PATH:/c/Program Files/k6"' >> ~/.bashrc
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
API_ID=$(aws apigatewayv2 get-apis --query "Items[?Name=='charity-http-api'].ApiId | [0]" --output text | tr -d '\r')
export API_URL="http://$API_ID.execute-api.localhost.floci.io:4566"
curl -s $API_URL/api/campaigns | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const b=JSON.parse(s);const l=Array.isArray(b)?b:(b.items||b.campaigns||[]);console.log("campaigns:",l.length)})'
ls ops/load-test
bash ops/load-test/rate-limit.sh raise
bash ops/load-test/rate-limit.sh show
```

## 351. 2026-11-27 22:28:12

```bash
ls showing README.md, api-load-test.js, rate-limit.sh and results
```

## 352. 2026-11-27 22:29:50

```bash
cd ~/OneDrive/Desktop/CharityTeam37/floci
sed -i 's/WARM_POOL_MAX_PER_FUNCTION: "4"/WARM_POOL_MAX_PER_FUNCTION: "1"/' docker-compose.yml
grep WARM_POOL docker-compose.yml
docker compose up -d --force-recreate
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
for i in $(seq 1 30); do aws sts get-caller-identity >/dev/null 2>&1 && break; sleep 2; done
API_ID=$(aws apigatewayv2 get-apis --query "Items[?Name=='charity-http-api'].ApiId | [0]" --output text | tr -d '\r')
export API_URL="http://$API_ID.execute-api.localhost.floci.io:4566"
echo "API: $API_URL"
bash ops/load-test/rate-limit.sh show
bash ops/warmup.sh $API_ID
mkdir -p ops/load-test/results
k6 run -e API_URL=$API_URL --summary-export=ops/load-test/results/run-A-cap1.json ops/load-test/api-load-test.js | tee ops/load-test/results/run-A-cap1.txt
```

## 353. 2026-11-27 22:33:42

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
node -e '
```

## 354. 2026-11-27 22:34:39

```bash
cd ~/OneDrive/Desktop/CharityTeam37/floci
sed -i 's/WARM_POOL_MAX_PER_FUNCTION: "1"/WARM_POOL_MAX_PER_FUNCTION: "4"/' docker-compose.yml
grep WARM_POOL docker-compose.yml
docker compose up -d --force-recreate
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
for i in $(seq 1 30); do aws sts get-caller-identity >/dev/null 2>&1 && break; sleep 2; done
API_ID=$(aws apigatewayv2 get-apis --query "Items[?Name=='charity-http-api'].ApiId | [0]" --output text | tr -d '\r')
export API_URL="http://$API_ID.execute-api.localhost.floci.io:4566"
bash ops/load-test/rate-limit.sh show
bash ops/warmup.sh $API_ID
k6 run -e API_URL=$API_URL --summary-export=ops/load-test/results/run-B-cap4.json ops/load-test/api-load-test.js | tee ops/load-test/results/run-B-cap4.txt
node -e '
```

## 355. 2026-11-27 22:41:13

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
API_ID=$(aws apigatewayv2 get-apis --query "Items[?Name=='charity-http-api'].ApiId | [0]" --output text | tr -d '\r')
export API_URL="http://$API_ID.execute-api.localhost.floci.io:4566"
bash ops/warmup.sh $API_ID
k6 run -e API_URL=$API_URL --summary-export=ops/load-test/results/run-C-crash.json ops/load-test/api-load-test.js > ops/load-test/results/run-C-crash.txt 2>&1 &
```

## 356. 2026-11-27 22:41:13

```bash
echo "=== containers at $(date +%T) ==="
docker ps --format '{{.ID}}  {{.Names}}  {{.Image}}' | tee ops/load-test/results/run-C-containers.txt
VICTIM=$(docker ps --format '{{.ID}} {{.Image}}' | grep -i lambda | head -1 | cut -d' ' -f1)
echo "killing container: ${VICTIM:-NONE FOUND}"
```

## 357. 2026-11-27 22:41:13

```bash
node -e '
```

## 358. 2026-11-27 22:44:31

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
cat ops/load-test/results/run-C-containers.txt
echo "--- containers now:"
docker ps --format '{{.ID}}  {{.Names}}  {{.Image}}'
echo "--- Lambda containers started or killed recently:"
docker ps -a --filter "status=exited" --format '{{.ID}}  {{.Names}}  {{.Image}}  {{.Status}}' | head -5
```

## 359. 2026-11-27 22:45:05

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
API_ID=$(aws apigatewayv2 get-apis --query "Items[?Name=='charity-http-api'].ApiId | [0]" --output text | tr -d '\r')
bash ops/load-test/rate-limit.sh reset
bash ops/load-test/rate-limit.sh show
bash ops/warmup.sh $API_ID
grep WARM_POOL ~/OneDrive/Desktop/CharityTeam37/floci/docker-compose.yml

cd ~/team37CharityDonationDrive && git checkout moamen/load-test
cp ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive/ops/load-test/results/* ops/load-test/results/
ls ops/load-test/results
git add ops/load-test/results
git commit -q -m "ops: load test results for 1 vs 4 containers and the crash drill"
git push
git status -sb | head -2
```

## 360. 2026-11-27 22:46:30

```bash
cd ~/OneDrive/Desktop/CharityTeam37/charity-donation-drive
export AWS_PROFILE=floci MSYS_NO_PATHCONV=1
bash ops/load-test/rate-limit.sh show
```

## 361. 2026-11-27 23:40:52

```bash
git add README.md
git commit -m "docs: rewrite README"
git push
```

## 362. 2026-11-28 01:04:56

```bash
ssh-keygen -t ed25519 -C "momenmeme1@gmail.com" -f ~/.ssh/id_ed25519_signing
cat ~/.ssh/id_ed25519_signing.pub
```

## 363. 2026-11-28 01:04:56

```bash
git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/id_ed25519_signing.pub
git config --global commit.gpgsign true
git config --global user.email "momenmeme1@gmail.com"
```

## 364. 2026-11-28 01:04:56

```bash
cd CharityDonationProjectTeam37
git rebase --root --exec "git commit --amend --no-edit -S"
```

## 365. 2026-11-28 01:04:56

```bash
git push --force-with-lease origin main
```

## 366. 2026-11-28 01:10:33

```bash
git rebase --abort
```

## 367. 2026-11-28 01:10:33

```bash
echo test > /tmp/t.txt
ssh-keygen -Y sign -f ~/.ssh/id_ed25519_signing -n git /tmp/t.txt && echo SIGN_OK
ls -l ~/.ssh/id_ed25519_signing*
git config --global --get user.signingkey
```

## 368. 2026-11-28 01:10:33

```bash
echo "momenmeme1@gmail.com $(cat ~/.ssh/id_ed25519_signing.pub)" > ~/.ssh/allowed_signers
git config --global gpg.ssh.allowedSignersFile ~/.ssh/allowed_signers
```

## 369. 2026-11-28 01:10:33

```bash
git commit --allow-empty -m "test signing" && git log --show-signature -1
git reset --hard HEAD~1         # drop the test commit
```

## 370. 2026-11-28 01:12:02

```bash
git fetch origin
git rebase --root --exec "git commit --amend --no-edit -S"
git log --show-signature --format='%h %G? %s' | head -30
```

## 371. 2026-11-28 01:12:02

```bash
git push --force-with-lease origin main
```

## 372. 2026-11-28 01:12:02

```bash
git add README.md && git commit -m "docs: rewrite README" && git push
```

## 373. 2026-11-28 01:15:21

```bash
git log --format='%h %an %ad %s' --date=iso -1 origin/main
git show --stat origin/main | head -20
```

## 374. 2026-11-28 01:15:21

```bash
git cherry-pick -S origin/main
git log --format='%h %G? %s' | head -3
git push --force-with-lease origin main
```

## 375. 2026-11-28 01:15:54

```bash
git cherry-pick -S origin/main
git commit --amend -S -m "docs: rewrite README"
git log --format='%h %G? %an %s' | head -3
git push --force-with-lease origin main
```

## 376. 2026-11-28 01:17:12

```bash
clip < ~/.ssh/id_ed25519_signing.pub
```

## 377. 2026-11-28 01:17:12

```bash
git cherry-pick -S origin/main
git commit --amend -S -m "docs: rewrite README"
git push --force-with-lease origin main
```

## 378. 2026-11-28 01:21:28

```bash
gh api -X PUT repos/momen7x/CharityDonationProjectTeam37/collaborators/modahab49 -f permission=push
gh api -X PUT repos/momen7x/CharityDonationProjectTeam37/collaborators/mohamed977123 -f permission=push
```

## 379. 2026-11-28 17:03:21

```bash
cd ~ && git clone https://github.com/momen7x/CharityDonationProjectTeam37.git src
mkdir team37-recreated && cd team37-recreated && git init -b main
git remote add origin https://github.com/momen7x/<NEW-REPO-NAME>.git   # create it empty on GitHub first
```

## 380. 2026-11-28 17:03:21

```bash
git push -u origin main
```

## 381. 2026-11-28 17:07:42

```bash
cd ~ && git clone https://github.com/momen7x/CharityDonationProjectTeam37.git src
```

## 382. 2026-11-28 17:36:31

```bash
cd ~
git clone https://github.com/momen7x/CharityDonationProjectTeam37.git src
mkdir team37-backend-ops && cd team37-backend-ops
cp -r ../src/campaign-service ../src/pledge-service ../src/donation-progress-service \
      ../src/ops ../src/dev-tools ../src/generated-files ../src/docs ../src/deploy-all.sh \
      ../src/.gitattributes ../src/.gitignore .
ls
```

## 383. 2026-11-28 17:36:31

```bash
ls -a campaign-service/infra | grep -E 'deploy\.env$' ; git grep -n -E 're_[A-Za-z0-9]{20,}|AKIA' . 2>/dev/null; echo checked
```

## 384. 2026-11-28 17:36:31

```bash
git init -b main
git remote add origin https://github.com/momen7x/team37-charity-backend-ops.git
git add .gitattributes .gitignore README.md && git commit -S -m "repo: ignore rules and README"
git add campaign-service && git commit -S -m "campaign: service, tests, deploy script and IAM policy"
git add pledge-service && git commit -S -m "pledge: service, tests, deploy script and IAM policy"
git add donation-progress-service && git commit -S -m "donation: service, tests, deploy script and IAM policy"
git add ops && git commit -S -m "ops: monitoring, security tests, KMS backup, load test"
git add dev-tools && git commit -S -m "dev-tools: local gateway and tests without Docker"
git add deploy-all.sh generated-files docs && git commit -S -m "deploy: one-command deployment, Floci setup, diagrams"
git push -u origin main
```

## 385. 2026-11-28 17:37:05

```bash
cd <unzipped-folder>
git init -b main && git add . && git commit -m "backend, ops and deployment scripts"
git remote add origin https://github.com/momen7x/<repo>.git && git push -u origin main
```

## 386. 2026-11-28 17:42:24

```bash
cp ~/.bash_history ~/Desktop/my-commands.txt
```

## 387. 2026-11-28 17:46:07

```bash
cp ~/.bash_history ~/Desktop/my-commands-1.txt
```

## 388. 2026-11-28 17:46:07

```bash
export HISTSIZE=100000 HISTFILESIZE=100000
shopt -s histappend
PROMPT_COMMAND="history -a; $PROMPT_COMMAND"
```
