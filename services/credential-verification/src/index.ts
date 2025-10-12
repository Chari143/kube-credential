import express from 'express';
import cors from 'cors';
import errorHandler from './middleware/errorHandler';
import verifyCredential from './controllers/verificationController';


const app = express();
const port = process.env.PORT || 3010;

app.use(cors());
app.use(express.json());

// // Health check endpoint
// app.get('/health', (req, res) => {
//   res.status(200).json({ 
//     status: 'healthy', 
//     service: 'credential-verification',
//     workerId: process.env.WORKER_ID || `worker-${process.pid}`,
//     timestamp: new Date().toISOString()
//   });
// });

app.post('/api/credential/verify',verifyCredential);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Credential verification service running on port ${port}`);
  console.log(`Worker ID: ${process.env.WORKER_ID || `worker-${process.pid}`}`);
});