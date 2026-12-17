# Product Requirements Document (PRD)

## Blog & CMS Backend

### 1. Product Overview

**Product Name:** Blog & CMS Backend  
**Version:** 1.0.0  
**Product Type:** Backend API for a Blog and a Content Management System

### 2. Target Users

- **Readers (Blog):** View public posts and filter them by hashtags
- **Editors (CMS):** Create, publish and delete posts

### 3. Core Features

#### 3.1 Post Listing

- **Public Posts:** Show the list of public (published) posts
- **Hashtag Filtering:** Allow readers to filter posts by hashtags

#### 3.2 Post Management

- **Post Creation:** Create a post with title, body, list of hashtags and status
- **Default Status:** Status is `draft` by default
- **Fixed Author:** Author name is always "Brian Fox"
- **Post Publishing:** Publish a post
- **Post Deletion:** Delete a post

### 4. Technical Specifications

#### 4.1 API Endpoints Structure

**Base URL:** `http://localhost:8080/api/v1` (port comes from `PORT` in `.env`)

All requests and responses use JSON. Request bodies are limited to 16 KB.

**Health Routes** (`/api/v1/healthcheck`)

- `GET /` - Check that the server is running and connected to the database

**Post Routes** (`/api/v1/posts/`)

- `GET /` - List public posts (query: `hashtags` to filter)
- `POST /` - Create post
- `PATCH /:postId/publish` - Publish post
- `DELETE /:postId` - Delete post

**Docs**

- `GET /api-docs` - Interactive API docs (Swagger UI, not under `/api/v1`)

#### 4.2 Response Format

Every response has the same shape.

Success:

```json
{
  "statusCode": 200,
  "data": {},
  "message": "Posts fetched successfully",
  "success": true
}
```

Error:

```json
{
  "statusCode": 422,
  "data": null,
  "message": "Received data is not valid",
  "success": false,
  "errors": [{ "title": "Title is required" }]
}
```

`errors` lists one entry per invalid field, as `{ "<field>": "<message>" }`. It
is empty for errors that are not about a field. In development
(`NODE_ENV=development`) errors also include a `stack`.

#### 4.3 Post Object

| Field       | Type     | Notes                                                       |
| ----------- | -------- | ----------------------------------------------------------- |
| `_id`       | string   | MongoDB id                                                  |
| `title`     | string   | Required, trimmed, 1–150 characters                         |
| `body`      | string   | Required, trimmed, 1–10,000 characters                      |
| `hashtags`  | string[] | Optional, at most 10, each 1–30 characters, saved lowercase |
| `status`    | string   | `draft` (default) or `published`                            |
| `author`    | string   | Always `"Brian Fox"`, cannot be changed                     |
| `createdAt` | string   | ISO date, set by the server                                 |
| `updatedAt` | string   | ISO date, set by the server                                 |

#### 4.4 Endpoint Details

**`GET /api/v1/healthcheck`** - Health check

- `200` - `data: { "status": "OK" }`, message `Server is running`
- `503` - `Database is not connected`

**`GET /api/v1/posts`** - List public posts

- Returns only `published` posts, newest first. Drafts are never listed.
- Query `hashtags` (optional): repeat it to pass several, e.g.
  `?hashtags=node&hashtags=express`. At most 10, each 1–30 characters. Matching
  ignores case. A post is returned if it has **any** of the given hashtags.
- `200` - `data` is an array of posts (empty if none match), message
  `Posts fetched successfully`
- `422` - Invalid `hashtags` (too many, empty, or too long)

**`POST /api/v1/posts`** - Create post

Request body:

```json
{
  "title": "Hello",
  "body": "World",
  "hashtags": ["News", "Node"],
  "status": "draft"
}
```

- `title` and `body` are required. `hashtags` and `status` are optional.
- Hashtags are trimmed and saved in lowercase.
- `author` cannot be set. It is always "Brian Fox".
- `201` - `data` is the created post, message `Post created successfully`
- `400` - Body is not valid JSON
- `422` - Validation failed (missing or empty `title`/`body`, values too long,
  more than 10 hashtags, or `status` not `draft`/`published`)

**`PATCH /api/v1/posts/:postId/publish`** - Publish post

- Sets the post's `status` to `published`. Calling it on a post that is already
  published changes nothing and still succeeds.
- `200` - `data` is the post, message `Post published successfully` (or
  `Post is already published`)
- `404` - `Post not found`
- `422` - `postId` is not a valid MongoDB id

**`DELETE /api/v1/posts/:postId`** - Delete post

- Deletes the post permanently.
- `200` - `data` is the deleted post, message `Post deleted successfully`
- `404` - `Post not found`
- `422` - `postId` is not a valid MongoDB id

**Unknown routes**

- `404` - message `Route not found: <METHOD> <path>`

#### 4.5 Status Codes

| Code  | Meaning                               |
| ----- | ------------------------------------- |
| `200` | Success                               |
| `201` | Post created                          |
| `400` | Malformed JSON body                   |
| `404` | Post or route not found               |
| `413` | Request body larger than 16 KB        |
| `422` | Validation failed                     |
| `500` | Unexpected server error               |
| `503` | Database not connected (health check) |

#### 4.6 Testing

- **Automated tests:** `npm test` runs the endpoint tests (Vitest + Supertest)
  against an in-memory MongoDB.
- **Postman:** `Postman/Content Management System API.postman_collection.json`
  has a request for every endpoint, including the error cases, with tests on
  each. Import it, start the server (`npm run dev`), and run the whole
  collection in order.
