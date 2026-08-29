import { Router } from 'express';
import { createRescueCase, listRescueCases } from '../controllers/rescueController.js';

const router = Router();
router.get('/', listRescueCases);
router.post('/', createRescueCase);

export default router;
