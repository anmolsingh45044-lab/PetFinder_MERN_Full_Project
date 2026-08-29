import { Router } from 'express';
import { createApplication, listApplications } from '../controllers/adoptionController.js';

const router = Router();
router.get('/applications', listApplications);
router.post('/applications', createApplication);

export default router;
