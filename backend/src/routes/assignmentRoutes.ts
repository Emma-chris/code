import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware';
import { createAssignment, getAssignmentsByCourse, submitAssignment, getStudentSubmissions, getSubmissionsByAssignment, gradeSubmission } from '../controllers/assignmentController';
import { upload } from '../middleware/uploadMiddleware';

const router = express.Router();

router.post('/', protect, authorize('instructor', 'admin'), createAssignment);
router.get('/course/:courseId', protect, getAssignmentsByCourse);
router.get('/my-submissions', protect, getStudentSubmissions);
router.post('/:id/submit', protect, upload.single('file'), submitAssignment);
router.get('/:id/submissions', protect, authorize('instructor', 'admin'), getSubmissionsByAssignment);
router.patch('/submissions/:submissionId/grade', protect, authorize('instructor', 'admin'), gradeSubmission);

export default router;
