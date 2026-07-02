import express from 'express';
import { registerUser, authUser, getMyProfile, googleLogin } from '../controllers/authController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/google', googleLogin);
router.get('/profile', protect, getMyProfile);

export default router;
