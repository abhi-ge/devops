const express = require('express');
const router = express.Router();

// Basic health check
router.get('/', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: process.env.npm_package_version || '1.0.0'
  });
});

// Detailed health check
router.get('/detailed', async (req, res) => {
  const healthCheck = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'devops-project',
    version: process.env.npm_package_version || '1.0.0',
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    checks: {
      database: await checkDatabase(),
      redis: await checkRedis(),
      external_api: await checkExternalAPI()
    }
  };

  const isHealthy = Object.values(healthCheck.checks).every(check => check.status === 'healthy');
  
  res.status(isHealthy ? 200 : 503).json(healthCheck);
});

async function checkDatabase() {
  try {
    // Add your database connection check here
    return { status: 'healthy', latency: '< 10ms' };
  } catch (error) {
    return { status: 'unhealthy', error: error.message };
  }
}

async function checkRedis() {
  try {
    // Add your Redis connection check here
    return { status: 'healthy', latency: '< 5ms' };
  } catch (error) {
    return { status: 'unhealthy', error: error.message };
  }
}

async function checkExternalAPI() {
  try {
    // Add external API health check here
    return { status: 'healthy', latency: '< 100ms' };
  } catch (error) {
    return { status: 'unhealthy', error: error.message };
  }
}

module.exports = router;