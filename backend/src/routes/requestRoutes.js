import { Router } from 'express';
import {
  acceptRequest,
  completeRequest,
  createRequest,
  getRequests
} from '../controllers/requestController.js';
import { protect, requireHero } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);

router.route('/').post(createRequest).get(getRequests);
router.patch('/:id/accept', requireHero, acceptRequest);
router.patch('/:id/complete', requireHero, completeRequest);

export default router;
