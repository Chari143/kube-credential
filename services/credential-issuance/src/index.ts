import express from 'express';
import cors from 'cors';
import errorHandler from './middleware/errorHandler';
import issueCredential from './controllers/credentialController';

const app = express();
const port = process.env.PORT || 3001;

// Configure CORS to allow requests from your frontend
const allowedOrigins = [
  'http://localhost:3000',
  'https://main.d27o53drz3u6la.amplifyapp.com'
].filter(Boolean) as (string)[];

const corsOptions = {
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST','OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
};

app.use(cors(corsOptions));
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'healthy', 
    service: 'credential-issuance',
    workerId: process.env.WORKER_ID || `worker-${process.pid}`,
    timestamp: new Date().toISOString()
  });
});

app.post('/api/credential/issue', issueCredential);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Credential issuance service running on port ${port}`);
});
