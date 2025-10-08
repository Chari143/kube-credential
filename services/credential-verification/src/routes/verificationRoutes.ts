import { Router } from 'express';
import { VerificationController } from '../controllers/verificationController';

const router = Router();
const verificationController = new VerificationController();

// POST /api/verify - Verify a credential
router.post('/', verificationController.verifyCredential);

// GET /api/verify/logs - Get verification logs
router.get('/logs', verificationController.getVerificationLogs);

// GET /api/verify/health - Health check
router.get('/health', verificationController.healthCheck);

export default router;