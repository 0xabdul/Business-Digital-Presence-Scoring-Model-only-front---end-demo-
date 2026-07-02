import express from 'express';
import { getUsers, deleteUser, getUserById, updateUser, updateUserProfile, updateUserPassword, getUserActivity } from '../controllers/userController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, admin, getUsers);

router.route('/profile')
  .put(protect, updateUserProfile);

router.route('/password')
  .put(protect, updateUserPassword);

router.route('/activity')
  .get(protect, getUserActivity);

router.route('/:id')
  .get(protect, admin, getUserById)
  .put(protect, admin, updateUser)
  .delete(protect, admin, deleteUser);

export default router;
