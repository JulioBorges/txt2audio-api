import request from 'supertest';
import app from '../src/app';

describe('Auth Middleware', () => {
  const originalApiKey = process.env.API_KEY;

  beforeAll(() => {
    process.env.API_KEY = 'test_secret_key';
  });

  afterAll(() => {
    process.env.API_KEY = originalApiKey;
  });

  it('should return 401 if X-API-Key header is missing', async () => {
    const response = await request(app).post('/api/v1/text-to-speech').send({ text: 'test' });
    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty('error', 'Unauthorized: API Key is missing');
  });

  it('should return 403 if X-API-Key header is invalid', async () => {
    const response = await request(app)
      .post('/api/v1/text-to-speech')
      .set('X-API-Key', 'wrong-key')
      .send({ text: 'test' });
    expect(response.status).toBe(403);
    expect(response.body).toHaveProperty('error', 'Forbidden: Invalid API Key');
  });

  it('should pass if X-API-Key is valid', async () => {
    // Here we just test it doesn't return 401 or 403.
    // We mock the service later if we test the full flow.
    const response = await request(app)
      .post('/api/v1/text-to-speech')
      .set('X-API-Key', 'test_secret_key')
      .send({ text: 'test' });

    // If it got past auth, it might fail in controller (400 if bad input) or service
    expect(response.status).not.toBe(401);
    expect(response.status).not.toBe(403);
  });
});
