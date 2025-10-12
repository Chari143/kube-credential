import express from 'express';
import cors from 'cors';
import errorHandler from './middleware/errorHandler';
import verifyCredential from './controllers/verificationController';


const app = express();
const port = process.env.PORT || 3010;

// Configure CORS to allow requests from your frontend
const allowedOrigins = [
  'http://localhost:3000', // Local development
  /https:\/\/.*\.amplifyapp\.com$/, // AWS Amplify domains (regex)
  process.env.FRONTEND_URL
].filter(Boolean) as (string | RegExp)[];

const corsOptions = {
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
};

app.use(cors(corsOptions));
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'healthy', 
    service: 'credential-verification',
    workerId: process.env.WORKER_ID || `worker-${process.pid}`,
    timestamp: new Date().toISOString()
  });
});

app.post('/api/credential/verify',verifyCredential);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Credential verification service running on port ${port}`);
  console.log(`Worker ID: ${process.env.WORKER_ID || `worker-${process.pid}`}`);
});