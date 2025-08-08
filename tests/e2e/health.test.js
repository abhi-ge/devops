const axios = require('axios');

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3000';

describe('E2E Health Tests', () => {
  it('should respond to health checks', async () => {
    const response = await axios.get(`${BASE_URL}/health`);
    
    expect(response.status).toBe(200);
    expect(response.data.status).toBe('healthy');
  });

  it('should handle load gracefully', async () => {
    const requests = Array(50).fill().map(() => 
      axios.get(`${BASE_URL}/health`)
    );

    const responses = await Promise.all(requests);
    const successfulResponses = responses.filter(res => res.status === 200);
    
    expect(successfulResponses.length).toBeGreaterThan(45); // 90% success rate
  });

  it('should maintain performance under load', async () => {
    const startTime = Date.now();
    
    const requests = Array(10).fill().map(() => 
      axios.get(`${BASE_URL}/health`)
    );

    await Promise.all(requests);
    
    const duration = Date.now() - startTime;
    expect(duration).toBeLessThan(5000); // Should complete within 5 seconds
  });
});