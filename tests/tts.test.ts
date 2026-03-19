import request from 'supertest';
import app from '../src/app';
import * as ttsService from '../src/services/ttsService';

// Mock the ttsService
jest.mock('../src/services/ttsService');

describe('TTS Controller', () => {
  const mockGenerateSpeech = ttsService.generateSpeech as jest.Mock;
  const testApiKey = 'test_key_tts';

  beforeAll(() => {
    process.env.API_KEY = testApiKey;
  });

  it('should return 200 and audio buffer for valid input', async () => {
    const mockBuffer = Buffer.from('mock audio content');
    mockGenerateSpeech.mockResolvedValue(mockBuffer);

    const response = await request(app)
      .post('/api/v1/text-to-speech')
      .set('X-API-Key', testApiKey)
      .send({
        text: 'This is a test of the tts system',
        language: 'en',
      });

    expect(response.status).toBe(200);
    expect(response.header['content-type']).toBe('audio/ogg');
    expect(response.body).toEqual(mockBuffer);
    expect(mockGenerateSpeech).toHaveBeenCalledWith('This is a test of the tts system', 'en');
  });

  it('should return 400 for empty text', async () => {
    const response = await request(app)
      .post('/api/v1/text-to-speech')
      .set('X-API-Key', testApiKey)
      .send({ text: '' });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error', 'Invalid input');
  });

  it('should return 400 for text that is too long', async () => {
    const longText = 'a'.repeat(3001);
    const response = await request(app)
      .post('/api/v1/text-to-speech')
      .set('X-API-Key', testApiKey)
      .send({ text: longText });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error', 'Invalid input');
  });
});
