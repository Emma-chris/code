import express from 'express';
import { getPosts, createPost, addReply } from '../controllers/communityController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/')
  .get(getPosts)
  .post(protect, createPost);

router.route('/:id/reply')
  .post(protect, addReply);

export default router;
