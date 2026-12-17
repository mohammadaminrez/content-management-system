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

**Post Routes** (`/api/v1/posts/`)

- `GET /` - List public posts (query: `hashtags` to filter)
- `POST /` - Create post (secured)
- `PATCH /:postId/publish` - Publish post (secured)
- `DELETE /:postId` - Delete post (secured)

#### 4.2 Permission Matrix

| Feature                 | Reader | Editor (token) |
| ----------------------- | ------ | -------------- |
| List Public Posts       | ✓      | ✓              |
| Filter Posts by Hashtag | ✓      | ✓              |
| Create Post             | ✗      | ✓              |
| Publish Post            | ✗      | ✓              |
| Delete Post             | ✗      | ✓              |

#### 4.3 Data Models

**Post:**

- `id` - Unique identifier
- `title` - Post title
- `body` - Post content
- `hashtags` - List of hashtags
- `status` - Post status, default `draft`
- `author` - Always `Brian Fox`

**Post Status:**

- `draft` - Not public
- `published` - Public

### 5. Security Features

- No authentication system
- Secured calls use a hardcoded token sent as `Authorization: Bearer <token>`
- The token is listed in the documentation

### 6. Success Criteria

- Client developers can show the list of public posts
- Client developers can create a post with title, body, hashtags and status
- New posts default to `draft` and always have author "Brian Fox"
- Client developers can publish and delete a post
- Readers can filter posts by hashtags
