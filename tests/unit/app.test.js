const request = require('supertest');
const app = require('../../src/app');

describe('App', () => {
  describe('Health Endpoint', () => {
    it('should return 200 for basic health check', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toMatchObject({
        status: 'healthy',
        version: expect.any(String)
      });
    });

    it('should return detailed health information', async () => {
      const response = await request(app)
        .get('/health/detailed')
        .expect(200);

      expect(response.body).toMatchObject({
        status: 'healthy',
        service: 'devops-project',
        checks: expect.any(Object)
      });
    });
  });

  describe('API Endpoints', () => {
    it('should return 404 for non-existent routes', async () => {
      await request(app)
        .get('/non-existent')
        .expect(404);
    });

    it('should handle CORS properly', async () => {
      const response = await request(app)
        .options('/api/v1/test')
        .expect(204);

      expect(response.headers['access-control-allow-origin']).toBeDefined();
    });
  });

  describe('Security', () => {
    it('should include security headers', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.headers['x-content-type-options']).toBe('nosniff');
      expect(response.headers['x-frame-options']).toBe('DENY');
    });

    it('should limit request body size', async () => {
      const largeData = 'x'.repeat(11 * 1024 * 1024); // 11MB
      
      await request(app)
        .post('/api/v1/test')
        .send({ data: largeData })
        .expect(413);
    });
  });
});