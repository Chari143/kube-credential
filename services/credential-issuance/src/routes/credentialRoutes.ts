import { Router } from 'express';
import { CredentialController } from '../controllers/credentialController';

const router = Router();
const credentialController = new CredentialController();

// POST /api/credentials/issue - Issue a new credential
router.post('/issue', credentialController.issueCredential);

// GET /api/credentials/:credentialId - Get a specific credential
router.get('/:credentialId', credentialController.getCredential);

// GET /api/credentials - Get all credentials
router.get('/', credentialController.getAllCredentials);

// GET /api/health - Health check
router.get('/health', credentialController.healthCheck);

export default router;