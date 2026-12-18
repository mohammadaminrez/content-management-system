# Blog & CMS Backend

Backend API for a blog and a content management system.
Built with Node.js, Express 5, MongoDB (Mongoose) and express-validator.

## Run

```bash
npm install
npm run dev            # http://localhost:8080
npm test               # tests (in-memory MongoDB)
```

Set `MONGODB_URI` in `.env` (see `.env.example`); without it the server exits on startup.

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

**Health Routes** (`/api/v1/healthcheck`)

- `GET /` - Check that the server is running and connected to the database

**Post Routes** (`/api/v1/posts/`)

- `GET /` - List public posts (query: `hashtags` to filter)
- `POST /` - Create post
- `PATCH /:postId/publish` - Publish post
- `DELETE /:postId` - Delete post

**Docs**

- `GET /api-docs` - Interactive API docs (Swagger UI, not under `/api/v1`)

#### 4.2 Testing

- **Automated tests:** `npm test` runs the endpoint tests (Vitest + Supertest)
  against an in-memory MongoDB.
- **Postman:** `Postman/Content Management System API.postman_collection.json`
  has a request for every endpoint, including the error cases, with tests on
  each. Import it, start the server (`npm run dev`), and run the whole
  collection in order.
