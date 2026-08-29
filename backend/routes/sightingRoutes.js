import { Router } from 'express';
import { createSighting, listSightings } from '../controllers/sightingController.js';

const router = Router();
router.get('/', listSightings);
router.post('/', createSighting);

export default router;
