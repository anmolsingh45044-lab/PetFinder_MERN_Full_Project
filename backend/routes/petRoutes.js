import { Router } from 'express';
import { createPet, getPet, listPets } from '../controllers/petController.js';

const router = Router();
router.get('/', listPets);
router.post('/', createPet);
router.get('/:id', getPet);

export default router;
