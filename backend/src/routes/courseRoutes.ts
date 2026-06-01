import express from 'express';
import { getCourses, getCourseById, createCourse, updateCourse, enrollCourse } from '../controllers/courseController';
import { protect, authorize } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/')
  .get(getCourses)
  .post(protect, authorize('instructor', 'admin'), createCourse);

router.route('/:id')
  .get(getCourseById)
  .put(protect, authorize('instructor', 'admin'), updateCourse);

router.post('/:id/enroll', protect, enrollCourse);

export default router;
