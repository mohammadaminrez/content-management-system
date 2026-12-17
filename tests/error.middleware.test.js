import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';

describe('error handling middleware', () => {
  it('returns JSON 404 for unknown routes', async () => {
    const res = await request(app).get('/api/v1/does-not-exist');

    expect(res.status).toBe(404);
    expect(res.headers['content-type']).toMatch(/json/);
    expect(res.body).toMatchObject({
      statusCode: 404,
      success: false,
      message: 'Route not found: GET /api/v1/does-not-exist',
    });
  });

  it('returns JSON 400 for malformed JSON bodies', async () => {
    const res = await request(app)
      .post('/api/v1/posts')
      .set('Content-Type', 'application/json')
      .send('{"title": ');

    expect(res.status).toBe(400);
    expect(res.headers['content-type']).toMatch(/json/);
    expect(res.body.success).toBe(false);
  });

  it('returns JSON 422 with field errors for invalid input', async () => {
    const res = await request(app).post('/api/v1/posts').send({});

    expect(res.status).toBe(422);
    expect(res.headers['content-type']).toMatch(/json/);
    expect(res.body.success).toBe(false);
    expect(res.body.errors.length).toBeGreaterThan(0);
  });
});
