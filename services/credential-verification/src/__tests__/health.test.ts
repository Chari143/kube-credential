import request from 'supertest';
import express from 'express';
import cors from 'cors';

// Create test app with health endpoint
const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'healthy', 
    service: 'credential-verification',
    workerId: process.env.WORKER_ID || `worker-${process.pid}`,
    timestamp: new Date().toISOString()
  });
});

describe('Health Endpoint', () => {
  describe('GET /health', () => {
    it('should return healthy status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'healthy');
      expect(response.body).toHaveProperty('service', 'credential-verification');
      expect(response.body).toHaveProperty('workerId');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body.workerId).toMatch(/^worker-/);
      expect(new Date(response.body.timestamp)).toBeInstanceOf(Date);
    });

    it('should include worker ID from environment if set', async () => {
      const originalWorkerId = process.env.WORKER_ID;
      process.env.WORKER_ID = 'test-worker-verification-123';

      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body.workerId).toBe('test-worker-verification-123');

      // Restore original value
      if (originalWorkerId) {
        process.env.WORKER_ID = originalWorkerId;
      } else {
        delete process.env.WORKER_ID;
      }
    });

    it('should return valid timestamp format', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      const timestamp = response.body.timestamp;
      expect(timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
      
      const parsedDate = new Date(timestamp);
      expect(parsedDate.getTime()).not.toBeNaN();
    });
  });
});