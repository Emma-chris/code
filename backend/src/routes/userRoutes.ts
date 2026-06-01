import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware';
import { getUserDashboard, getAdminStats, getInstructorData } from '../controllers/userController';

const router = express.Router();

router.get('/me/dashboard', protect, getUserDashboard);
router.get('/me/admin-stats', protect, authorize('admin'), getAdminStats);
router.get('/me/instructor-data', protect, authorize('instructor', 'admin'), getInstructorData);

export default router;
