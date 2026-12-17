import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';

describe('API docs', () => {
  it('serves the Swagger UI page', async () => {
    const res = await request(app).get('/api-docs/').redirects(1);

    expect(res.status).toBe(200);
    expect(res.text).toContain('swagger-ui');
  });
});
