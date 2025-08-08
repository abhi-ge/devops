const request = require('supertest');
const app = require('../../src/app');

describe('API Integration Tests', () => {
  beforeAll(async () => {
    // Setup test database connection
    process.env.NODE_ENV = 'test';
  });

  afterAll(async () => {
    // Cleanup test data
  });

  describe('Authentication', () => {
    it('should reject requests without authentication', async () => {
      await request(app)
        .get('/api/v1/protected')
        .expect(401);
    });

    it('should accept requests with valid token', async () => {
      const token = 'valid-test-token';
      
      await request(app)
        .get('/api/v1/protected')
        .set('Authorization', `Bearer ${token}`)
        .expect(200);
    });
  });

  describe('Rate Limiting', () => {
    it('should limit requests per minute', async () => {
      const requests = Array(101).fill().map(() => 
        request(app).get('/api/v1/test')
      );

      const responses = await Promise.all(requests);
      const rateLimited = responses.some(res => res.status === 429);
      
      expect(rateLimited).toBe(true);
    });
  });
});