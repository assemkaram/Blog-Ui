# API_TESTS

Run these commands in order with the API listening on `http://localhost:4000`.
Start from a fresh database with `npm run seed`; the ids below assume a fresh seed
(test user `6`, new post `7`, new comment `9`, Sara notification `1`).
On Windows PowerShell use `curl.exe` and set variables with `$TOKEN = ...` instead
of the `VAR=$(...)` syntax below.

```bash
BASE=http://localhost:4000

# 1) Register a new user — expected 201
curl -i -X POST $BASE/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test.api@example.com","password":"Secret123"}'

# 2) Login and store the token — expected 200
TOKEN=$(curl -s -X POST $BASE/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test.api@example.com","password":"Secret123"}' \
  | sed -E 's/.*"token":"([^"]+)".*/\1/')

# 3) Current user — expected 200
curl -i $BASE/auth/me -H "Authorization: Bearer $TOKEN"

# 4) List posts — expected 200
curl -i $BASE/posts -H "Authorization: Bearer $TOKEN"

# 5) One post with comments — expected 200
curl -i $BASE/posts/1 -H "Authorization: Bearer $TOKEN"

# 6) Create a post — expected 201 (note the returned id, e.g. 7)
curl -i -X POST $BASE/posts \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"API test post","content":"First paragraph.\n\nSecond paragraph."}'

# 7) Toggle a like on post 1 — expected 200 {"liked":true,...}
curl -i -X POST $BASE/posts/1/like -H "Authorization: Bearer $TOKEN"

# 8) Comment on post 1 — expected 201 (note the returned comment id)
curl -i -X POST $BASE/posts/1/comments \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"content":"A comment from the API test."}'

# 9) Login as Sara, the owner of post 1 — expected 200
SARA_TOKEN=$(curl -s -X POST $BASE/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"sara@example.com","password":"User123!"}' \
  | sed -E 's/.*"token":"([^"]+)".*/\1/')

# 10) Sara's notifications — expected 200
curl -i $BASE/notifications -H "Authorization: Bearer $SARA_TOKEN"

# 11) Mark a notification as read — expected 200
curl -i -X PATCH $BASE/notifications/1/read -H "Authorization: Bearer $SARA_TOKEN"

# 12) Update profile — expected 200
curl -i -X PUT $BASE/users/me \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User Updated","bio":"Updated bio from the API test."}'

# 13) Login as admin — expected 200
ADMIN_TOKEN=$(curl -s -X POST $BASE/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@blog.com","password":"Admin123!"}' \
  | sed -E 's/.*"token":"([^"]+)".*/\1/')

# 14) List users — expected 200 (no password fields)
curl -i $BASE/admin/users -H "Authorization: Bearer $ADMIN_TOKEN"

# 15) Block Omar (id 3) — expected 200
curl -i -X PATCH $BASE/admin/users/3/block -H "Authorization: Bearer $ADMIN_TOKEN"

# 16) Login as the blocked user — expected 403 {"message":"Account blocked"}
curl -i -X POST $BASE/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"omar@example.com","password":"User123!"}'

# 17) Unblock Omar — expected 200
curl -i -X PATCH $BASE/admin/users/3/block -H "Authorization: Bearer $ADMIN_TOKEN"

# 18) Delete the created post (use the id from step 6) — expected 204
curl -i -X DELETE $BASE/posts/7 -H "Authorization: Bearer $TOKEN"

# 19) Delete the test user (admin token; use the id from step 1) — expected 204
curl -i -X DELETE $BASE/admin/users/6 -H "Authorization: Bearer $ADMIN_TOKEN"

# 20) Old token after user deletion — expected 401
curl -i $BASE/auth/me -H "Authorization: Bearer $TOKEN"
```
