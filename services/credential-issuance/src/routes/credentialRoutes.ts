import { Router } from 'express';
import credentialController from '../controllers/credentialController';

const router = Router();

router.post('/issue', credentialController.issueCredential);

export default router;
