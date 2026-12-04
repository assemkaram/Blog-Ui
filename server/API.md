# Blog API

Express + JWT + JSON-file storage. Base URL: `http://localhost:4000`.

All examples below were captured from a live run of the server (December 2026). Long string values are truncated with `...`; status codes and the other fields are verbatim. Request and response bodies are JSON. Authenticated endpoints expect:

```
Authorization: Bearer <token>
Content-Type: application/json   (only when a body is sent)
```

CORS is enabled for `http://localhost:5173` with `Authorization` and `Content-Type` allowed.

**Error shape (always):**

```json
{ "message": "..." }
```

| Status | Meaning |
| --- | --- |
| 400 | Validation error, invalid id, or malformed JSON |
| 401 | Missing/invalid/expired token, or invalid credentials |
| 403 | Blocked account, insufficient role, or not the owner |
| 404 | Resource or route not found |
| 500 | `{ "message": "Server error" }` |

Unknown route: `404 { "message": "Not found" }`. Malformed JSON body: `400 { "message": "Invalid JSON" }`.

---

## Endpoint summary

| Method | Path | Protection | Description |
| --- | --- | --- | --- |
| POST | `/auth/register` | Public | Create a normal user account |
| POST | `/auth/login` | Public | Return the user and a JWT |
| GET | `/auth/me` | User | Current user profile |
| GET | `/posts` | User | All posts, newest first |
| GET | `/posts/:id` | User | One post with its comments |
| POST | `/posts` | User | Create a post |
| PUT | `/posts/:id` | Owner or Admin | Update a post |
| DELETE | `/posts/:id` | Owner or Admin | Delete a post and its related data |
| POST | `/posts/:id/comments` | User | Add a comment (notifies the post owner) |
| DELETE | `/comments/:id` | Comment owner or Admin | Delete a comment |
| POST | `/posts/:id/like` | User | Toggle like (notifies the post owner once) |
| GET | `/notifications` | User | Current user's notifications |
| PATCH | `/notifications/:id/read` | Notification owner | Mark one notification as read |
| PUT | `/users/me` | User | Update own name and bio |
| GET | `/admin/users` | Admin | List all users (no passwords) |
| PATCH | `/admin/users/:id/block` | Admin | Toggle a user's blocked state |
| DELETE | `/admin/users/:id` | Admin | Delete a user and related data |

---

## POST /auth/register

**Protection:** Public

**Headers:** `Content-Type: application/json`

**Request body:**

```json
{
  "name": "Test User",
  "email": "Test@Example.com",
  "password": "Secret123"
}
```

**Success — 201:**

```json
{
  "user": {
    "id": 6,
    "name": "Test User",
    "email": "test@example.com",
    "role": "user",
    "isBlocked": false,
    "bio": "",
    "createdAt": "2026-12-03T17:16:38.505Z"
  }
}
```

**Errors:**

| Status | Message |
| --- | --- |
| 400 | `Name must be at least 2 characters` |
| 400 | `Invalid email` |
| 400 | `Password must be at least 6 characters` |
| 400 | `Email already exists` |

Email is stored lowercase and compared case-insensitively. `role` is always `user`; no token is returned here.

---

## POST /auth/login

**Protection:** Public

**Headers:** `Content-Type: application/json`

**Request body:**

```json
{
  "email": "test@example.com",
  "password": "Secret123"
}
```

**Success — 200:**

```json
{
  "user": {
    "id": 6,
    "name": "Test User",
    "email": "test@example.com",
    "role": "user",
    "isBlocked": false,
    "bio": "",
    "createdAt": "2026-12-03T17:16:38.505Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Niwicm9sZSI6InVzZXIiLCJpYXQiOjE3OTYzMTgxOTgsImV4cCI6MTc5NjQwNDU5OH0.ovPfToQFLQopq_ZWazM--vKcXKXKeCUIMkcXpQ6PzUI"
}
```

**Errors:**

| Status | Message |
| --- | --- |
| 401 | `Invalid email or password` |
| 403 | `Account blocked` |

The blocked check runs only after the password is verified. The JWT payload is `{ id, role }` and expires after `1d`.

---

## GET /auth/me

**Protection:** User

**Headers:** `Authorization: Bearer <token>`

**Success — 200:**

```json
{
  "user": {
    "id": 6,
    "name": "Test User",
    "email": "test@example.com",
    "role": "user",
    "isBlocked": false,
    "bio": "",
    "createdAt": "2026-12-03T17:16:38.505Z"
  }
}
```

**Errors:**

| Status | Message |
| --- | --- |
| 401 | `Unauthorized` |
| 403 | `Account blocked` |

---

## GET /posts

**Protection:** User

**Headers:** `Authorization: Bearer <token>`

**Success — 200 (array, newest first; one item shown):**

```json
[
  {
    "id": 6,
    "title": "From sketch to shipped in one day",
    "content": "A one-day build works when the scope is honest...",
    "createdAt": "2026-11-21T09:05:00.000Z",
    "author": { "id": 3, "name": "Omar Khaled" },
    "likesCount": 0,
    "likedByMe": false,
    "commentsCount": 0
  }
]
```

**Errors:**

| Status | Message |
| --- | --- |
| 401 | `Unauthorized` |
| 403 | `Account blocked` |

`likedByMe` is calculated for the authenticated user.

---

## GET /posts/:id

**Protection:** User

**Headers:** `Authorization: Bearer <token>`

**Success — 200:**

```json
{
  "id": 1,
  "title": "Designing calm interfaces that scale",
  "content": "A calm interface is not an empty interface...",
  "createdAt": "2026-11-03T09:15:00.000Z",
  "author": { "id": 2, "name": "Sara Mostafa" },
  "likesCount": 2,
  "likedByMe": false,
  "commentsCount": 3,
  "comments": [
    {
      "id": 1,
      "postId": 1,
      "content": "The point about testing at 375px first is underrated...",
      "createdAt": "2026-11-04T08:20:00.000Z",
      "author": { "id": 3, "name": "Omar Khaled" }
    }
  ]
}
```

Comments are oldest first.

**Errors:**

| Status | Message |
| --- | --- |
| 400 | `Invalid id` |
| 401 | `Unauthorized` |
| 403 | `Account blocked` |
| 404 | `Post not found` |

---

## POST /posts

**Protection:** User

**Headers:** `Authorization: Bearer <token>`, `Content-Type: application/json`

**Request body:**

```json
{
  "title": "A new post from the API test",
  "content": "First paragraph.\n\nSecond paragraph."
}
```

**Success — 201:**

```json
{
  "id": 7,
  "title": "A new post from the API test",
  "content": "First paragraph.\n\nSecond paragraph.",
  "createdAt": "2026-12-03T17:16:39.643Z",
  "author": { "id": 6, "name": "Test User" },
  "likesCount": 0,
  "likedByMe": false,
  "commentsCount": 0
}
```

**Errors:**

| Status | Message |
| --- | --- |
| 400 | `Title must be at least 3 characters` |
| 400 | `Content is required` |
| 401 | `Unauthorized` |
| 403 | `Account blocked` |

---

## PUT /posts/:id

**Protection:** Post owner or Admin

**Headers:** `Authorization: Bearer <token>`, `Content-Type: application/json`

**Request body:**

```json
{
  "title": "An updated post title",
  "content": "Updated content."
}
```

**Success — 200:**

```json
{
  "id": 7,
  "title": "An updated post title",
  "content": "Updated content.",
  "createdAt": "2026-12-03T17:16:39.643Z",
  "author": { "id": 6, "name": "Test User" },
  "likesCount": 0,
  "likedByMe": false,
  "commentsCount": 0
}
```

**Errors:**

| Status | Message |
| --- | --- |
| 400 | `Invalid id` |
| 400 | `Title must be at least 3 characters` |
| 400 | `Content is required` |
| 401 | `Unauthorized` |
| 403 | `Forbidden` |
| 403 | `Account blocked` |
| 404 | `Post not found` |

---

## DELETE /posts/:id

**Protection:** Post owner or Admin

**Headers:** `Authorization: Bearer <token>`

**Success — 204:** no body.

Deletes the post together with its comments, reactions, and notifications.

**Errors:**

| Status | Message |
| --- | --- |
| 400 | `Invalid id` |
| 401 | `Unauthorized` |
| 403 | `Forbidden` |
| 403 | `Account blocked` |
| 404 | `Post not found` |

---

## POST /posts/:id/comments

**Protection:** User

**Headers:** `Authorization: Bearer <token>`, `Content-Type: application/json`

**Request body:**

```json
{ "content": "A comment created during the API test." }
```

**Success — 201:**

```json
{
  "id": 9,
  "postId": 1,
  "content": "A comment created during the API test.",
  "createdAt": "2026-12-03T17:16:39.687Z",
  "author": { "id": 6, "name": "Test User" }
}
```

Creates a `comment` notification for the post owner when the commenter is not the owner.

**Errors:**

| Status | Message |
| --- | --- |
| 400 | `Invalid id` |
| 400 | `Comment is required` |
| 401 | `Unauthorized` |
| 403 | `Account blocked` |
| 404 | `Post not found` |

---

## DELETE /comments/:id

**Protection:** Comment owner or Admin

**Headers:** `Authorization: Bearer <token>`

**Success — 204:** no body.

**Errors:**

| Status | Message |
| --- | --- |
| 400 | `Invalid id` |
| 401 | `Unauthorized` |
| 403 | `Forbidden` |
| 403 | `Account blocked` |
| 404 | `Comment not found` |

---

## POST /posts/:id/like

**Protection:** User

**Headers:** `Authorization: Bearer <token>`

**Request body:** none.

**Success — 200 (like):**

```json
{ "liked": true, "likesCount": 3 }
```

**Success — 200 (unlike):**

```json
{ "liked": false, "likesCount": 2 }
```

On a like, a `like` notification is created for the post owner (unless the owner is the liker). A second like from the same actor on the same post does not create a duplicate notification. Unliking does not remove existing notifications.

**Errors:**

| Status | Message |
| --- | --- |
| 400 | `Invalid id` |
| 401 | `Unauthorized` |
| 403 | `Account blocked` |
| 404 | `Post not found` |

---

## GET /notifications

**Protection:** User

**Headers:** `Authorization: Bearer <token>`

**Success — 200 (current user only, newest first; three items shown):**

```json
[
  {
    "id": 4,
    "type": "comment",
    "isRead": true,
    "createdAt": "2026-11-18T08:20:00.000Z",
    "actor": { "id": 3, "name": "Omar Khaled" },
    "post": { "id": 5, "title": "Accessibility checks before every release" }
  },
  {
    "id": 3,
    "type": "like",
    "isRead": false,
    "createdAt": "2026-11-18T07:50:00.000Z",
    "actor": { "id": 1, "name": "Admin" },
    "post": { "id": 5, "title": "Accessibility checks before every release" }
  },
  {
    "id": 5,
    "type": "like",
    "isRead": true,
    "createdAt": "2026-11-04T10:15:00.000Z",
    "actor": { "id": 4, "name": "Layla Hassan" },
    "post": { "id": 1, "title": "Designing calm interfaces that scale" }
  }
]
```

**Errors:**

| Status | Message |
| --- | --- |
| 401 | `Unauthorized` |
| 403 | `Account blocked` |

---

## PATCH /notifications/:id/read

**Protection:** Notification owner

**Headers:** `Authorization: Bearer <token>`

**Request body:** none.

**Success — 200:**

```json
{
  "id": 1,
  "type": "like",
  "isRead": true,
  "createdAt": "2026-11-04T08:25:00.000Z",
  "actor": { "id": 3, "name": "Omar Khaled" },
  "post": { "id": 1, "title": "Designing calm interfaces that scale" }
}
```

**Errors:**

| Status | Message |
| --- | --- |
| 400 | `Invalid id` |
| 401 | `Unauthorized` |
| 403 | `Forbidden` |
| 403 | `Account blocked` |
| 404 | `Notification not found` |

---

## PUT /users/me

**Protection:** User

**Headers:** `Authorization: Bearer <token>`, `Content-Type: application/json`

**Request body:**

```json
{
  "name": "Test User Updated",
  "bio": "Updated bio from the API test."
}
```

`bio` is optional (max 200 characters). `email`, `role`, and `isBlocked` cannot be changed here.

**Success — 200:**

```json
{
  "user": {
    "id": 6,
    "name": "Test User Updated",
    "email": "test@example.com",
    "role": "user",
    "isBlocked": false,
    "bio": "Updated bio from the API test.",
    "createdAt": "2026-12-03T17:16:38.505Z"
  }
}
```

**Errors:**

| Status | Message |
| --- | --- |
| 400 | `Name must be at least 2 characters` |
| 400 | `Invalid bio` |
| 400 | `Bio must be 200 characters or fewer` |
| 401 | `Unauthorized` |
| 403 | `Account blocked` |

---

## GET /admin/users

**Protection:** Admin

**Headers:** `Authorization: Bearer <token>`

**Success — 200 (array, two items shown; passwords are never included):**

```json
[
  {
    "id": 1,
    "name": "Admin",
    "email": "admin@blog.com",
    "role": "admin",
    "isBlocked": false,
    "bio": "Platform administrator and editor.",
    "createdAt": "2026-11-01T08:00:00.000Z"
  },
  {
    "id": 2,
    "name": "Sara Mostafa",
    "email": "sara@example.com",
    "role": "user",
    "isBlocked": false,
    "bio": "Product designer and front-end learner.",
    "createdAt": "2026-11-01T08:10:00.000Z"
  }
]
```

**Errors:**

| Status | Message |
| --- | --- |
| 401 | `Unauthorized` |
| 403 | `Forbidden` |
| 403 | `Account blocked` |

---

## PATCH /admin/users/:id/block

**Protection:** Admin

**Headers:** `Authorization: Bearer <token>`

**Request body:** none (toggles the current state).

**Success — 200:**

```json
{
  "user": {
    "id": 3,
    "name": "Omar Khaled",
    "email": "omar@example.com",
    "role": "user",
    "isBlocked": true,
    "bio": "Backend developer who likes clean APIs.",
    "createdAt": "2026-11-01T08:20:00.000Z"
  }
}
```

Blocking takes effect immediately: any previously issued token for that user returns `403 { "message": "Account blocked" }`.

**Errors:**

| Status | Message |
| --- | --- |
| 400 | `Invalid id` |
| 400 | `Cannot block an admin` |
| 401 | `Unauthorized` |
| 403 | `Forbidden` |
| 403 | `Account blocked` |
| 404 | `User not found` |

---

## DELETE /admin/users/:id

**Protection:** Admin

**Headers:** `Authorization: Bearer <token>`

**Success — 204:** no body.

Deletes the user's posts, comments, reactions, and notifications where the user is the owner or the actor.

**Errors:**

| Status | Message |
| --- | --- |
| 400 | `Invalid id` |
| 400 | `Cannot delete an admin` |
| 401 | `Unauthorized` |
| 403 | `Forbidden` |
| 403 | `Account blocked` |
| 404 | `User not found` |

---

## Seed accounts

Run `npm run seed` before using these accounts.

| Role | Name | Email | Password | Notes |
| --- | --- | --- | --- | --- |
| admin | Admin | `admin@blog.com` | `Admin123!` | Can block/delete users and manage any post |
| user | Sara Mostafa | `sara@example.com` | `User123!` | Owns posts 1 and 5; has 5 notifications (3 unread) |
| user | Omar Khaled | `omar@example.com` | `User123!` | Owns posts 2 and 6 |
| user | Layla Hassan | `layla@example.com` | `User123!` | Owns post 3 |
| user | Karim Fathy | `blocked@example.com` | `User123!` | `isBlocked: true` for testing 403 responses |

The seed also creates 6 posts, 8 comments, 10 reactions, and 5 notifications.
