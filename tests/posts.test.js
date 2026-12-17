import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { Post } from '../src/models/post.models.js';
import { useTestDb } from './helpers/db.js';

useTestDb();

describe('GET /api/v1/healthcheck', () => {
  it('returns 200 when the database is connected', async () => {
    const res = await request(app).get('/api/v1/healthcheck');

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('OK');
  });
});

describe('POST /api/v1/posts', () => {
  it('creates a draft post', async () => {
    const res = await request(app)
      .post('/api/v1/posts')
      .send({ title: 'Hello', body: 'World', hashtags: ['News'] });

    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({
      title: 'Hello',
      body: 'World',
      hashtags: ['news'],
      status: 'draft',
    });
    expect(await Post.countDocuments()).toBe(1);
  });
});

describe('GET /api/v1/posts', () => {
  it('returns only published posts', async () => {
    await Post.create([
      { title: 'Draft', body: 'x' },
      { title: 'Live', body: 'x', status: 'published' },
    ]);

    const res = await request(app).get('/api/v1/posts');

    expect(res.status).toBe(200);
    expect(res.body.data.map((p) => p.title)).toEqual(['Live']);
  });

  it('filters by hashtag', async () => {
    await Post.create([
      { title: 'A', body: 'x', status: 'published', hashtags: ['js'] },
      { title: 'B', body: 'x', status: 'published', hashtags: ['go'] },
    ]);

    const res = await request(app).get('/api/v1/posts').query({ hashtags: 'JS' });

    expect(res.status).toBe(200);
    expect(res.body.data.map((p) => p.title)).toEqual(['A']);
  });
});

describe('PATCH /api/v1/posts/:postId/publish', () => {
  it('publishes a draft', async () => {
    const post = await Post.create({ title: 'T', body: 'B' });

    const res = await request(app).patch(`/api/v1/posts/${post.id}/publish`);

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('published');
  });

  it('returns 404 for a missing post', async () => {
    const res = await request(app).patch(`/api/v1/posts/${new Post().id}/publish`);

    expect(res.status).toBe(404);
  });
});

describe('DELETE /api/v1/posts/:postId', () => {
  it('deletes a post', async () => {
    const post = await Post.create({ title: 'T', body: 'B' });

    const res = await request(app).delete(`/api/v1/posts/${post.id}`);

    expect(res.status).toBe(200);
    expect(await Post.countDocuments()).toBe(0);
  });

  it('returns 422 for an invalid id', async () => {
    const res = await request(app).delete('/api/v1/posts/not-an-id');

    expect(res.status).toBe(422);
  });
});
