import { Router } from 'express';
import { getMyHeroProfile, registerHero } from '../controllers/heroController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/register', protect, registerHero);
router.get('/me', protect, getMyHeroProfile);

export default router;
