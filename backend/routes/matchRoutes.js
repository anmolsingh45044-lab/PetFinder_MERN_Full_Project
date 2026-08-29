import { Router } from 'express';
import { rankMatches } from '../controllers/matchController.js';

const router = Router();
router.get('/:lostReportId', rankMatches);

export default router;
