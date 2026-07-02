import express from 'express';
import { getBusinesses, getBusinessById, createBusiness, updateBusiness, deleteBusiness, bulkCreateBusinesses } from '../controllers/businessController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getBusinesses)
  .post(protect, createBusiness);

router.route('/bulk')
  .post(protect, bulkCreateBusinesses);

router.route('/:id')
  .get(protect, getBusinessById)
  .put(protect, updateBusiness)
  .delete(protect, deleteBusiness);

export default router;
